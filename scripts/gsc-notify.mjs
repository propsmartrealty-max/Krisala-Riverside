import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

process.stdout.on('error', (err) => {
  if (err?.code === 'EPIPE') process.exit(0);
});

const SITE_URL = 'https://krisalariverside.in/';
const sitemapXml = fs.readFileSync(path.resolve(process.cwd(), 'public/sitemap.xml'), 'utf-8');
const INDEX_URLS = [...sitemapXml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);
const SITEMAPS = [
  'https://krisalariverside.in/sitemap-index.xml',
  'https://krisalariverside.in/sitemap.xml',
  'https://krisalariverside.in/sitemap-images.xml',
];
const WEBSUB_FEEDS = [
  'https://krisalariverside.in/rss.xml',
  'https://krisalariverside.in/google-shopping-feed.xml',
];

function b64url(input) {
  return Buffer.from(input).toString('base64url');
}

async function fetchWithRetry(url, options, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await fetch(url, options);
    if (res.status < 500 || attempt === maxAttempts) return res;
    await new Promise((r) => setTimeout(r, attempt * 1500));
  }
}

async function getAccessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope:
        'https://www.googleapis.com/auth/webmasters https://www.googleapis.com/auth/indexing',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  );
  const signature = crypto
    .createSign('RSA-SHA256')
    .update(`${header}.${claim}`)
    .sign(sa.private_key, 'base64url');

  const res = await fetchWithRetry('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${header}.${claim}.${signature}`,
    }),
  });
  const data = await res.json();
  if (!data.access_token) {
    throw new Error(`OAuth token exchange failed: ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

async function pingWebSub() {
  for (const feedUrl of WEBSUB_FEEDS) {
    const res = await fetchWithRetry('https://pubsubhubbub.appspot.com/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ 'hub.mode': 'publish', 'hub.url': feedUrl }),
    });
    console.log(`Google WebSub ${feedUrl} -> HTTP ${res.status}`);
  }
}

async function inspectUrl(url, headers) {
  try {
    const res = await fetchWithRetry('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
      method: 'POST',
      headers,
      body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE_URL }),
    });
    const data = await res.json();
    const idx = data.inspectionResult?.indexStatusResult;
    if (!idx) return { url, verdict: 'UNKNOWN', coverage: 'Inspection error' };
    return {
      url,
      verdict: idx.verdict || 'UNKNOWN',
      coverage: idx.coverageState || 'Unknown',
    };
  } catch {
    return { url, verdict: 'UNKNOWN', coverage: 'Inspection failed' };
  }
}

async function main() {
  await pingWebSub();

  const rawJson = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!rawJson) {
    console.log('GSC_SERVICE_ACCOUNT_JSON not set; skipping GSC API notification.');
    return;
  }

  const sa = JSON.parse(rawJson);
  const token = await getAccessToken(sa);
  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };

  let sitemapsOk = 0;
  for (const sm of SITEMAPS) {
    const res = await fetchWithRetry(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/sitemaps/${encodeURIComponent(sm)}`,
      { method: 'PUT', headers }
    );
    if (res.ok) sitemapsOk++;
    console.log(`GSC Sitemap ${sm} -> ${res.status}`);
  }

  // Inspect all URLs in batches of 5 to prioritize unindexed URLs for the Indexing API
  const results = [];
  for (let i = 0; i < INDEX_URLS.length; i += 5) {
    const batch = INDEX_URLS.slice(i, i + 5);
    const batchRes = await Promise.all(batch.map((u) => inspectUrl(u, headers)));
    results.push(...batchRes);
  }

  const indexed = results.filter((r) => r.verdict === 'PASS');
  const needsIndexing = results.filter((r) => r.verdict !== 'PASS');
  console.log(`GSC Inspection: ${indexed.length}/${results.length} indexed (PASS), ${needsIndexing.length} pending.`);
  for (const r of indexed) {
    console.log(`  [INDEXED] ${r.url} (${r.coverage})`);
  }

  let published = 0;
  let quotaStopped = false;
  for (const item of needsIndexing) {
    const idxRes = await fetchWithRetry('https://indexing.googleapis.com/v3/urlNotifications:publish', {
      method: 'POST',
      headers,
      body: JSON.stringify({ url: item.url, type: 'URL_UPDATED' }),
    });
    if (idxRes.ok) {
      published++;
      console.log(`Google Indexing API [QUEUED] ${item.url} (${item.coverage}) -> ${idxRes.status}`);
    } else if (idxRes.status === 429) {
      quotaStopped = true;
      console.log(
        `Google Indexing API daily quota reached (429) after ${published} submissions; remaining ${needsIndexing.length - published} URLs covered via GSC Sitemaps.`
      );
      break;
    } else {
      console.warn(`Google Indexing API ${item.url} -> ${idxRes.status}`);
    }
  }

  console.log(
    `GSC Notify Summary: sitemaps=${sitemapsOk}/${SITEMAPS.length}, alreadyIndexed=${indexed.length}/${results.length}, indexingPublished=${published}/${needsIndexing.length}, quotaLimited=${quotaStopped}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
