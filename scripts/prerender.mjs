import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve(process.cwd(), 'dist');
const serverEntry = path.resolve(process.cwd(), 'dist-ssr/entry-server.js');
const indexPath = path.join(distDir, 'index.html');

const PROGRAMMATIC_ROUTES = [
  {
    slug: '3-bhk-wakad-central',
    h1Eyebrow: '3 BHK Luxury Flats · Wakad Central',
    h1Headline: 'Spacious 3 & 3.5 BHK',
    h1Accent: 'Riverfront Residences.',
    title: '3 BHK Luxury Flats in Wakad Central | Krisala Riverside',
    description:
      'Large 3 BHK & 3.5 BHK riverfront flats in Wakad Central (1,505–1,840 sq.ft.) from ₹1.85 Cr*. Private lift foyer, Mula River deck & 7 mins to Hinjewadi.',
  },
  {
    slug: '4-bhk-sky-villa-wakad',
    h1Eyebrow: '4 BHK Sky Villas · Wakad Central',
    h1Headline: 'The Sovereign 4 BHK',
    h1Accent: 'Riverfront Sky Villas.',
    title: '4 BHK Sky Villas in Wakad Central | Krisala Riverside Pune',
    description:
      'Sovereign 4 BHK Sky Villas in Wakad Central: 2,620 sq.ft. usable, 2 per floor, 11.6-ft ceilings & 340 sq.ft. sky deck from ₹3.35 Cr*. Book a private tour.',
  },
  {
    slug: 'krisala-developers-pune',
    h1Eyebrow: 'Krisala Developers · Pune & PCMC',
    h1Headline: 'The Krisala Ecosystem,',
    h1Accent: 'Flagship Wakad Central.',
    title: 'Krisala Developers Pune & Wakad Portfolio | Official Guide',
    description:
      'Explore Krisala Developers Pune & PCMC projects across Wakad, Tathawade, Punawale, Ravet & Hinjewadi, led by flagship Krisala Riverside, Wakad Central.',
  },
  {
    slug: 'west-pune-luxury-homes',
    h1Eyebrow: 'West Pune Luxury 3 & 4 BHKs',
    h1Headline: 'Wakad Central vs.',
    h1Accent: 'Baner, Aundh & Balewadi.',
    title: 'Large 3 & 4 BHK Luxury Homes in West Pune | Wakad vs Baner',
    description:
      'Compare large 3 & 4 BHK luxury apartments in West Pune: Krisala Riverside (Wakad Central) vs Baner, Balewadi, Aundh, Hinjewadi, Pimple Nilakh & Pimple Saudagar.',
  },
  {
    slug: 'wakad-new-launch-luxury-homes',
    h1Eyebrow: 'Wakad New Launch · Priority EOI',
    h1Headline: 'Krisala Riverside',
    h1Accent: 'Wakad New Launch.',
    title: 'Krisala Riverside Wakad New Launch | 3 & 4 BHK Riverfront',
    description:
      'Priority EOI for Krisala Riverside Wakad New Launch: 3 BHK (₹1.85 Cr*), 3.5 BHK (₹2.28 Cr*) & 4 BHK Sky Villas (₹3.35 Cr*) on Mula Riverfront.',
  },
  {
    slug: 'pune-luxury-real-estate',
    h1Eyebrow: 'Ultra-Luxury Pune Real Estate',
    h1Headline: 'Bespoke Waterfront',
    h1Accent: 'Living in Pune West.',
    title: 'Ultra-Luxury Real Estate in Pune (₹1.85–₹3.35 Cr+) | Wakad',
    description:
      'Ultra-luxury riverfront homes in Pune: private lift foyers, Italian travertine floors & 32nd-level infinity pool at Krisala Riverside, Wakad Central.',
  },
  {
    slug: 'krisala-riverside-price-floor-plan',
    h1Eyebrow: 'Price List, Floor Plans & Brochure',
    h1Headline: 'Krisala Riverside',
    h1Accent: 'Floor Plans & Pricing.',
    title: 'Krisala Riverside Wakad Price, 2D Floor Plans & Brochure',
    description:
      'View Krisala Riverside Wakad Central 2D floor plans (1,340–2,280 sq.ft. carpet), all-inclusive price list & download the official digital e-brochure.',
  },
  {
    slug: 'hinjewadi-baner-balewadi-luxury-homes',
    h1Eyebrow: 'Hinjewadi · Baner · Balewadi Belt',
    h1Headline: '3 & 4 BHK Luxury Near',
    h1Accent: 'Hinjewadi & Balewadi.',
    title: '3 & 4 BHK Flats Near Hinjewadi, Baner & Balewadi | Wakad',
    description:
      '7 mins to Hinjewadi Phase 1 & 8 mins to Balewadi High Street. Low-density 3 & 4 BHK riverfront luxury flats at Krisala Riverside, Wakad Central.',
  },
  {
    slug: 'aundh-pimple-nilakh-pimple-saudagar-upgrade',
    h1Eyebrow: 'Aundh · Pimple Nilakh · Pimple Saudagar',
    h1Headline: 'Upgrade to Riverfront',
    h1Accent: '3 & 4 BHK Sky Villas.',
    title: 'Upgrade from Aundh & Pimple Nilakh to 4 BHK Wakad Villas',
    description:
      'Upgrade from older Aundh, Pimple Nilakh & Pimple Saudagar flats to 4.5-acre Mula Riverfront 3 & 4 BHK Sky Villas at Krisala Riverside, Wakad Central.',
  },
  {
    slug: 'krisala-riverside-wakad',
    h1Eyebrow: 'Krisala Riverside · Central Wakad',
    h1Headline: 'Krisala Riverside Wakad',
    h1Accent: '3 & 4 BHK Luxury Homes.',
    title: 'Krisala Riverside Wakad Pune | Price, Floor Plans & Location',
    description:
      'Explore Krisala Riverside Wakad, Pune: 3 & 4 BHK riverfront flats, floor plans, 40+ amenities, Mula Riverfront location, pricing & priority booking.',
  },
  {
    slug: 'luxury-3-bhk-flats-wakad',
    h1Eyebrow: 'Luxury 3 BHK Flats · Wakad',
    h1Headline: 'Luxury 3 BHK Flats in',
    h1Accent: 'Central Wakad, Pune.',
    title: 'Luxury 3 BHK Flats in Wakad Pune | Krisala Riverside',
    description:
      'Buy luxury 3 BHK & 3.5 BHK flats in Central Wakad (1,505–1,840 sq.ft.) with private river decks, clubhouse & Hinjewadi connectivity from ₹1.85 Cr*.',
  },
  {
    slug: 'luxury-4-bhk-flats-wakad',
    h1Eyebrow: 'Luxury 4 BHK Flats · Wakad',
    h1Headline: 'Ultra-Luxury 4 BHK',
    h1Accent: 'Residences in Wakad.',
    title: 'Luxury 4 BHK Flats in Wakad Pune | Krisala Sky Villas',
    description:
      'Ultra-luxury 4 BHK apartments in Wakad Central: 2,620 sq.ft. usable, 2 residences per floor, 11.6-ft ceilings & 340 sq.ft. deck from ₹3.35 Cr*.',
  },
  {
    slug: 'luxury-apartments-west-pune',
    h1Eyebrow: 'Luxury Apartments · West Pune',
    h1Headline: 'Luxury Apartments in',
    h1Accent: 'West Pune Waterfront.',
    title: 'Luxury Apartments in West Pune | Krisala Riverside Wakad',
    description:
      'Discover ultra-luxury riverfront apartments in West Pune across Wakad, Baner, Balewadi, Hinjewadi, Aundh, Tathawade & Pimple Nilakh.',
  },
  {
    slug: '3-bhk-flats-west-pune',
    h1Eyebrow: '3 BHK Flats · West Pune',
    h1Headline: 'Spacious 3 BHK Flats',
    h1Accent: 'Across West Pune.',
    title: '3 BHK Flats in West Pune | Wakad, Baner & Hinjewadi Homes',
    description:
      'Spacious 3 BHK luxury apartments in West Pune with cantilevered river decks, private lift foyers & 7-minute Hinjewadi IT Park connectivity.',
  },
  {
    slug: '4-bhk-flats-west-pune',
    h1Eyebrow: '4 BHK Flats · West Pune',
    h1Headline: 'Exclusive 4 BHK Flats',
    h1Accent: 'in West Pune & Wakad.',
    title: '4 BHK Flats in West Pune | Riverfront Sky Villas Wakad',
    description:
      'Exclusive 4 BHK luxury homes in West Pune featuring 2,280 sq.ft. carpet, dual master suites & 32nd-level heated infinity pool in Wakad Central.',
  },
  {
    slug: 'luxury-projects-wakad',
    h1Eyebrow: 'Best Luxury Projects · Wakad',
    h1Headline: 'Premier Luxury Project',
    h1Accent: 'in Central Wakad.',
    title: 'Best Luxury Residential Projects in Wakad | Krisala Riverside',
    description:
      'Compare top luxury residential projects in Wakad Central: 4.5-acre Mula Riverfront living, 78% open greens & 40+ amenities at Krisala Riverside.',
  },
  {
    slug: 'premium-projects-baner-balewadi',
    h1Eyebrow: 'Baner · Balewadi · Wakad Corridor',
    h1Headline: 'Premium Homes Near',
    h1Accent: 'Baner & Balewadi.',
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
  let template = fs.readFileSync(indexPath, 'utf-8');

  // Inline Vite-generated CSS to eliminate render-blocking stylesheet requests on FCP/LCP
  const cssMatch = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
  if (cssMatch) {
    const cssFilePath = path.join(distDir, cssMatch[1].replace(/^\//, ''));
    if (fs.existsSync(cssFilePath)) {
      const cssContent = fs.readFileSync(cssFilePath, 'utf-8');
      template = template.replace(cssMatch[0], `<style>${cssContent}</style>`);
      console.log(`Inlined ${cssContent.length} bytes of CSS (${cssMatch[1]})`);
    }
  }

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
      )
      .replace(
        /<h1([^>]*)>[\s\S]*?<\/h1>/,
        `<h1$1><span class="block text-xl sm:text-2xl tracking-[0.14em] uppercase text-[#DEC185] font-sans font-medium mb-2">${escapeHtml(route.h1Eyebrow)}</span>${escapeHtml(route.h1Headline)} <span class="italic text-shimmer-gold">${escapeHtml(route.h1Accent)}</span></h1>`
      );

    const routeDir = path.join(distDir, route.slug);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
    console.log(`Generated programmatic SEO route: /${route.slug}/`);
  }
}

prerender();
