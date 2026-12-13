import fs from 'node:fs';
import path from 'node:path';

const HOST = 'krisalariverside.in';
const KEY = fs.readFileSync(path.resolve(process.cwd(), 'public/krisala2026indexnow.txt'), 'utf-8').trim();
const sitemapXml = fs.readFileSync(path.resolve(process.cwd(), 'public/sitemap.xml'), 'utf-8');
const urlList = [...sitemapXml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);

async function pingIndexNow() {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow submitted ${urlList.length} URLs -> HTTP ${res.status}`);
}

pingIndexNow().catch((err) => {
  console.error(err);
  process.exit(1);
});
