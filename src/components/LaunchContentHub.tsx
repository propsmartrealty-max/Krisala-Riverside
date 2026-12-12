import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import {
  COMPARISON_ROWS,
  LAUNCH_CONTENT_ARTICLES,
  LAUNCH_MILESTONES,
  PUNE_CORRIDOR_COMPARISON,
} from '../data/launchContentPlan';

interface LaunchContentHubProps {
  onOpenInquiry: (context: string) => void;
}

export function LaunchContentHub({ onOpenInquiry }: LaunchContentHubProps) {
  return (
    <section
      id="launch-guide"
      aria-labelledby="launch-guide-heading"
      className="py-24 lg:py-28 bg-[#F7F5F0] text-[#0E1619] border-t border-[#E2DDD3]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-20">
        {/* Header + Priority Launch Badge */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A059]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#5D6B68] font-semibold">
                New Project Launch · Wakad, Pune West
              </span>
            </div>
            <h2
              id="launch-guide-heading"
              className="font-serif text-3xl sm:text-5xl leading-[1.1]"
            >
              Krisala Riverside Launch Dossier, Pricing Matrix &amp; Buyer Guide.
            </h2>
            <p className="text-base text-[#3D494C] font-light leading-relaxed">
              Comprehensive configuration comparison, priority allotment milestones, and
              Wakad riverfront investment insights for 3 &amp; 4 BHK homebuyers.
            </p>
          </div>

          <button
            onClick={() => onOpenInquiry('Priority Launch EOI & Pre-Launch Price Sheet')}
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0E1619] hover:bg-[#152125] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-all cursor-pointer shrink-0 self-start lg:self-auto"
          >
            <Sparkles className="w-4 h-4 text-[#DEC185]" />
            Lock Priority Launch Pricing
            <ArrowUpRight className="w-4 h-4 text-[#DEC185] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Semantic HTML Configuration & Price Comparison Table (Snippet-Optimized) */}
        <div className="rounded-3xl bg-white border border-[#E2DDD3] shadow-xs overflow-hidden">
          <div className="px-6 sm:px-8 py-6 border-b border-[#E2DDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold">
                2026 New Launch Inventory Matrix
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#0E1619] mt-0.5">
                3 BHK, 3.5 BHK &amp; 4 BHK Sky Villa Specifications
              </h3>
            </div>
            <span className="text-xs text-[#5D6B68]">Mula Riverfront · Wakad, Pune 411057</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F5F0] text-[11px] uppercase tracking-[0.16em] text-[#5D6B68] border-b border-[#E2DDD3]">
                  <th className="py-4 px-6 font-semibold">Configuration</th>
                  <th className="py-4 px-5 font-semibold">Carpet Area</th>
                  <th className="py-4 px-5 font-semibold">River Deck</th>
                  <th className="py-4 px-5 font-semibold">Total Usable</th>
                  <th className="py-4 px-5 font-semibold">Ceiling</th>
                  <th className="py-4 px-5 font-semibold">Floor Density</th>
                  <th className="py-4 px-6 font-semibold">Launch Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD3]/70 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.config} className="hover:bg-[#F7F5F0]/60 transition-colors">
                    <td className="py-4 px-6 font-serif text-lg font-medium text-[#0E1619]">
                      {row.config}
                    </td>
                    <td className="py-4 px-5 text-[#3D494C]">{row.carpet}</td>
                    <td className="py-4 px-5 text-[#3D494C]">{row.deck}</td>
                    <td className="py-4 px-5 font-semibold text-[#0E1619]">{row.total}</td>
                    <td className="py-4 px-5 text-[#3D494C]">{row.ceiling}</td>
                    <td className="py-4 px-5 text-[#3D494C]">{row.density}</td>
                    <td className="py-4 px-6 font-semibold text-[#0E1619]">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4-Phase Launch Allotment Timeline */}
        <div>
          <div className="mb-8">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#C5A059] font-semibold">
              Launch Journey
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl text-[#0E1619] mt-1">
              From Priority EOI to Riverfront Handover
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LAUNCH_MILESTONES.map((step) => (
              <div
                key={step.phase}
                className="p-6 rounded-2xl bg-white border border-[#E2DDD3] flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] mb-3">
                    <span className="font-mono font-semibold text-[#C5A059]">{step.phase}</span>
                    <span className="text-[#5D6B68]">{step.window}</span>
                  </div>
                  <h4 className="font-serif text-xl text-[#0E1619] mb-2">{step.title}</h4>
                  <p className="text-xs sm:text-sm text-[#5D6B68] font-light leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Editorial Topic Cluster Guides (<article> cards) */}
        <div className="grid md:grid-cols-2 gap-6">
          {LAUNCH_CONTENT_ARTICLES.map((article) => (
            <article
              key={article.slug}
              id={article.slug}
              className="p-7 sm:p-8 rounded-3xl bg-white border border-[#E2DDD3] flex flex-col justify-between gap-6 hover:border-[#C5A059] transition-colors"
            >
              <div className="space-y-3">
                <span className="inline-block text-[10px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold">
                  {article.intentTag}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#0E1619] leading-snug">
                  {article.headline}
                </h3>
                <p className="text-sm text-[#3D494C] font-light leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-[#E2DDD3]/70">
                {article.keyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-[#3D494C]">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Pune Micro-Market Comparison Table (Central Wakad vs Baner vs Pune East Townships) */}
        <div className="rounded-3xl bg-white border border-[#E2DDD3] shadow-xs overflow-hidden">
          <div className="px-6 sm:px-8 py-6 border-b border-[#E2DDD3]">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold">
              Pune Homebuyer Comparison
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#0E1619] mt-0.5">
              Central Wakad (Krisala Riverside) vs. Baner &amp; Pune East Townships
            </h3>
            <p className="text-xs sm:text-sm text-[#5D6B68] font-light mt-1">
              Objective comparison for buyers evaluating West Pune riverfront residences against
              Baner–Balewadi pockets and Pune East mega-townships like Pride World City.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F5F0] text-[11px] uppercase tracking-[0.16em] text-[#5D6B68] border-b border-[#E2DDD3]">
                  <th className="py-4 px-6 font-semibold">Parameter</th>
                  <th className="py-4 px-5 font-semibold text-[#0E1619]">
                    Krisala Riverside (Central Wakad)
                  </th>
                  <th className="py-4 px-5 font-semibold">Baner–Balewadi</th>
                  <th className="py-4 px-6 font-semibold">Pune East (e.g. Pride World City)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD3]/70 text-xs sm:text-sm">
                {PUNE_CORRIDOR_COMPARISON.map((row) => (
                  <tr key={row.dimension} className="hover:bg-[#F7F5F0]/60 transition-colors">
                    <td className="py-4 px-6 font-medium text-[#0E1619]">{row.dimension}</td>
                    <td className="py-4 px-5 font-medium text-[#0E1619]">{row.krisala}</td>
                    <td className="py-4 px-5 text-[#3D494C]">{row.baner}</td>
                    <td className="py-4 px-6 text-[#3D494C]">{row.eastTownship}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
