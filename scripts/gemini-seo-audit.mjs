/**
 * Local Gemini SEO & Content Audit helper for Krisala Riverside, Central Wakad.
 * Usage: GEMINI_API_KEY=... node scripts/gemini-seo-audit.mjs
 */

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('Missing GEMINI_API_KEY environment variable.');
  process.exit(1);
}

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;

const prompt =
  process.argv.slice(2).join(' ').trim() ||
  'Audit and suggest 3 high-CTR Google SERP title + meta description variations for Krisala Riverside, Central Wakad (3 BHK from ₹1.85 Cr*, 3.5 BHK ₹2.28 Cr*, 4 BHK Sky Villas ₹3.35 Cr*, 4.5-acre Mula Riverfront, 7 mins to Hinjewadi). Keep titles <= 60 chars and descriptions <= 155 chars.';

async function main() {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    console.error(`Gemini API HTTP ${res.status}:`, JSON.stringify(data, null, 2));
    process.exit(1);
  }

  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text).join('\n') || '';
  console.log(text);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
