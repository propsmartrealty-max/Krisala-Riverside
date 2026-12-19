/**
 * Hardened Local Gemini SEO & Content Audit helper for Krisala Riverside, Central Wakad.
 * Usage: GEMINI_API_KEY=... node scripts/gemini-seo-audit.mjs "your prompt"
 */

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('Missing GEMINI_API_KEY environment variable.');
  process.exit(1);
}

const MODELS = [
  process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
];

const prompt =
  process.argv.slice(2).join(' ').trim() ||
  'Audit and suggest 3 high-CTR Google SERP title + meta description variations for Krisala Riverside, Central Wakad (3 BHK from ₹1.85 Cr*, 3.5 BHK ₹2.28 Cr*, 4 BHK Sky Villas ₹3.35 Cr*, 4.5-acre Mula Riverfront, 7 mins to Hinjewadi). Keep titles <= 60 chars and descriptions <= 155 chars.';

async function main() {
  let lastErr;
  for (const model of MODELS) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(25000),
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        });
        const data = await res.json();
        if (res.ok) {
          const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text).join('\n') || '';
          console.log(text);
          return;
        }
        lastErr = new Error(`${model} HTTP ${res.status}: ${JSON.stringify(data)}`);
        if (res.status === 404) break;
        if ((res.status === 429 || res.status === 503) && attempt < 3) {
          await new Promise((r) => setTimeout(r, attempt * 2500));
          continue;
        }
        break;
      } catch (err) {
        lastErr = err;
        if (attempt < 3) await new Promise((r) => setTimeout(r, attempt * 1500));
      }
    }
  }
  console.error(lastErr);
  process.exit(1);
}

main();
