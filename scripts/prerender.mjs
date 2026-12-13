import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve(process.cwd(), 'dist');
const serverEntry = path.resolve(process.cwd(), 'dist-ssr/entry-server.js');
const indexPath = path.join(distDir, 'index.html');

const PROGRAMMATIC_ROUTES = [
  {
    slug: '3-bhk-wakad-central',
    title: '3 BHK Luxury Riverfront Flats in Wakad Central | Krisala Riverside Pune (1,505–1,840 sq.ft.)',
    description:
      'Explore large 3 BHK and 3.5 BHK + Study riverfront apartments at Krisala Riverside, Wakad Central, Pune. 1,340–1,620 sq.ft. carpet + cantilevered Mula River decks, ₹1.85 Cr* onwards.',
  },
  {
    slug: '4-bhk-sky-villa-wakad',
    title: '4 BHK Sky Villas in Wakad Central, Pune West | Krisala Riverside (2,620 sq.ft.)',
    description:
      'The Sovereign 4 BHK Sky Villa at Krisala Riverside, Wakad Central: 2,280 sq.ft. carpet + 340 sq.ft. sky verandah deck, strictly 2 residences per floor, 11.6-ft clear ceilings, ₹3.35 Cr* onwards.',
  },
  {
    slug: 'krisala-developers-pune',
    title: 'Krisala Developers Pune & PCMC Portfolio | Krisala Riverside Wakad Central',
    description:
      'Discover the complete Krisala Developers Pune ecosystem across Wakad, Tathawade, Punawale, Ravet, Kiwale, Hinjewadi & Balewadi—anchored by flagship Krisala Riverside in Wakad Central.',
  },
  {
    slug: 'west-pune-luxury-homes',
    title: 'Large 3 & 4 BHK Luxury Homes in West Pune | Wakad Central vs Baner, Aundh & Balewadi',
    description:
      'Compare large-sized 3 & 4 BHK luxury apartments across West Pune: Krisala Riverside (Wakad Central) vs Baner, Balewadi, Aundh, Hinjewadi, Pimple Nilakh & Pimple Saudagar.',
  },
];

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

async function prerender() {
  const template = fs.readFileSync(indexPath, 'utf-8');
  const { render } = await import(pathToFileURL(serverEntry).href);
  const appHtml = render();

  const rootHtml = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  if (rootHtml === template) {
    throw new Error('Failed to inject pre-rendered HTML into <div id="root"></div>');
  }

  fs.writeFileSync(indexPath, rootHtml, 'utf-8');
  console.log(`Pre-rendered ${appHtml.length} bytes into dist/index.html`);

  for (const route of PROGRAMMATIC_ROUTES) {
    const canonicalUrl = `https://krisalariverside.in/${route.slug}/`;
    const safeTitle = escapeHtml(route.title);
    const safeDesc = escapeHtml(route.description);

    let routeHtml = rootHtml
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
        `<meta name="description" content="${safeDesc}" />`
      )
      .replace(
        /<link rel="canonical" href="https:\/\/krisalariverside\.in\/" \/>/,
        `<link rel="canonical" href="${canonicalUrl}" />`
      )
      .replace(
        /<meta property="og:url" content="https:\/\/krisalariverside\.in\/" \/>/,
        `<meta property="og:url" content="${canonicalUrl}" />`
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
        `<meta property="og:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
        `<meta property="og:description" content="${safeDesc}" />`
      );

    const routeDir = path.join(distDir, route.slug);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
    console.log(`Generated programmatic SEO route: /${route.slug}/`);
  }
}

prerender();
