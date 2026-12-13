import crypto from 'node:crypto';

const SITE_URL = 'https://krisalariverside.in/';
const INDEX_URLS = [
  'https://krisalariverside.in/',
  'https://krisalariverside.in/3-bhk-wakad-central/',
  'https://krisalariverside.in/4-bhk-sky-villa-wakad/',
  'https://krisalariverside.in/wakad-new-launch-luxury-homes/',
  'https://krisalariverside.in/pune-luxury-real-estate/',
  'https://krisalariverside.in/krisala-riverside-price-floor-plan/',
  'https://krisalariverside.in/krisala-developers-pune/',
  'https://krisalariverside.in/west-pune-luxury-homes/',
  'https://krisalariverside.in/hinjewadi-baner-balewadi-luxury-homes/',
  'https://krisalariverside.in/aundh-pimple-nilakh-pimple-saudagar-upgrade/',
  'https://krisalariverside.in/krisala-riverside-wakad/',
  'https://krisalariverside.in/luxury-3-bhk-flats-wakad/',
  'https://krisalariverside.in/luxury-4-bhk-flats-wakad/',
  'https://krisalariverside.in/luxury-apartments-west-pune/',
  'https://krisalariverside.in/3-bhk-flats-west-pune/',
  'https://krisalariverside.in/4-bhk-flats-west-pune/',
  'https://krisalariverside.in/luxury-projects-wakad/',
  'https://krisalariverside.in/premium-projects-baner-balewadi/',
  'https://krisalariverside.in/luxury-3-bhk-flats-baner/',
  'https://krisalariverside.in/luxury-4-bhk-flats-baner/',
  'https://krisalariverside.in/luxury-flats-balewadi-high-street/',
  'https://krisalariverside.in/luxury-3-bhk-4-bhk-hinjewadi/',
  'https://krisalariverside.in/3-bhk-4-bhk-flats-tathawade-punawale/',
  'https://krisalariverside.in/krisala-riverside-brochure-floor-plan/',
  'https://krisalariverside.in/krisala-riverside-vs-wakad-projects/',
  'https://krisalariverside.in/nri-luxury-property-investment-wakad/',
  'https://krisalariverside.in/river-view-flats-wakad-pune/',
  'https://krisalariverside.in/ready-sky-deck-apartments-pune-west/',
];
const SITEMAPS = [
  'https://krisalariverside.in/sitemap-index.xml',
  'https://krisalariverside.in/sitemap.xml',
  'https://krisalariverside.in/sitemap-images.xml',
];

function b64url(input) {
  return Buffer.from(input).toString('base64url');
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

  const res = await fetch('https://oauth2.googleapis.com/token', {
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

async function main() {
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

  for (const sm of SITEMAPS) {
    const res = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE_URL)}/sitemaps/${encodeURIComponent(sm)}`,
      { method: 'PUT', headers }
    );
    console.log(`GSC Sitemap ${sm} -> ${res.status}`);
  }

  for (const url of INDEX_URLS) {
    const idxRes = await fetch('https://indexing.googleapis.com/v3/urlNotifications:publish', {
      method: 'POST',
      headers,
      body: JSON.stringify({ url, type: 'URL_UPDATED' }),
    });
    console.log(`Google Indexing API ${url} -> ${idxRes.status}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
