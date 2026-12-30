import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error('Missing GEMINI_API_KEY environment variable.');
  process.exit(1);
}

const MODELS = [
  process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
];
const SERVER_ENTRY = path.resolve(process.cwd(), 'dist-ssr/entry-server.js');
const OVERRIDES_PATH = path.resolve(process.cwd(), 'src/data/geminiInjectedOverrides.json');
const GSC_SNAPSHOT_PATH = path.resolve(process.cwd(), 'dist/gsc-ranking-snapshot.json');

const RESPONSE_SCHEMA = {
  type: 'ARRAY',
  items: {
    type: 'OBJECT',
    properties: {
      slug: { type: 'STRING' },
      title: { type: 'STRING' },
      description: { type: 'STRING' },
      focusSummary: { type: 'STRING' },
      keywords: { type: 'STRING' },
      keyHighlights: {
        type: 'ARRAY',
        items: { type: 'STRING' },
      },
    },
    required: ['slug', 'title', 'description', 'focusSummary', 'keywords', 'keyHighlights'],
  },
};

const VERIFIED_FACTS = `
VERIFIED PROJECT FACTS (STRICTLY GROUNDED — NEVER INVENT CLAIMS):
- Project: Krisala Riverside, Central Wakad (Flagship by Krisala Developers)
- Address: Survey No. 114, Mula Riverfront Road, Near Bhujbal Chowk, Central Wakad, Pune 411057
- Scale: 4.5 acres, twin 32-storey towers, 78% open landscaped greens, 450m Mula Riverfront promenade, 2–4 homes/floor
- Configurations:
  1) The Atelier 3 BHK: 1,340 sq.ft. carpet + 165 sq.ft. deck = 1,505 sq.ft. usable, 10.6 ft ceiling, 4/floor, ₹1.85 Cr* onwards
  2) The Promenade 3.5 BHK + Study: 1,620 sq.ft. carpet + 220 sq.ft. deck = 1,840 sq.ft. usable, 11.0 ft ceiling, 3/floor, ₹2.28 Cr* onwards
  3) The Sovereign 4 BHK Sky Villa: 2,280 sq.ft. carpet + 340 sq.ft. deck = 2,620 sq.ft. usable, 11.6 ft ceiling, 2/floor, ₹3.35 Cr* onwards
- Connectivity: 4m Wakad Chowk Metro, 5m Mumbai-Pune Expressway, 6m Phoenix Mall of the Millennium, 7m Hinjewadi Phase 1, 8m Balewadi High Street, 9m Baner/Jupiter Hospital
- Krisala Pune Portfolio: 41 Presidency Towers, 41 Commune, 41 Estasha (Wakad); 41 Luxovert, Aventis, Shakai, Big Heart, 41 Cosmo, 41 Elite (Tathawade); 41 Zillenia, 41 Estera, 41 Rizz (Punawade/Punawale); 41 Evoke, 41 Magia (Ravet/Kiwale)
- Contact: +91 77440 09295 | propsmartrealty@gmail.com
`;

const GSC_PRIORITY_QUERIES = [
  'krisala wakad riverside',
  'krisala riverside wakad',
  'krisala riverside central wakad',
  'krisala new launch wakad',
  'premium 3 bhk wakad pune',
  'new launch 3 bhk wakad pune',
  '3 bhk new projects in wakad',
  'rera approved 3 bhk wakad',
  'rera approved 4 bhk tathawade',
  'luxury 4 bhk flats in wakad',
];

function loadCalibratedGscQueries() {
  const base = [...GSC_PRIORITY_QUERIES];
  if (!fs.existsSync(GSC_SNAPSHOT_PATH)) return base;
  try {
    const snap = JSON.parse(fs.readFileSync(GSC_SNAPSHOT_PATH, 'utf-8'));
    const live = (snap.rows || [])
      .filter((r) => r.keys?.[0] && !String(r.keys[0]).includes('site:'))
      .map(
        (r) =>
          `${r.keys[0]} (pos:${Number(r.position).toFixed(1)}, imp:${r.impressions}, ctr:${(r.ctr * 100).toFixed(1)}%)`
      );
    return live.length ? [...new Set([...live, ...base])] : base;
  } catch {
    return base;
  }
}

async function callGeminiWithFallback(prompt) {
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
            generationConfig: {
              responseMimeType: 'application/json',
              responseSchema: RESPONSE_SCHEMA,
              temperature: 0.3,
            },
          }),
        });

        const data = await res.json();
        if (res.ok) {
          const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (!raw) throw new Error(`Empty response from ${model}`);
          return JSON.parse(raw);
        }

        lastErr = new Error(`${model} HTTP ${res.status}: ${JSON.stringify(data)}`);
        if (res.status === 404) break; // Try next fallback model immediately
        if ((res.status === 429 || res.status === 503) && attempt < 3) {
          const waitMs = attempt * 3000;
          console.warn(`${model} HTTP ${res.status}, retrying in ${waitMs}ms...`);
          await new Promise((r) => setTimeout(r, waitMs));
          continue;
        }
        break;
      } catch (err) {
        lastErr = err;
        if (attempt < 3) {
          await new Promise((r) => setTimeout(r, attempt * 2000));
        }
      }
    }
  }
  throw lastErr || new Error('All Gemini models failed');
}

async function generateBatch(routesBatch, gscSignals) {
  const prompt = `You are an enterprise Google SEO & SERP ranking strategist for Indian luxury real estate, strictly following Google Search Essentials & Spam Policies (zero keyword stuffing, natural phrasing, unique value per URL).
${VERIFIED_FACTS}

Live Calibrated GSC Telemetry & Priority Queries: ${gscSignals.join(' | ')}.

For each route below, generate:
1) "slug": exact slug provided
2) "title": high-CTR Google SERP title (45 to 60 characters max, unique across all routes)
3) "description": action-oriented Google meta description (130 to 155 characters max, unique across all routes)
4) "focusSummary": unique 2-sentence editorial summary tailored to that route's buyer intent
5) "keywords": 8 to 12 comma-separated natural, intent-matched keywords for that specific route (spell "rera" correctly, no stuffing, no repetition)
6) "keyHighlights": array of 4 crisp, factual bullet strings tailored to that route

Routes:
${JSON.stringify(
  routesBatch.map((r) => ({ slug: r.slug, eyebrow: r.h1Eyebrow, currentTitle: r.title })),
  null,
  2
)}`;

  return callGeminiWithFallback(prompt);
}

function cleanKeywordList(raw) {
  const fixed = String(raw || '')
    .replace(/\brcrea\b/gi, 'rera')
    .replace(/\bpunawade\b/gi, 'punawale');
  const unique = [...new Set(fixed.split(',').map((k) => k.trim()).filter(Boolean))];
  return unique.slice(0, 12).join(', ');
}

function sanitizeGuardrails(item, seenTitles, seenDescriptions) {
  const forbidden = /(P521000XXXXX|lorem|ipsum|TBD|placeholder)/i;
  const title = String(item.title || '').replace(/\s+/g, ' ').trim().slice(0, 62);
  const description = String(item.description || '').replace(/\s+/g, ' ').trim().slice(0, 158);
  const focusSummary = String(item.focusSummary || '').replace(/\s+/g, ' ').trim();
  const keywords = cleanKeywordList(item.keywords);
  const keyHighlights = Array.isArray(item.keyHighlights)
    ? item.keyHighlights.map((h) => String(h).trim()).filter(Boolean).slice(0, 4)
    : [];

  if (!title || !description || !focusSummary) return null;
  if (forbidden.test(title) || forbidden.test(description) || forbidden.test(focusSummary)) {
    return null;
  }
  if (seenTitles.has(title.toLowerCase()) || seenDescriptions.has(description.toLowerCase())) {
    return null;
  }
  seenTitles.add(title.toLowerCase());
  seenDescriptions.add(description.toLowerCase());

  return {
    title,
    description,
    focusSummary,
    ...(keywords ? { keywords } : {}),
    ...(keyHighlights.length === 4 ? { keyHighlights } : {}),
  };
}

async function main() {
  if (!fs.existsSync(SERVER_ENTRY)) {
    console.error('dist-ssr/entry-server.js not found. Run npm run build first.');
    process.exit(1);
  }

  const { PROGRAMMATIC_ROUTES } = await import(pathToFileURL(SERVER_ENTRY).href);
  const gscSignals = loadCalibratedGscQueries();
  const overrides = fs.existsSync(OVERRIDES_PATH)
    ? JSON.parse(fs.readFileSync(OVERRIDES_PATH, 'utf-8'))
    : {};
  const seenTitles = new Set(
    Object.values(overrides).map((o) => String(o.title || '').toLowerCase()).filter(Boolean)
  );
  const seenDescriptions = new Set(
    Object.values(overrides).map((o) => String(o.description || '').toLowerCase()).filter(Boolean)
  );
  const pendingRoutes = process.env.FORCE_SEO_REFRESH
    ? PROGRAMMATIC_ROUTES
    : PROGRAMMATIC_ROUTES.filter((r) => !overrides[r.slug]);
  const batchSize = 6;

  for (let i = 0; i < pendingRoutes.length; i += batchSize) {
    const batch = pendingRoutes.slice(i, i + batchSize);
    console.log(`Hardening batch ${Math.floor(i / batchSize) + 1} (${batch.length} routes)...`);
    const items = await generateBatch(batch, gscSignals);

    for (const item of items) {
      if (!item?.slug) continue;
      const clean = sanitizeGuardrails(item, seenTitles, seenDescriptions);
      if (clean) {
        overrides[item.slug] = clean;
      }
    }
    fs.writeFileSync(OVERRIDES_PATH, JSON.stringify(overrides, null, 2) + '\n', 'utf-8');
  }

  const covered = PROGRAMMATIC_ROUTES.filter((r) => Boolean(overrides[r.slug])).length;
  console.log(
    `Gemini API hardened & injected ${covered}/${PROGRAMMATIC_ROUTES.length} routes (0 duplicate titles/descriptions)`
  );
  if (covered < PROGRAMMATIC_ROUTES.length) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
