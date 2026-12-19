import fs from 'node:fs';
import path from 'node:path';

const HOST = 'krisalariverside.in';
const KEY = fs.readFileSync(path.resolve(process.cwd(), 'public/krisala2026indexnow.txt'), 'utf-8').trim();
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const sitemapXml = fs.readFileSync(path.resolve(process.cwd(), 'public/sitemap.xml'), 'utf-8');
const sitemapUrls = [...sitemapXml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);

const EXTRA_DISCOVERY_URLS = [
  `https://${HOST}/rss.xml`,
  `https://${HOST}/feed.json`,
  `https://${HOST}/google-shopping-feed.xml`,
  `https://${HOST}/llms.txt`,
  `https://${HOST}/sitemap-index.xml`,
];

const urlList = [...new Set([...sitemapUrls, ...EXTRA_DISCOVERY_URLS])];
const ENDPOINTS = ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow'];

async function verifyKeyFile() {
  const res = await fetch(KEY_LOCATION);
  const body = (await res.text()).trim();
  if (!res.ok || body !== KEY) {
    throw new Error(`IndexNow key verification failed at ${KEY_LOCATION} (HTTP ${res.status})`);
  }
}

async function postWithRetry(endpoint, payload, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });
    if (res.ok || (res.status !== 429 && res.status < 500) || attempt === maxAttempts) {
      return res;
    }
    await new Promise((r) => setTimeout(r, attempt * 2000));
  }
}

async function pingIndexNow() {
  await verifyKeyFile();
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  for (const endpoint of ENDPOINTS) {
    const res = await postWithRetry(endpoint, payload);
    console.log(`IndexNow (${new URL(endpoint).hostname}) submitted ${urlList.length} URLs -> HTTP ${res.status}`);
    if (!res.ok) {
      throw new Error(`IndexNow submission failed at ${endpoint}: HTTP ${res.status}`);
    }
  }
}

pingIndexNow().catch((err) => {
  console.error(err);
  process.exit(1);
});
