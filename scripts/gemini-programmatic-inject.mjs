import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('Missing GEMINI_API_KEY environment variable.');
  process.exit(1);
}

const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
const SERVER_ENTRY = path.resolve(process.cwd(), 'dist-ssr/entry-server.js');
const OVERRIDES_PATH = path.resolve(process.cwd(), 'src/data/geminiInjectedOverrides.json');

const VERIFIED_FACTS = `
VERIFIED PROJECT FACTS (NEVER INVENT NUMBERS OR CLAIMS OUTSIDE THESE):
- Project: Krisala Riverside, Central Wakad (by Krisala Developers)
- Address: Survey No. 114, Mula Riverfront Road, Near Bhujbal Chowk, Central Wakad, Pune 411057
- Scale: 4.5 acres, twin 32-storey towers, 78% open greens, 450m Mula Riverfront promenade, 2–4 homes/floor
- Configurations:
  1) The Atelier 3 BHK: 1,340 sq.ft. carpet + 165 sq.ft. deck = 1,505 sq.ft. usable, 10.6 ft ceiling, 4/floor, ₹1.85 Cr* onwards
  2) The Promenade 3.5 BHK + Study: 1,620 sq.ft. carpet + 220 sq.ft. deck = 1,840 sq.ft. usable, 11.0 ft ceiling, 3/floor, ₹2.28 Cr* onwards
  3) The Sovereign 4 BHK Sky Villa: 2,280 sq.ft. carpet + 340 sq.ft. deck = 2,620 sq.ft. usable, 11.6 ft ceiling, 2/floor, ₹3.35 Cr* onwards
- Connectivity: 4m Wakad Chowk Metro, 5m Mumbai-Pune Expressway, 6m Phoenix Mall of the Millennium, 7m Hinjewadi Phase 1, 8m Balewadi High Street, 9m Baner/Jupiter Hospital
- Contact: +91 77440 09295
`;

async function generateBatch(routesBatch) {
  const prompt = `You are an enterprise Google SEO & SERP CTR strategist for Indian luxury real estate.
${VERIFIED_FACTS}

For each route below, write a unique, Google-compliant high-CTR SERP title (45 to 60 characters max), meta description (130 to 155 characters max), and a unique 2-sentence editorial focusSummary tailored to that route's specific slug and buyer intent. Avoid keyword stuffing and avoid repeating identical phrasing across routes.

Return a JSON array of objects with exact keys: "slug", "title", "description", "focusSummary".

Routes:
${JSON.stringify(
  routesBatch.map((r) => ({ slug: r.slug, eyebrow: r.h1Eyebrow, currentTitle: r.title })),
  null,
  2
)}`;

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.4,
      },
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Gemini API HTTP ${res.status}: ${JSON.stringify(data)}`);
  }

  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) {
    throw new Error('Empty response from Gemini API');
  }
  return JSON.parse(raw);
}

async function main() {
  if (!fs.existsSync(SERVER_ENTRY)) {
    console.error('dist-ssr/entry-server.js not found. Run npm run build first.');
    process.exit(1);
  }

  const { PROGRAMMATIC_ROUTES } = await import(pathToFileURL(SERVER_ENTRY).href);
  const overrides = {};
  const batchSize = 8;

  for (let i = 0; i < PROGRAMMATIC_ROUTES.length; i += batchSize) {
    const batch = PROGRAMMATIC_ROUTES.slice(i, i + batchSize);
    console.log(`Injecting batch ${Math.floor(i / batchSize) + 1} (${batch.length} routes) via ${MODEL}...`);
    const items = await generateBatch(batch);

    for (const item of items) {
      if (!item?.slug || !item?.title || !item?.description || !item?.focusSummary) continue;
      overrides[item.slug] = {
        title: String(item.title).trim().slice(0, 68),
        description: String(item.description).trim().slice(0, 165),
        focusSummary: String(item.focusSummary).trim(),
      };
    }
  }

  fs.writeFileSync(OVERRIDES_PATH, JSON.stringify(overrides, null, 2) + '\n', 'utf-8');
  console.log(`Programmatically injected ${Object.keys(overrides).length} routes into src/data/geminiInjectedOverrides.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
