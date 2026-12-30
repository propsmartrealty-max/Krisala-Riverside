import { ArrowUpRight, CheckCircle2, Compass, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { PROGRAMMATIC_ROUTES, type ProgrammaticRoute } from '../data/programmaticRoutes';
import {
  COMPARISON_ROWS,
  LAUNCH_CONTENT_ARTICLES,
  WAKAD_PROJECT_COMPARISONS,
  WEST_PUNE_7_MARKET_COMPARISON,
} from '../data/launchContentPlan';
import { CONNECTIVITY_ITEMS } from '../data/projectData';
import { SEO_FAQS } from '../data/seoEcosystem';

interface RouteLandingPageProps {
  route: ProgrammaticRoute;
  onOpenInquiry: (context: string) => void;
}

export function RouteLandingPage({ route, onOpenInquiry }: RouteLandingPageProps) {
  const featuredArticles = route.articleIndices
    .map((idx) => LAUNCH_CONTENT_ARTICLES[idx])
    .filter(Boolean);
  const featuredFaqs = route.faqIndices.map((idx) => SEO_FAQS[idx]).filter(Boolean);

  // Build contextual topic-cluster spoke links (excluding current route) for in-body link equity
  const relatedRoutes = PROGRAMMATIC_ROUTES.filter((r) => r.slug !== route.slug).slice(0, 6);
  const routeSearchTerms = (route.keywords || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <div className="bg-[#F7F5F0] text-[#0E1619]">
      {/* Featured Snippet Direct Answer + Route Overview */}
      <section className="py-16 lg:py-24 border-b border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#7A591C] font-semibold">
                {route.h1Eyebrow}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#0E1619] leading-tight">
                {route.title}
              </h2>
              <p className="text-sm sm:text-base text-[#3D494C] font-light leading-relaxed">
                {route.focusSummary}
              </p>
              <div className="p-4 rounded-2xl bg-white border border-[#C5A059]/40 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#7A591C] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Key Takeaway · Central Wakad, Pune 411057
                </div>
                <p className="text-xs sm:text-sm text-[#0E1619] leading-relaxed">
                  Krisala Riverside on Mula Riverfront Road, Central Wakad offers 4.5 acres of low-density
                  waterfront living (2–4 homes/floor), 3 BHK (₹1.85 Cr*), 3.5 BHK + Study (₹2.28 Cr*), and
                  4 BHK Sky Villas (₹3.35 Cr*) 7 minutes from Hinjewadi IT Park.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenInquiry(route.title)}
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E1619] hover:bg-[#152125] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer"
                >
                  {route.ctaLabel}
                  <ArrowUpRight className="w-4 h-4 text-[#DEC185]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {route.keyHighlights.map((point) => (
                <div
                  key={point}
                  className="p-5 rounded-2xl bg-white border border-[#E2DDD3] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#855F18] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#0E1619] leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {route.deepDiveSections.map((sec) => (
              <article
                key={sec.heading}
                className="p-7 rounded-3xl bg-white border border-[#E2DDD3] space-y-3"
              >
                <h3 className="font-serif text-2xl text-[#0E1619]">{sec.heading}</h3>
                <p className="text-sm text-[#3D494C] font-light leading-relaxed">{sec.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Unit Matrix Snapshot */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#7A591C] font-semibold">
                Krisala Riverside · Central Wakad Inventory
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#0E1619] mt-1">
                3 BHK, 3.5 BHK &amp; 4 BHK Sky Villa Specifications
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#5D6B68]">
              <MapPin className="w-3.5 h-3.5 text-[#855F18]" />
              Survey No. 114, Mula Riverfront Road, Central Wakad, Pune 411057
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#E2DDD3]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F5F0] text-[11px] uppercase tracking-[0.16em] text-[#5D6B68] border-b border-[#E2DDD3]">
                  <th className="py-3.5 px-5 font-semibold">Residence</th>
                  <th className="py-3.5 px-4 font-semibold">RERA Carpet</th>
                  <th className="py-3.5 px-4 font-semibold">Sky Deck</th>
                  <th className="py-3.5 px-4 font-semibold">Total Usable</th>
                  <th className="py-3.5 px-4 font-semibold">Density</th>
                  <th className="py-3.5 px-5 font-semibold">Indicative Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD3]/70 text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.config}>
                    <td className="py-4 px-5 font-serif text-base font-medium text-[#0E1619]">
                      {row.config}
                    </td>
                    <td className="py-4 px-4 text-[#3D494C]">{row.carpet}</td>
                    <td className="py-4 px-4 text-[#3D494C]">{row.deck}</td>
                    <td className="py-4 px-4 font-semibold text-[#0E1619]">{row.total}</td>
                    <td className="py-4 px-4 text-[#3D494C]">{row.density}</td>
                    <td className="py-4 px-5 font-semibold text-[#7A591C]">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Central Wakad Connectivity & West Pune Benchmark */}
      <section className="py-16 lg:py-20 border-b border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-10">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#7A591C] font-semibold">
                Location Intelligence · Central Wakad
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#0E1619]">
                Minutes from Hinjewadi, Metro Line 3 &amp; Baner
              </h2>
              <p className="text-sm text-[#3D494C] font-light leading-relaxed">
                Survey No. 114 on Mula Riverfront Road places residents at the center of Pune West’s
                highest-growth residential, IT, school, and healthcare network.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {CONNECTIVITY_ITEMS.slice(0, 6).map((c) => (
                  <div key={c.place} className="p-3.5 rounded-xl bg-white border border-[#E2DDD3]">
                    <div className="text-xs font-semibold text-[#0E1619]">{c.place}</div>
                    <div className="text-[11px] text-[#7A591C] font-medium mt-0.5">
                      {c.time} · {c.distance}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#7A591C] font-semibold">
                West Pune 7-Market &amp; Wakad Project Benchmark
              </span>
              <div className="overflow-x-auto rounded-2xl bg-white border border-[#E2DDD3]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F7F5F0] text-[10px] uppercase tracking-[0.16em] text-[#5D6B68] border-b border-[#E2DDD3]">
                      <th className="py-3 px-4 font-semibold">Market / Project</th>
                      <th className="py-3 px-4 font-semibold">Typical Sizes</th>
                      <th className="py-3 px-4 font-semibold">Krisala Riverside Edge</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DDD3]/70 text-xs">
                    {WEST_PUNE_7_MARKET_COMPARISON.slice(0, 4).map((m) => (
                      <tr key={m.market}>
                        <td className="py-3 px-4 font-semibold text-[#0E1619]">{m.market}</td>
                        <td className="py-3 px-4 text-[#3D494C]">{m.typicalSize}</td>
                        <td className="py-3 px-4 text-[#7A591C]">{m.krisalaEdge}</td>
                      </tr>
                    ))}
                    {WAKAD_PROJECT_COMPARISONS.slice(1, 3).map((w) => (
                      <tr key={w.project}>
                        <td className="py-3 px-4 font-semibold text-[#0E1619]">{w.project}</td>
                        <td className="py-3 px-4 text-[#3D494C]">{w.configurations}</td>
                        <td className="py-3 px-4 text-[#3D494C]">{w.positioning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Articles for This Topic */}
      {featuredArticles.length > 0 && (
        <section className="py-16 lg:py-20 bg-white border-b border-[#E2DDD3]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#7A591C] font-semibold">
                Curated Market Intelligence
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#0E1619] mt-1">
                Related Central Wakad &amp; West Pune Guides
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="p-6 rounded-3xl bg-[#F7F5F0] border border-[#E2DDD3] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#855F18] font-semibold">
                      {article.intentTag} · {article.readTime}
                    </div>
                    <h3 className="font-serif text-xl text-[#0E1619] leading-snug">
                      {article.headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5D6B68] font-light leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(article.headline)}
                    className="inline-flex items-center gap-1.5 min-h-[28px] py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E1619] hover:text-[#855F18] cursor-pointer"
                  >
                    Request Dossier
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#855F18]" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Curated FAQs for This Topic */}
      {featuredFaqs.length > 0 && (
        <section className="py-16 lg:py-20 border-b border-[#E2DDD3]">
          <div className="max-w-4xl mx-auto px-6 lg:px-10 space-y-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#7A591C] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              Verified Buyer Q&amp;A
            </div>
            <div className="space-y-4">
              {featuredFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="p-6 rounded-2xl bg-white border border-[#E2DDD3] space-y-2"
                >
                  <h3 className="font-serif text-xl text-[#0E1619]">{faq.question}</h3>
                  <p className="text-sm text-[#3D494C] font-light leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contextual Topic-Cluster Internal Links (Hub & Spoke) */}
      <section className="py-14 bg-white border-b border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-8">
          {routeSearchTerms.length > 0 && (
            <div className="p-6 rounded-2xl bg-[#F7F5F0] border border-[#E2DDD3] space-y-3">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#7A591C] font-semibold">
                Buyer Search &amp; Configuration Coverage · {route.h1Eyebrow}
              </div>
              <div className="flex flex-wrap gap-2">
                {routeSearchTerms.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => onOpenInquiry(term)}
                    className="px-3.5 py-2 min-h-[32px] rounded-full bg-white border border-[#E2DDD3] hover:border-[#C5A059] text-xs text-[#3D494C] hover:text-[#0E1619] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#7A591C] font-semibold">
            <Compass className="w-4 h-4" />
            Explore Related Krisala Riverside &amp; Central Wakad Guides
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedRoutes.map((rel) => (
              <a
                key={rel.slug}
                href={`/${rel.slug}/`}
                className="p-5 rounded-2xl bg-[#F7F5F0] border border-[#E2DDD3] hover:border-[#C5A059] transition-colors flex flex-col justify-between gap-2"
              >
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#7A591C] font-semibold">
                  {rel.h1Eyebrow}
                </span>
                <div className="font-serif text-lg text-[#0E1619] font-medium leading-snug">
                  {rel.title}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E1619]">
                  Read Full Guide <ArrowUpRight className="w-3.5 h-3.5 text-[#855F18]" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
