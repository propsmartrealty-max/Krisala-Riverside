import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import {
  COMPARISON_ROWS,
  LAUNCH_CONTENT_ARTICLES,
  LAUNCH_MILESTONES,
  WAKAD_PROJECT_COMPARISONS,
  WEST_PUNE_7_MARKET_COMPARISON,
  WEST_PUNE_UPGRADE_PLAYBOOKS,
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
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#855F18] font-semibold">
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
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#855F18] font-semibold">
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
                    <span className="font-mono font-semibold text-[#855F18]">{step.phase}</span>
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

        {/* Editorial Topic Cluster Guides & Blogs (<article> cards) */}
        <div id="wakad-blogs" className="space-y-8">
          <div>
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#855F18] font-semibold">
              Wakad Central &amp; West Pune Journal
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl text-[#0E1619] mt-1">
              3 &amp; 4 BHK Luxury Homebuyer Guides &amp; Market Blogs
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {LAUNCH_CONTENT_ARTICLES.map((article) => (
              <article
                key={article.slug}
                id={article.slug}
                className="p-7 sm:p-8 rounded-3xl bg-white border border-[#E2DDD3] flex flex-col justify-between gap-6 hover:border-[#C5A059] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em]">
                    <span className="text-[#855F18] font-semibold">{article.intentTag}</span>
                    <span className="text-[#5D6B68] font-mono">
                      {article.publishedDate} · {article.readTime}
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl text-[#0E1619] leading-snug">
                    {article.headline}
                  </h4>
                  <p className="text-sm text-[#3D494C] font-light leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#E2DDD3]/70">
                  <ul className="space-y-2">
                    {article.keyPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-[#3D494C]">
                        <CheckCircle2 className="w-4 h-4 text-[#855F18] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(`Blog Dossier — ${article.headline}`)}
                      className="inline-flex items-center gap-1.5 min-h-[28px] py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E1619] hover:text-[#855F18] transition-colors cursor-pointer"
                    >
                      Request Full Market Dossier
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#855F18]" />
                    </button>
                    <a
                      href="/krisala-riverside-central-wakad-blogs-articles/"
                      className="text-[11px] uppercase tracking-[0.16em] text-[#7A591C] hover:text-[#0E1619] font-semibold"
                    >
                      Read Blog Hub →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 7-Micro-Market West Pune Luxury 3 & 4 BHK Comparison Table */}
        <div className="rounded-3xl bg-white border border-[#E2DDD3] shadow-xs overflow-hidden">
          <div className="px-6 sm:px-8 py-6 border-b border-[#E2DDD3]">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#855F18] font-semibold">
              West Pune 7-Market Benchmark
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#0E1619] mt-0.5">
              Large-Format 3 &amp; 4 BHKs: Wakad Central vs. Baner, Balewadi, Aundh, Hinjewadi, Pimple Nilakh &amp; Pimple Saudagar
            </h3>
            <p className="text-xs sm:text-sm text-[#5D6B68] font-light mt-1">
              Side-by-side comparison of usable apartment scale, density, riverfront access, and
              commute efficiency across every premier West Pune residential market.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F5F0] text-[11px] uppercase tracking-[0.16em] text-[#5D6B68] border-b border-[#E2DDD3]">
                  <th className="py-4 px-6 font-semibold">West Pune Market</th>
                  <th className="py-4 px-5 font-semibold">Typical 3 &amp; 4 BHK Scale</th>
                  <th className="py-4 px-5 font-semibold">Density &amp; Views</th>
                  <th className="py-4 px-5 font-semibold">Transit &amp; IT Access</th>
                  <th className="py-4 px-6 font-semibold">Krisala Riverside Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD3]/70 text-xs sm:text-sm">
                {WEST_PUNE_7_MARKET_COMPARISON.map((row, idx) => {
                  const isHome = idx === 0;
                  return (
                    <tr
                      key={row.market}
                      className={
                        isHome
                          ? 'bg-[#0E1619] text-white'
                          : 'hover:bg-[#F7F5F0]/60 transition-colors'
                      }
                    >
                      <td
                        className={`py-4 px-6 font-serif text-base sm:text-lg font-medium ${
                          isHome ? 'text-[#DEC185]' : 'text-[#0E1619]'
                        }`}
                      >
                        {row.market}
                      </td>
                      <td className={`py-4 px-5 ${isHome ? 'text-white font-medium' : 'text-[#3D494C]'}`}>
                        {row.typicalSize}
                      </td>
                      <td className={`py-4 px-5 ${isHome ? 'text-white/90' : 'text-[#3D494C]'}`}>
                        {row.densityAndView}
                      </td>
                      <td className={`py-4 px-5 ${isHome ? 'text-white/90' : 'text-[#3D494C]'}`}>
                        {row.commuteAndTransit}
                      </td>
                      <td
                        className={`py-4 px-6 font-medium ${
                          isHome ? 'text-[#DEC185]' : 'text-[#0E1619]'
                        }`}
                      >
                        {row.krisalaEdge}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Wakad & West Pune Project Comparison Table */}
        <div className="rounded-3xl bg-white border border-[#E2DDD3] shadow-xs overflow-hidden">
          <div className="px-6 sm:px-8 py-6 border-b border-[#E2DDD3]">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#855F18] font-semibold">
              Wakad &amp; West Pune Project Comparison
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#0E1619] mt-0.5">
              How Krisala Riverside Compares with Top Wakad &amp; Balewadi Projects
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F5F0] text-[11px] uppercase tracking-[0.16em] text-[#5D6B68] border-b border-[#E2DDD3]">
                  <th className="py-4 px-6 font-semibold">Project</th>
                  <th className="py-4 px-5 font-semibold">Micro-Market</th>
                  <th className="py-4 px-5 font-semibold">Configurations</th>
                  <th className="py-4 px-6 font-semibold">Key Positioning</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD3]/70 text-xs sm:text-sm">
                {WAKAD_PROJECT_COMPARISONS.map((row, idx) => (
                  <tr
                    key={row.project}
                    className={idx === 0 ? 'bg-[#0E1619] text-white' : 'hover:bg-[#F7F5F0]/60'}
                  >
                    <td className={`py-4 px-6 font-serif text-base font-medium ${idx === 0 ? 'text-[#DEC185]' : 'text-[#0E1619]'}`}>
                      {row.project}
                    </td>
                    <td className={`py-4 px-5 ${idx === 0 ? 'text-white/90' : 'text-[#3D494C]'}`}>{row.microMarket}</td>
                    <td className={`py-4 px-5 ${idx === 0 ? 'text-white font-medium' : 'text-[#3D494C]'}`}>{row.configurations}</td>
                    <td className={`py-4 px-6 ${idx === 0 ? 'text-[#DEC185]' : 'text-[#3D494C]'}`}>{row.positioning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* West Pune Buyer Upgrade Playbooks */}
        <div className="grid md:grid-cols-3 gap-6">
          {WEST_PUNE_UPGRADE_PLAYBOOKS.map((play) => (
            <div
              key={play.fromMarkets}
              className="p-7 rounded-3xl bg-[#0E1619] text-white border border-white/10 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#DEC185] font-semibold block">
                  {play.fromMarkets}
                </span>
                <h4 className="font-serif text-2xl text-white leading-snug">{play.headline}</h4>
                <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed">
                  {play.whyUpgrade}
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 text-xs font-medium text-[#DEC185]">
                Key Advantage: {play.keyWin}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
