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
  {
    slug: 'luxury-3-bhk-flats-baner',
    h1Eyebrow: 'Baner Upgrade · 3 BHK Riverfront',
    h1Headline: 'Luxury 3 BHK Flats Near',
    h1Accent: 'Baner, Pune West.',
    title: 'Luxury 3 BHK Flats Near Baner (₹1.85 Cr*) | Krisala Riverside',
    description:
      'Compare Baner 3 BHK prices vs Krisala Riverside Wakad Central: 1,505–1,840 sq.ft. usable, private river deck & 10 mins to Baner. Book site visit: 7744009295.',
  },
  {
    slug: 'luxury-4-bhk-flats-baner',
    h1Eyebrow: 'Baner Upgrade · 4 BHK Sky Villas',
    h1Headline: 'Luxury 4 BHK Sky Villas',
    h1Accent: 'Near Baner & Wakad.',
    title: 'Luxury 4 BHK Flats Near Baner (₹3.35 Cr*) | Krisala Sky Villas',
    description:
      'Sovereign 4 BHK Sky Villas 10 mins from Baner: 2,620 sq.ft. usable, 2 per floor, private lift foyer & 340 sq.ft. sky verandah at Krisala Riverside.',
  },
  {
    slug: 'luxury-flats-balewadi-high-street',
    h1Eyebrow: '8 Mins to Balewadi High Street',
    h1Headline: '3 & 4 BHK Luxury Near',
    h1Accent: 'Balewadi High Street.',
    title: 'Luxury 3 & 4 BHK Near Balewadi High Street | Krisala Wakad',
    description:
      '8 mins to Balewadi High Street: 4.5-acre Mula Riverfront 3 & 4 BHK luxury homes in Central Wakad with 78% open greens & 32nd-level infinity pool.',
  },
  {
    slug: 'luxury-3-bhk-4-bhk-hinjewadi',
    h1Eyebrow: '7 Mins to Hinjewadi IT Park',
    h1Headline: '3 & 4 BHK Luxury Near',
    h1Accent: 'Hinjewadi IT Park.',
    title: 'Luxury 3 & 4 BHK Flats Near Hinjewadi Phase 1, 2 & 3 | Wakad',
    description:
      '7 mins from Hinjewadi IT Park: spacious 3 BHK (₹1.85 Cr*) & 4 BHK Sky Villas (₹3.35 Cr*) in Central Wakad with private decks & direct highway access.',
  },
  {
    slug: '3-bhk-4-bhk-flats-tathawade-punawale',
    h1Eyebrow: 'Tathawade · Punawale · Wakad Belt',
    h1Headline: 'Flagship 3 & 4 BHK Over',
    h1Accent: 'Tathawade & Punawale.',
    title: '3 & 4 BHK Luxury Flats Near Tathawade & Punawale | Krisala',
    description:
      'Upgrade from Tathawade & Punawale to Central Wakad’s Mula Riverfront flagship: 1,340–2,280 sq.ft. carpet 3 & 4 BHK homes by Krisala Developers.',
  },
  {
    slug: 'krisala-riverside-brochure-floor-plan',
    h1Eyebrow: 'Official Digital Brochure & Plans',
    h1Headline: 'Krisala Riverside Wakad',
    h1Accent: 'Brochure & Price Sheet.',
    title: 'Krisala Riverside Wakad Brochure PDF, Floor Plans & Price List',
    description:
      'Download Krisala Riverside Wakad official brochure, 2D floor plans (3 BHK, 3.5 BHK, 4 BHK Sky Villa) & priority launch price list. Call +91 77440 09295.',
  },
  {
    slug: 'krisala-riverside-vs-wakad-projects',
    h1Eyebrow: 'Wakad Luxury Comparison Guide',
    h1Headline: 'Krisala Riverside vs.',
    h1Accent: 'Top Wakad Projects.',
    title: 'Krisala Riverside vs Austin Aurus, Broadway & Luxton Wakad',
    description:
      'Unbiased comparison: Krisala Riverside Central Wakad vs Chandrarang Embercrest, Austin Aurus, PK Canopus, Paranjape Broadway, Saheel Luxton & Kasturi.',
  },
  {
    slug: 'nri-luxury-property-investment-wakad',
    h1Eyebrow: 'NRI & HNI Wealth Desk · Pune West',
    h1Headline: 'NRI Luxury Real Estate',
    h1Accent: 'Investment in Wakad.',
    title: 'NRI Luxury 3 & 4 BHK Investment in Wakad Pune | Krisala',
    description:
      'High-yield NRI investment in Central Wakad: 4.5-acre Mula Riverfront 3 & 4 BHK homes near Hinjewadi IT Park & Pune Metro with strong rental demand.',
  },
  {
    slug: 'river-view-flats-wakad-pune',
    h1Eyebrow: '270° Mula Riverfront Living',
    h1Headline: 'River View 3 & 4 BHK',
    h1Accent: 'Flats in Central Wakad.',
    title: 'Mula River View 3 & 4 BHK Flats in Wakad | Private Decks',
    description:
      'Wake up to permanent 270° Mula River views in Central Wakad: 450m landscaped riverfront promenade, cantilevered sky decks & 40+ luxury amenities.',
  },
  {
    slug: 'ready-sky-deck-apartments-pune-west',
    h1Eyebrow: 'Cantilevered Sky Decks · Pune West',
    h1Headline: 'Private Sky Deck Homes',
    h1Accent: 'in West Pune, Wakad.',
    title: 'Private Sky Deck 3 & 4 BHK Apartments in Pune West | Wakad',
    description:
      '3 & 4 BHK apartments in Pune West with 165–340 sq.ft. cantilevered private sky decks, 11.6-ft ceilings & private elevator foyers at Krisala Riverside.',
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
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
        `<meta name="twitter:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
        `<meta name="twitter:description" content="${safeDesc}" />`
      )
      .replace(
        /"@type": "BreadcrumbList",[\s\S]*?\]/,
        `"@type": "BreadcrumbList",\n            "@id": "${canonicalUrl}#breadcrumb",\n            "itemListElement": [\n              { "@type": "ListItem", "position": 1, "name": "Krisala Riverside", "item": "https://krisalariverside.in/" },\n              { "@type": "ListItem", "position": 2, "name": ${JSON.stringify(route.h1Eyebrow)}, "item": "${canonicalUrl}" }\n            ]`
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

  // Generate synced RSS 2.0 (/rss.xml) and JSON Feed 1.1 (/feed.json) for Google, ChatGPT & AI Fetchers
  const nowIso = new Date().toISOString();
  const nowRfc822 = new Date().toUTCString();
  const feedItems = [
    {
      url: 'https://krisalariverside.in/',
      title: 'Krisala Riverside, Wakad Central — 3 & 4 BHK Luxury Riverfront Homes',
      summary:
        'Flagship 4.5-acre Mula Riverfront development in Central Wakad, Pune West offering 3 BHK (₹1.85 Cr*), 3.5 BHK + Study (₹2.28 Cr*), and 4 BHK Sky Villas (₹3.35 Cr*).',
      tag: 'Flagship Overview',
    },
    ...PROGRAMMATIC_ROUTES.map((r) => ({
      url: `https://krisalariverside.in/${r.slug}/`,
      title: r.title,
      summary: r.description,
      tag: r.h1Eyebrow,
    })),
  ];

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Krisala Riverside, Central Wakad — Official Guides &amp; Residences Feed</title>
    <link>https://krisalariverside.in/</link>
    <atom:link href="https://krisalariverside.in/rss.xml" rel="self" type="application/rss+xml" />
    <description>Luxury 3 BHK, 3.5 BHK + Study, and 4 BHK Sky Villas on Mula Riverfront Road, Central Wakad, Pune West by Krisala Developers.</description>
    <language>en-IN</language>
    <lastBuildDate>${nowRfc822}</lastBuildDate>
${feedItems
  .map(
    (item) => `    <item>
      <title>${escapeHtml(item.title)}</title>
      <link>${item.url}</link>
      <guid isPermaLink="true">${item.url}</guid>
      <category>${escapeHtml(item.tag)}</category>
      <pubDate>${nowRfc822}</pubDate>
      <description>${escapeHtml(item.summary)}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`;

  const jsonFeed = JSON.stringify(
    {
      version: 'https://jsonfeed.org/version/1.1',
      title: 'Krisala Riverside, Central Wakad — Official Residences & West Pune Feed',
      home_page_url: 'https://krisalariverside.in/',
      feed_url: 'https://krisalariverside.in/feed.json',
      description:
        'Synchronized feed of Krisala Riverside, Central Wakad 3 & 4 BHK riverfront residences, floor plans, pricing, and West Pune market guides.',
      language: 'en-IN',
      authors: [{ name: 'Krisala Developers · Private Client Desk', url: 'https://krisalariverside.in/' }],
      items: feedItems.map((item) => ({
        id: item.url,
        url: item.url,
        title: item.title,
        content_text: item.summary,
        summary: item.summary,
        date_published: nowIso,
        tags: [item.tag, 'Krisala Riverside', 'Wakad Central', 'Pune West'],
      })),
    },
    null,
    2
  );

  for (const targetDir of [distDir, path.resolve(process.cwd(), 'public')]) {
    fs.writeFileSync(path.join(targetDir, 'rss.xml'), rssXml, 'utf-8');
    fs.writeFileSync(path.join(targetDir, 'feed.json'), jsonFeed, 'utf-8');
  }
  console.log(`Synced ${feedItems.length} entries to rss.xml and feed.json`);
}

prerender();
