import { ArrowUpRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import type { ProgrammaticRoute } from '../data/programmaticRoutes';
import { COMPARISON_ROWS, LAUNCH_CONTENT_ARTICLES } from '../data/launchContentPlan';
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

  return (
    <div className="bg-[#F7F5F0] text-[#0E1619]">
      {/* Route-Specific Architectural Highlights & Deep Dive */}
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

      {/* Curated Articles for This Topic */}
      {featuredArticles.length > 0 && (
        <section className="py-16 lg:py-20 border-b border-[#E2DDD3]">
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
                  className="p-6 rounded-3xl bg-white border border-[#E2DDD3] flex flex-col justify-between gap-4"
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
        <section className="py-16 lg:py-20 bg-white border-b border-[#E2DDD3]">
          <div className="max-w-4xl mx-auto px-6 lg:px-10 space-y-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#7A591C] font-semibold">
              <ShieldCheck className="w-4 h-4" />
              Verified Buyer Q&amp;A
            </div>
            <div className="space-y-4">
              {featuredFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="p-6 rounded-2xl bg-[#F7F5F0] border border-[#E2DDD3] space-y-2"
                >
                  <h3 className="font-serif text-xl text-[#0E1619]">{faq.question}</h3>
                  <p className="text-sm text-[#3D494C] font-light leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
