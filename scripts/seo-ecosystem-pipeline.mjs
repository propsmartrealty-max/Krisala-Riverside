import { execSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

function run(cmd, env = process.env) {
  console.log(`\n>>> ${cmd}`);
  execSync(cmd, { stdio: 'inherit', env });
}

async function fetchLiveGscInsights() {
  const raw = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!raw) {
    console.log('GSC_SERVICE_ACCOUNT_JSON not set; skipping live GSC query pull.');
    return null;
  }
  const sa = JSON.parse(raw);
  const b64 = (s) => Buffer.from(s).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const hdr = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const clm = b64(
    JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/webmasters.readonly',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  );
  const sig = crypto.createSign('RSA-SHA256').update(`${hdr}.${clm}`).sign(sa.private_key, 'base64url');
  const tokRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${hdr}.${clm}.${sig}`,
    }),
  });
  const tok = (await tokRes.json()).access_token;
  const end = new Date().toISOString().slice(0, 10);
  const start = new Date(Date.now() - 28 * 86400000).toISOString().slice(0, 10);
  const site = encodeURIComponent('https://krisalariverside.in/');

  const res = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${site}/searchAnalytics/query`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ startDate: start, endDate: end, dimensions: ['query'], rowLimit: 15 }),
  });
  const data = await res.json();
  const rows = data.rows || [];
  console.log(`Pulled ${rows.length} live GSC queries (${start}..${end}).`);
  const reportPath = path.resolve(process.cwd(), 'dist/gsc-ranking-snapshot.json');
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, JSON.stringify({ start, end, rows }, null, 2), 'utf-8');
  return rows;
}

async function purgeCloudflareEdge() {
  const zoneId = process.env.CLOUDFLARE_ZONE_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN;
  const globalKey = process.env.CLOUDFLARE_GLOBAL_KEY;
  const email = process.env.CLOUDFLARE_EMAIL;

  if (!zoneId || (!apiToken && !(globalKey && email))) {
    console.log('Cloudflare credentials not set; skipping edge cache purge.');
    return;
  }

  const headers = apiToken
    ? { Authorization: `Bearer ${apiToken}`, 'Content-Type': 'application/json' }
    : { 'X-Auth-Key': globalKey, 'X-Auth-Email': email, 'Content-Type': 'application/json' };

  const res = await fetch(`https://api.cloudflare.com/client/v4/zones/${zoneId}/purge_cache`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ purge_everything: true }),
  });
  const data = await res.json();
  console.log(`Cloudflare Edge Purge -> HTTP ${res.status} (success=${data.success})`);
}

async function main() {
  await fetchLiveGscInsights();

  if (process.env.GEMINI_API_KEY) {
    run('npm run seo:inject');
  } else {
    console.log('GEMINI_API_KEY not set; using existing src/data/geminiInjectedOverrides.json.');
  }

  run('npx tsc --noEmit && npm run build');
  await purgeCloudflareEdge();
  run('node scripts/indexnow-ping.mjs');

  if (process.env.GSC_SERVICE_ACCOUNT_JSON) {
    run('node scripts/gsc-notify.mjs');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
