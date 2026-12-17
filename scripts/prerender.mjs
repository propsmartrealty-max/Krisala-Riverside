import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve(process.cwd(), 'dist');
const publicDir = path.resolve(process.cwd(), 'public');
const serverEntry = path.resolve(process.cwd(), 'dist-ssr/entry-server.js');
const indexPath = path.join(distDir, 'index.html');

const PROGRAMMATIC_ROUTES = [
  {
    slug: 'krisala-riverside-central-wakad',
    h1Eyebrow: 'Krisala Riverside · Central Wakad',
    h1Headline: 'Krisala Riverside Central Wakad',
    h1Accent: '3 & 4 BHK Luxury Homes.',
    title: 'Krisala Riverside Central Wakad Pune | Price, Floor Plans & Booking',
    description:
      'Explore Krisala Riverside, Central Wakad, Pune: 4.5-acre Mula Riverfront 3 & 4 BHK luxury flats (₹1.85–₹3.35 Cr*), 40+ amenities, floor plans & private tour.',
    focusSummary:
      'Flagship 4.5-acre Mula Riverfront development at Survey No. 114, Near Bhujbal Chowk, Central Wakad, Pune 411057 featuring twin 32-storey towers, 78% open greens, and low-density 2–4 homes per floor.',
  },
  {
    slug: 'krisala-riverside-central-wakad-3-bhk',
    h1Eyebrow: '3 BHK & 3.5 BHK · Central Wakad',
    h1Headline: 'Krisala Riverside Central Wakad',
    h1Accent: '3 & 3.5 BHK Residences.',
    title: 'Krisala Riverside Central Wakad 3 BHK Flats (1,505–1,840 sq.ft.)',
    description:
      'Large 3 BHK (1,505 sq.ft.) & 3.5 BHK + Study (1,840 sq.ft.) riverfront flats at Krisala Riverside Central Wakad from ₹1.85 Cr*. Private lift foyer & river deck.',
    focusSummary:
      'The Atelier 3 BHK (1,340 sq.ft. carpet + 165 sq.ft. sky deck, 4 per floor) and The Promenade 3.5 BHK + Study (1,620 sq.ft. carpet + 220 sq.ft. wrap-around deck, 3 per floor) with 7-min Hinjewadi IT Park access.',
  },
  {
    slug: 'krisala-riverside-central-wakad-4-bhk-sky-villas',
    h1Eyebrow: '4 BHK Sky Villas · Central Wakad',
    h1Headline: 'The Sovereign 4 BHK',
    h1Accent: 'Sky Villas in Central Wakad.',
    title: 'Krisala Riverside Central Wakad 4 BHK Sky Villas (₹3.35 Cr*)',
    description:
      'Sovereign 4 BHK Sky Villas at Krisala Riverside, Central Wakad: 2,620 sq.ft. usable, 2 per floor, 11.6-ft ceilings & 340 sq.ft. sky deck from ₹3.35 Cr*.',
    focusSummary:
      'Strictly 2 Sovereign 4 BHK Sky Villas per floor (2,280 sq.ft. carpet + 340 sq.ft. sky verandah deck = 2,620 sq.ft. usable), private biometric lift foyer, dual master suites, show + wet kitchen & staff quarters.',
  },
  {
    slug: 'krisala-riverside-central-wakad-price-floor-plan',
    h1Eyebrow: 'Price List & 2D Floor Plans · Wakad',
    h1Headline: 'Krisala Riverside Central Wakad',
    h1Accent: 'Price List & Floor Plans.',
    title: 'Krisala Riverside Central Wakad Price, Carpet Area & Floor Plans',
    description:
      'Check Krisala Riverside Central Wakad 2D floor plans (1,340–2,280 sq.ft. RERA carpet), unit-wise price sheet (₹1.85 Cr*–₹3.35 Cr*) & download brochure.',
    focusSummary:
      'Transparent RERA carpet-to-deck breakdown with zero hidden loading: 3 BHK ₹1.85 Cr* onwards, 3.5 BHK + Study ₹2.28 Cr* onwards, and 4 BHK Sky Villa ₹3.35 Cr* onwards with HDFC/SBI/ICICI/Axis pre-approvals.',
  },
  {
    slug: 'krisala-riverside-central-wakad-brochure',
    h1Eyebrow: 'Official Digital Brochure · Wakad Central',
    h1Headline: 'Krisala Riverside Central Wakad',
    h1Accent: 'Brochure & Fact Sheet.',
    title: 'Krisala Riverside Central Wakad Brochure PDF, Plans & Cost Sheet',
    description:
      'Download the official Krisala Riverside Central Wakad e-brochure, 2D architectural floor plans, masterplan & priority launch price list. Call +91 77440 09295.',
    focusSummary:
      'Complete architectural dossier covering twin 32-storey Aluform towers, 450m Mula Riverfront promenade, 32nd-level Horizon Sky Club infinity pool, and unit-wise Vastu-compliant plans.',
  },
  {
    slug: 'krisala-riverside-central-wakad-new-launch',
    h1Eyebrow: 'New Launch Priority EOI · Wakad Central',
    h1Headline: 'Krisala Riverside Central Wakad',
    h1Accent: 'New Launch Window.',
    title: 'Krisala Riverside Central Wakad New Launch | Priority EOI & Offers',
    description:
      'Priority EOI open for Krisala Riverside Central Wakad New Launch: 3 BHK (₹1.85 Cr*), 3.5 BHK (₹2.28 Cr*) & 4 BHK Sky Villas (₹3.35 Cr*) on Mula Riverfront.',
    focusSummary:
      'Early-phase launch allotment window offering first-choice river-facing stacks, custom floor-rise options, and milestone-linked MahaRERA payment schedules.',
  },
  {
    slug: 'krisala-riverside-central-wakad-riverfront-amenities',
    h1Eyebrow: '40+ Amenities · Mula Riverfront',
    h1Headline: 'Horizon Sky Club & 450m',
    h1Accent: 'Riverfront Promenade.',
    title: 'Krisala Riverside Central Wakad Amenities & 32nd-Level Sky Club',
    description:
      'Explore 40+ luxury amenities at Krisala Riverside Central Wakad: 32nd-level heated infinity pool, 450m Mula Riverfront promenade, Technogym & salt sauna.',
    focusSummary:
      'Three curated experience zones—The Horizon Sky Club (32nd level), 450m Mula Riverfront Promenade with zen reflecting water courts & pet spa, and The Atelier Wellness & Indoor Squash/Badminton Club.',
  },
  {
    slug: 'krisala-riverside-central-wakad-vs-wakad-projects',
    h1Eyebrow: 'Wakad Luxury Comparison · 2026',
    h1Headline: 'Krisala Riverside Central Wakad',
    h1Accent: 'vs. Top Wakad Projects.',
    title: 'Krisala Riverside Central Wakad vs Austin Aurus, Broadway & Luxton',
    description:
      'Compare Krisala Riverside Central Wakad vs Chandrarang Embercrest, Austin Aurus, PK Canopus, Paranjape Broadway, Saheel Luxton & Kasturi Epitome.',
    focusSummary:
      'Benchmarking Krisala Riverside’s 4.5-acre Mula Riverfront parcel, 78% open greens, 2–4 homes/floor density, and 165–340 sq.ft. cantilevered sky decks against inland Wakad developments.',
  },
  {
    slug: 'krisala-riverside-central-wakad-nri-investment',
    h1Eyebrow: 'NRI & HNI Wealth Desk · Wakad Central',
    h1Headline: 'NRI Luxury Property',
    h1Accent: 'in Central Wakad, Pune.',
    title: 'NRI Luxury 3 & 4 BHK Investment | Krisala Riverside Central Wakad',
    description:
      'High-yield NRI investment at Krisala Riverside Central Wakad: FEMA NRE/NRO acquisition, 4.2%–4.8% executive yields near Hinjewadi IT Park & Pune Metro.',
    focusSummary:
      'Dedicated Private Client desk for global Indian buyers with live 3D virtual walkthroughs, FEMA-compliant NRE/NRO disbursement, Power-of-Attorney registration, and corporate GCC leasing support.',
  },
  {
    slug: 'krisala-riverside-central-wakad-hinjewadi-baner',
    h1Eyebrow: 'Hinjewadi & Baner Corridor · Central Wakad',
    h1Headline: 'Krisala Riverside Central Wakad',
    h1Accent: 'Near Hinjewadi & Baner.',
    title: 'Luxury 3 & 4 BHK Near Hinjewadi & Baner | Krisala Riverside Wakad',
    description:
      '7 mins to Hinjewadi Phase 1 & 9 mins to Baner: 20–30% larger 3 & 4 BHK riverfront homes at Krisala Riverside, Central Wakad from ₹1.85 Cr*.',
    focusSummary:
      'Eliminate Baner arterial gridlock while staying 7 minutes from Hinjewadi IT Park Phases 1–3, 4 minutes from Wakad Chowk Metro, and 5 minutes from the Mumbai–Pune Expressway.',
  },
  {
    slug: 'krisala-riverside-central-wakad-balewadi-aundh',
    h1Eyebrow: 'Balewadi & Aundh Upgrade · Central Wakad',
    h1Headline: 'Upgrade from Balewadi & Aundh',
    h1Accent: 'to Central Wakad Riverfront.',
    title: '3 & 4 BHK Near Balewadi High Street & Aundh | Krisala Riverside',
    description:
      '8 mins to Balewadi High Street & 12 mins to Aundh: upgrade to 4.5-acre Mula Riverfront 3 & 4 BHK Sky Villas at Krisala Riverside, Central Wakad.',
    focusSummary:
      'Designed for Aundh and Balewadi families seeking modern 32-storey sky-club living, 100% EV-ready basement parking, and unobstructed 270° Mula River vistas.',
  },
  {
    slug: 'krisala-riverside-central-wakad-tathawade-punawale',
    h1Eyebrow: 'Tathawade & Punawale Upgrade · Central Wakad',
    h1Headline: 'Flagship Central Wakad',
    h1Accent: 'Over Tathawade & Punawale.',
    title: '3 & 4 BHK Luxury Near Tathawade & Punawale | Krisala Riverside',
    description:
      'Step up from Tathawade & Punawale to Central Wakad’s Mula Riverfront flagship: 1,505–2,620 sq.ft. 3 & 4 BHK homes by Krisala Developers.',
    focusSummary:
      'Natural flagship progression for families across Tathawade and Punawale—combining Krisala’s trusted Aluform quality with Central Wakad’s premier riverfront address.',
  },
  {
    slug: 'krisala-riverside-central-wakad-pimple-nilakh-saudagar',
    h1Eyebrow: 'Pimple Nilakh & Pimple Saudagar Upgrade',
    h1Headline: 'Upgrade to Krisala Riverside',
    h1Accent: 'in Central Wakad, Pune.',
    title: 'Upgrade from Pimple Nilakh & Saudagar | Krisala Riverside Wakad',
    description:
      'Move from older Pimple Nilakh & Pimple Saudagar societies to brand-new 3 & 4 BHK Mula Riverfront residences at Krisala Riverside, Central Wakad.',
    focusSummary:
      '20–30% larger usable floor plates, zero-vehicle landscaped podiums, and immediate proximity to Indira National School, EuroSchool Wakad, and Jupiter Hospital.',
  },
  {
    slug: 'krisala-riverside-central-wakad-sky-deck-homes',
    h1Eyebrow: 'Cantilevered Sky Decks · Central Wakad',
    h1Headline: 'Private Sky Deck 3 & 4 BHKs',
    h1Accent: 'at Krisala Riverside Wakad.',
    title: 'Private Sky Deck 3 & 4 BHK Homes | Krisala Riverside Central Wakad',
    description:
      '3 & 4 BHK apartments with 165–340 sq.ft. cantilevered timber-and-glass sky decks, 11.6-ft ceilings & private lift foyers at Krisala Riverside Wakad.',
    focusSummary:
      'Every residence extends outdoors onto an 18.6-ft to 34-ft cantilevered sky deck framed in European acoustic double glazing overlooking the Mula River.',
  },
  {
    slug: 'krisala-riverside-central-wakad-mula-river-view',
    h1Eyebrow: '270° Mula Riverfront · Central Wakad',
    h1Headline: 'Mula River View 3 & 4 BHK',
    h1Accent: 'Flats in Central Wakad.',
    title: 'Mula River View 3 & 4 BHK Flats | Krisala Riverside Central Wakad',
    description:
      'Permanent 270° Mula River views in Central Wakad: 450m landscaped riverfront promenade, zen water courts & 3 & 4 BHK luxury flats by Krisala Developers.',
    focusSummary:
      'Irreplaceable waterfront orientation along a sweeping Mula River bend in Central Wakad—naturally cooling indoor microclimates while guaranteeing unobstructed vistas.',
  },
  {
    slug: 'krisala-riverside-central-wakad-blogs-articles',
    h1Eyebrow: 'Editorial Journal & Market Guides',
    h1Headline: 'Krisala Riverside Central Wakad',
    h1Accent: 'Blogs & Market Articles.',
    title: 'Krisala Riverside Central Wakad Blogs, Guides & Pune Market Insights',
    description:
      'Read 18 in-depth articles on Krisala Riverside Central Wakad, 3 & 4 BHK floor plans, Wakad vs Baner ROI, NRI checklist & Pune luxury real estate 2026.',
    focusSummary:
      'Comprehensive buyer & investor editorial library covering Central Wakad infrastructure, Metro Line 3, Phoenix Mall corridor, Aluform specs, and West Pune micro-markets.',
  },
  {
    slug: 'krisala-riverside-central-wakad-faqs',
    h1Eyebrow: 'Verified Buyer & Investor Q&A',
    h1Headline: 'Krisala Riverside Central Wakad',
    h1Accent: '25 Essential FAQs.',
    title: 'Krisala Riverside Central Wakad FAQs | Carpet Area, RERA & Price',
    description:
      'Answers to 25 buyer FAQs on Krisala Riverside Central Wakad: carpet areas, 2–4 homes/floor density, MahaRERA, EV parking, schools & payment plans.',
    focusSummary:
      'Direct, structured answers on RERA carpet sizes, cantilevered decks, Vastu alignment, twin 32-storey tower specs, bank pre-approvals, and site visit scheduling.',
  },
  {
    slug: 'krisala-developers-pune-wakad-ecosystem',
    h1Eyebrow: 'Krisala Developers · Complete Pune Portfolio',
    h1Headline: 'The Krisala Ecosystem,',
    h1Accent: 'Led by Krisala Riverside Wakad.',
    title: 'Krisala Developers Pune & Wakad Ecosystem | Complete Project List',
    description:
      'Explore Krisala Developers’ 15+ Pune & PCMC projects across Wakad, Tathawade, Punawale, Ravet & Hinjewadi, led by flagship Krisala Riverside Wakad.',
    focusSummary:
      'Full portfolio directory spanning 41 Presidency Towers, 41 Commune, 41 Estasha (Wakad), 41 Luxovert, Aventis, Shakai, Cosmo, Elite (Tathawade), 41 Zillenia, Estera, Rizz (Punawale), and 41 Evoke/Magia (Ravet).',
  },
  {
    slug: 'pune-luxury-real-estate-krisala-riverside-wakad',
    h1Eyebrow: 'Pune Luxury Real Estate · ₹1.85–₹3.35 Cr+',
    h1Headline: 'Pune Ultra-Luxury Living',
    h1Accent: 'at Krisala Riverside Wakad.',
    title: 'Pune Luxury Real Estate (₹1.85–₹3.35 Cr+) | Krisala Riverside Wakad',
    description:
      'Discover ultra-luxury riverfront homes in Pune real estate: Italian travertine floors, private lift foyers & sky infinity pool at Krisala Riverside Wakad.',
    focusSummary:
      'Setting the 2026 Pune luxury real estate benchmark with low-density waterfront towers, 11.6-ft ceilings, and institutional connectivity to Hinjewadi and the Expressway.',
  },
  {
    slug: 'west-pune-luxury-3-4-bhk-krisala-riverside',
    h1Eyebrow: 'West Pune 7-Market Benchmark',
    h1Headline: 'West Pune Luxury 3 & 4 BHKs',
    h1Accent: 'at Krisala Riverside Wakad.',
    title: 'West Pune Luxury 3 & 4 BHK Homes | Krisala Riverside Central Wakad',
    description:
      'Compare luxury 3 & 4 BHK flats across West Pune—Wakad Central, Baner, Balewadi, Aundh, Hinjewadi, Pimple Nilakh & Pimple Saudagar.',
    focusSummary:
      'Side-by-side West Pune benchmark showing how Central Wakad delivers 20–30% larger usable carpet areas and true riverfront living versus dense inland towers.',
  },
  {
    slug: 'krisala-riverside-central-wakad-sample-flat-site-visit',
    h1Eyebrow: 'Private Client Desk · Sample Residence',
    h1Headline: 'Book a Sample Flat Tour at',
    h1Accent: 'Krisala Riverside Central Wakad.',
    title: 'Krisala Riverside Central Wakad Sample Flat & Site Visit Booking',
    description:
      'Schedule a private chauffeur-driven site visit & sample residence tour at Krisala Riverside, Central Wakad (10 AM–7 PM IST). Call +91 77440 09295.',
    focusSummary:
      'Inspect full-scale 3 & 4 BHK layouts, Italian travertine finishes, acoustic double-glazed sliders, and the 450m Mula Riverfront promenade at Survey No. 114, Central Wakad.',
  },
  {
    slug: 'krisala-riverside-central-wakad-maharera-specs',
    h1Eyebrow: 'MahaRERA · Aluform & EV Specifications',
    h1Headline: 'Aluform Engineering &',
    h1Accent: 'MahaRERA Transparency.',
    title: 'Krisala Riverside Central Wakad MahaRERA, Aluform & EV Specs',
    description:
      'Review MahaRERA escrow governance, monolithic Aluform construction, European acoustic glazing & 100% EV-ready basement specs at Krisala Riverside Wakad.',
    focusSummary:
      'Engineered for generational durability with monolithic Aluform precision, VRV air-conditioning provisions, rainwater harvesting, and vehicle-free podium safety.',
  },
  {
    slug: 'krisala-riverside-central-wakad-kothrud-bavdhan-sus',
    h1Eyebrow: 'Kothrud · Bavdhan · Sus Upgrade Corridor',
    h1Headline: 'Upgrade from Kothrud & Bavdhan',
    h1Accent: 'to Central Wakad Riverfront.',
    title: '3 & 4 BHK Upgrade from Kothrud, Bavdhan & Sus | Krisala Riverside',
    description:
      'Families from Kothrud, Bavdhan & Sus upgrading to modern 3 & 4 BHK riverfront sky villas with 32nd-level infinity pool at Krisala Riverside Central Wakad.',
    focusSummary:
      'Direct NH-48 bypass access connects Kothrud, Bavdhan, and Sus families to 1,505–2,620 sq.ft. Vastu-aligned riverfront homes in Central Wakad.',
  },
  {
    slug: 'krisala-riverside-central-wakad-ravet-kiwale',
    h1Eyebrow: 'Ravet · Kiwale · PCMC Upgrade Corridor',
    h1Headline: 'PCMC Upgrade to Flagship',
    h1Accent: 'Krisala Riverside Central Wakad.',
    title: 'Upgrade from Ravet & Kiwale to Krisala Riverside Central Wakad',
    description:
      'Upgrade from Ravet, Kiwale & PCMC projects to Krisala Developers’ flagship 3 & 4 BHK Mula Riverfront residences in Central Wakad, Pune.',
    focusSummary:
      '5 minutes from the Mumbai–Pune Expressway Wakad entry, offering existing Krisala and PCMC homeowners a generational step up into ultra-luxury riverfront living.',
  },
];

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildRouteArticleHtml(route, canonicalUrl) {
  return `<section id="route-seo-brief" aria-label="${escapeHtml(route.title)}" class="bg-[#0E1619] text-white border-t border-white/10 py-14">
  <div class="max-w-7xl mx-auto px-6 lg:px-10">
    <article itemscope itemtype="https://schema.org/Article" class="rounded-3xl bg-[#152125] border border-[#C5A059]/30 p-7 sm:p-10 space-y-5">
      <meta itemprop="mainEntityOfPage" content="${canonicalUrl}" />
      <div class="text-[11px] uppercase tracking-[0.24em] text-[#DEC185] font-semibold">${escapeHtml(route.h1Eyebrow)}</div>
      <h2 itemprop="headline" class="font-serif text-2xl sm:text-4xl text-white">${escapeHtml(route.title)}</h2>
      <p itemprop="description" class="text-sm sm:text-base text-white/85 font-light leading-relaxed max-w-4xl">${escapeHtml(route.focusSummary)}</p>
      <dl class="grid sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 text-xs">
        <div><dt class="uppercase tracking-[0.16em] text-[#DEC185] mb-1">Project &amp; Address</dt><dd class="text-white/90">Krisala Riverside, Survey No. 114, Mula Riverfront Road, Central Wakad, Pune 411057</dd></div>
        <div><dt class="uppercase tracking-[0.16em] text-[#DEC185] mb-1">Configurations</dt><dd class="text-white/90">3 BHK (1,505 sq.ft. · ₹1.85 Cr*) · 3.5 BHK (1,840 sq.ft. · ₹2.28 Cr*) · 4 BHK Sky Villa (2,620 sq.ft. · ₹3.35 Cr*)</dd></div>
        <div><dt class="uppercase tracking-[0.16em] text-[#DEC185] mb-1">Private Client Desk</dt><dd class="text-white/90">+91 77440 09295 · propsmartrealty@gmail.com</dd></div>
      </dl>
    </article>
  </div>
</section>`;
}

async function prerender() {
  let template = fs.readFileSync(indexPath, 'utf-8');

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
    const routeBriefHtml = buildRouteArticleHtml(route, canonicalUrl);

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
        /<link rel="alternate" hreflang="en-IN" href="https:\/\/krisalariverside\.in\/" \/>/,
        `<link rel="alternate" hreflang="en-IN" href="${canonicalUrl}" />`
      )
      .replace(
        /<link rel="alternate" hreflang="x-default" href="https:\/\/krisalariverside\.in\/" \/>/,
        `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`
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
        `"@type": "BreadcrumbList",\n            "@id": "${canonicalUrl}#breadcrumb",\n            "itemListElement": [\n              { "@type": "ListItem", "position": 1, "name": "Krisala Riverside, Central Wakad", "item": "https://krisalariverside.in/" },\n              { "@type": "ListItem", "position": 2, "name": ${JSON.stringify(route.h1Eyebrow)}, "item": "${canonicalUrl}" }\n            ]`
      )
      .replace(
        /"@type": "WebPage",\s*"@id": "https:\/\/krisalariverside\.in\/#webpage",\s*"url": "https:\/\/krisalariverside\.in\/"/,
        `"@type": "WebPage",\n            "@id": "${canonicalUrl}#webpage",\n            "url": "${canonicalUrl}"`
      )
      .replace(
        /<h1([^>]*)>[\s\S]*?<\/h1>/,
        `<h1$1><span class="block text-xl sm:text-2xl tracking-[0.14em] uppercase text-[#DEC185] font-sans font-medium mb-2">${escapeHtml(route.h1Eyebrow)}</span>${escapeHtml(route.h1Headline)} <span class="italic text-shimmer-gold">${escapeHtml(route.h1Accent)}</span></h1>`
      )
      .replace('</main>', `${routeBriefHtml}</main>`);

    const routeDir = path.join(distDir, route.slug);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
    console.log(`Generated programmatic SEO route: /${route.slug}/`);
  }

  // Sync sitemap.xml, sitemap-index.xml, rss.xml, and feed.json across public/ and dist/
  const today = new Date().toISOString().slice(0, 10);
  const nowIso = new Date().toISOString();
  const nowRfc822 = new Date().toUTCString();

  const allUrls = [
    { url: 'https://krisalariverside.in/', priority: '1.0' },
    ...PROGRAMMATIC_ROUTES.map((r) => ({
      url: `https://krisalariverside.in/${r.slug}/`,
      priority: r.slug.startsWith('krisala-riverside-central-wakad') ? '0.9' : '0.8',
    })),
  ];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.url}</loc>
    <xhtml:link rel="alternate" hreflang="en-IN" href="${u.url}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${u.url}" />
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://krisalariverside.in/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://krisalariverside.in/sitemap-images.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>
`;

  const feedItems = [
    {
      url: 'https://krisalariverside.in/',
      title: 'Krisala Riverside, Central Wakad — 3 & 4 BHK Luxury Riverfront Homes',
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
      title: 'Krisala Riverside, Central Wakad — Official Residences & Pune West Feed',
      home_page_url: 'https://krisalariverside.in/',
      feed_url: 'https://krisalariverside.in/feed.json',
      description:
        'Synchronized feed of Krisala Riverside, Central Wakad 3 & 4 BHK riverfront residences, floor plans, pricing, and Pune real estate market guides.',
      language: 'en-IN',
      authors: [{ name: 'Krisala Developers · Private Client Desk', url: 'https://krisalariverside.in/' }],
      items: feedItems.map((item) => ({
        id: item.url,
        url: item.url,
        title: item.title,
        content_text: item.summary,
        summary: item.summary,
        date_published: nowIso,
        tags: [item.tag, 'Krisala Riverside', 'Central Wakad', 'Pune Real Estate'],
      })),
    },
    null,
    2
  );

  for (const targetDir of [distDir, publicDir]) {
    fs.writeFileSync(path.join(targetDir, 'sitemap.xml'), sitemapXml, 'utf-8');
    fs.writeFileSync(path.join(targetDir, 'sitemap-index.xml'), sitemapIndexXml, 'utf-8');
    fs.writeFileSync(path.join(targetDir, 'rss.xml'), rssXml, 'utf-8');
    fs.writeFileSync(path.join(targetDir, 'feed.json'), jsonFeed, 'utf-8');
  }
  console.log(`Synced ${allUrls.length} URLs across sitemap.xml, sitemap-index.xml, rss.xml, and feed.json`);
}

prerender();
