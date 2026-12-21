import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve(process.cwd(), 'dist');
const publicDir = path.resolve(process.cwd(), 'public');
const serverEntry = path.resolve(process.cwd(), 'dist-ssr/entry-server.js');
const indexPath = path.join(distDir, 'index.html');

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildFaqSchemaBlock(faqId, faqs) {
  const entities = faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  }));
  return `"@type": "FAQPage",\n            "@id": ${JSON.stringify(faqId)},\n            "mainEntity": ${JSON.stringify(entities)}`;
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

  const { render, PROGRAMMATIC_ROUTES, SEO_FAQS } = await import(pathToFileURL(serverEntry).href);
  const appHtml = render('');
  const faqRegex = /"@type": "FAQPage",\s*"@id": "https:\/\/krisalariverside\.in\/#faq",\s*"mainEntity": \[\s*\{[\s\S]*?\}\s*\]/;

  const rootHtml = template
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    .replace(faqRegex, buildFaqSchemaBlock('https://krisalariverside.in/#faq', SEO_FAQS));
  if (rootHtml === template) {
    throw new Error('Failed to inject pre-rendered HTML into <div id="root"></div>');
  }

  fs.writeFileSync(indexPath, rootHtml, 'utf-8');
  console.log(`Pre-rendered ${appHtml.length} bytes into dist/index.html (${SEO_FAQS.length} FAQs in JSON-LD)`);

  for (const route of PROGRAMMATIC_ROUTES) {
    const canonicalUrl = `https://krisalariverside.in/${route.slug}/`;
    const safeTitle = escapeHtml(route.title);
    const safeDesc = escapeHtml(route.description);
    const routeAppHtml = render(route.slug);
    const routeFaqs = (route.faqIndices || []).map((idx) => SEO_FAQS[idx]).filter(Boolean);

    let routeHtml = template
      .replace('<div id="root"></div>', `<div id="root">${routeAppHtml}</div>`)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
        `<meta name="description" content="${safeDesc}" />`
      )
      .replace(
        /<meta\s+name="keywords"\s+content="[^"]*"\s*\/>/,
        route.keywords
          ? `<meta name="keywords" content="${escapeHtml(route.keywords)}" />`
          : '$&'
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
        faqRegex,
        buildFaqSchemaBlock(`${canonicalUrl}#faq`, routeFaqs.length ? routeFaqs : SEO_FAQS.slice(0, 6))
      );

    const routeDir = path.join(distDir, route.slug);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
    console.log(`Generated unique SSR route (${routeAppHtml.length} bytes): /${route.slug}/`);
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

  const llmsTxt = `# Krisala Riverside, Central Wakad

> Krisala Riverside is an ultra-luxury 4.5-acre residential development by Krisala Developers along the Mula Riverfront in Central Wakad, Pune West, offering 3 BHK, 3.5 BHK + Study, and 4 BHK Sky Villas from ₹1.85 Cr* to ₹3.35 Cr* onwards.

Key project details: Survey No. 114, Mula Riverfront Road, Near Bhujbal Chowk, Central Wakad, Pune 411057 (+91 77440 09295, propsmartrealty@gmail.com).

## All Canonical Project, Corridor & Internal Krisala Pages (${allUrls.length} URLs)

- [Krisala Riverside, Central Wakad — Flagship Home](https://krisalariverside.in/): Overview, 3 & 4 BHK configurations, 40+ amenities, connectivity, 24 blogs, and 32 FAQs.
${PROGRAMMATIC_ROUTES.map((r) => `- [${r.title}](https://krisalariverside.in/${r.slug}/): ${r.description}`).join('\n')}
- [Digital E-Brochure](https://krisalariverside.in/krisala-riverside-wakad-brochure.html): Printable fact sheet for 3 & 4 BHK residences.

## Feeds & Machine-Readable Resources

- [Complete Knowledge Dossier](https://krisalariverside.in/llms-full.txt): Extended architectural, connectivity, comparison, and portfolio reference.
- [Structured AI Knowledge Graph](https://krisalariverside.in/ai-knowledge-graph.json): Machine-readable JSON-LD entity graph for RAG & LLM grounding.
- [Agentic Resource Discovery (ARD)](https://krisalariverside.in/.well-known/ard.json): Standard ARD manifest for autonomous agents.
- [RSS 2.0 Feed](https://krisalariverside.in/rss.xml) & [JSON Feed 1.1](https://krisalariverside.in/feed.json): Synchronized feed of all ${allUrls.length} canonical URLs.
- [Property & Unit Catalog Feed](https://krisalariverside.in/google-shopping-feed.xml): RSS 2.0 product catalog with INR pricing.
- [XML Sitemap Index](https://krisalariverside.in/sitemap-index.xml): Canonical pages and image sitemap.
`;

  for (const targetDir of [distDir, publicDir]) {
    fs.writeFileSync(path.join(targetDir, 'sitemap.xml'), sitemapXml, 'utf-8');
    fs.writeFileSync(path.join(targetDir, 'sitemap-index.xml'), sitemapIndexXml, 'utf-8');
    fs.writeFileSync(path.join(targetDir, 'rss.xml'), rssXml, 'utf-8');
    fs.writeFileSync(path.join(targetDir, 'feed.json'), jsonFeed, 'utf-8');
    fs.writeFileSync(path.join(targetDir, 'llms.txt'), llmsTxt, 'utf-8');
  }
  console.log(`Synced ${allUrls.length} URLs across sitemap.xml, sitemap-index.xml, rss.xml, feed.json, and llms.txt`);
}

prerender();
