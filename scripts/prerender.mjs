import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve(process.cwd(), 'dist');
const serverEntry = path.resolve(process.cwd(), 'dist-ssr/entry-server.js');
const indexPath = path.join(distDir, 'index.html');

const PROGRAMMATIC_ROUTES = [
  {
    slug: '3-bhk-wakad-central',
    title: '3 BHK Luxury Flats in Wakad Central | Krisala Riverside',
    description:
      'Large 3 BHK & 3.5 BHK riverfront flats in Wakad Central (1,505–1,840 sq.ft.) from ₹1.85 Cr*. Private lift foyer, Mula River deck & 7 mins to Hinjewadi.',
  },
  {
    slug: '4-bhk-sky-villa-wakad',
    title: '4 BHK Sky Villas in Wakad Central | Krisala Riverside Pune',
    description:
      'Sovereign 4 BHK Sky Villas in Wakad Central: 2,620 sq.ft. usable, 2 per floor, 11.6-ft ceilings & 340 sq.ft. sky deck from ₹3.35 Cr*. Book a private tour.',
  },
  {
    slug: 'krisala-developers-pune',
    title: 'Krisala Developers Pune & Wakad Portfolio | Official Guide',
    description:
      'Explore Krisala Developers Pune & PCMC projects across Wakad, Tathawade, Punawale, Ravet & Hinjewadi, led by flagship Krisala Riverside, Wakad Central.',
  },
  {
    slug: 'west-pune-luxury-homes',
    title: 'Large 3 & 4 BHK Luxury Homes in West Pune | Wakad vs Baner',
    description:
      'Compare large 3 & 4 BHK luxury apartments in West Pune: Krisala Riverside (Wakad Central) vs Baner, Balewadi, Aundh, Hinjewadi, Pimple Nilakh & Pimple Saudagar.',
  },
  {
    slug: 'wakad-new-launch-luxury-homes',
    title: 'Krisala Riverside Wakad New Launch | 3 & 4 BHK Riverfront',
    description:
      'Priority EOI for Krisala Riverside Wakad New Launch: 3 BHK (₹1.85 Cr*), 3.5 BHK (₹2.28 Cr*) & 4 BHK Sky Villas (₹3.35 Cr*) on Mula Riverfront.',
  },
  {
    slug: 'pune-luxury-real-estate',
    title: 'Ultra-Luxury Real Estate in Pune (₹1.85–₹3.35 Cr+) | Wakad',
    description:
      'Ultra-luxury riverfront homes in Pune: private lift foyers, Italian travertine floors & 32nd-level infinity pool at Krisala Riverside, Wakad Central.',
  },
  {
    slug: 'krisala-riverside-price-floor-plan',
    title: 'Krisala Riverside Wakad Price, 2D Floor Plans & Brochure',
    description:
      'View Krisala Riverside Wakad Central 2D floor plans (1,340–2,280 sq.ft. carpet), all-inclusive price list & download the official digital e-brochure.',
  },
  {
    slug: 'hinjewadi-baner-balewadi-luxury-homes',
    title: '3 & 4 BHK Flats Near Hinjewadi, Baner & Balewadi | Wakad',
    description:
      '7 mins to Hinjewadi Phase 1 & 8 mins to Balewadi High Street. Low-density 3 & 4 BHK riverfront luxury flats at Krisala Riverside, Wakad Central.',
  },
  {
    slug: 'aundh-pimple-nilakh-pimple-saudagar-upgrade',
    title: 'Upgrade from Aundh & Pimple Nilakh to 4 BHK Wakad Villas',
    description:
      'Upgrade from older Aundh, Pimple Nilakh & Pimple Saudagar flats to 4.5-acre Mula Riverfront 3 & 4 BHK Sky Villas at Krisala Riverside, Wakad Central.',
  },
  {
    slug: 'krisala-riverside-wakad',
    title: 'Krisala Riverside Wakad Pune | Price, Floor Plans & Location',
    description:
      'Explore Krisala Riverside Wakad, Pune: 3 & 4 BHK riverfront flats, floor plans, 40+ amenities, Mula Riverfront location, pricing & priority booking.',
  },
  {
    slug: 'luxury-3-bhk-flats-wakad',
    title: 'Luxury 3 BHK Flats in Wakad Pune | Krisala Riverside',
    description:
      'Buy luxury 3 BHK & 3.5 BHK flats in Central Wakad (1,505–1,840 sq.ft.) with private river decks, clubhouse & Hinjewadi connectivity from ₹1.85 Cr*.',
  },
  {
    slug: 'luxury-4-bhk-flats-wakad',
    title: 'Luxury 4 BHK Flats in Wakad Pune | Krisala Sky Villas',
    description:
      'Ultra-luxury 4 BHK apartments in Wakad Central: 2,620 sq.ft. usable, 2 residences per floor, 11.6-ft ceilings & 340 sq.ft. deck from ₹3.35 Cr*.',
  },
  {
    slug: 'luxury-apartments-west-pune',
    title: 'Luxury Apartments in West Pune | Krisala Riverside Wakad',
    description:
      'Discover ultra-luxury riverfront apartments in West Pune across Wakad, Baner, Balewadi, Hinjewadi, Aundh, Tathawade & Pimple Nilakh.',
  },
  {
    slug: '3-bhk-flats-west-pune',
    title: '3 BHK Flats in West Pune | Wakad, Baner & Hinjewadi Homes',
    description:
      'Spacious 3 BHK luxury apartments in West Pune with cantilevered river decks, private lift foyers & 7-minute Hinjewadi IT Park connectivity.',
  },
  {
    slug: '4-bhk-flats-west-pune',
    title: '4 BHK Flats in West Pune | Riverfront Sky Villas Wakad',
    description:
      'Exclusive 4 BHK luxury homes in West Pune featuring 2,280 sq.ft. carpet, dual master suites & 32nd-level heated infinity pool in Wakad Central.',
  },
  {
    slug: 'luxury-projects-wakad',
    title: 'Best Luxury Residential Projects in Wakad | Krisala Riverside',
    description:
      'Compare top luxury residential projects in Wakad Central: 4.5-acre Mula Riverfront living, 78% open greens & 40+ amenities at Krisala Riverside.',
  },
  {
    slug: 'premium-projects-baner-balewadi',
    title: 'Premium Projects Near Baner & Balewadi | Wakad Riverfront',
    description:
      'Explore premium 3 & 4 BHK residences 8 mins from Balewadi High Street & Baner with larger floor plates and Mula Riverfront views in Wakad Central.',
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
      )
      .replace(
        /"@type": "WebPage",\s*"@id": "https:\/\/krisalariverside\.in\/#webpage",\s*"url": "https:\/\/krisalariverside\.in\/"/,
        `"@type": "WebPage",\n            "@id": "${canonicalUrl}#webpage",\n            "url": "${canonicalUrl}"`
      );

    const routeDir = path.join(distDir, route.slug);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
    console.log(`Generated programmatic SEO route: /${route.slug}/`);
  }
}

prerender();
