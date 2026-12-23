import { useState } from 'react';
import { Building2, TrendingUp, Award, ArrowUpRight, MapPin } from 'lucide-react';
import {
  ECOSYSTEM_PILLARS,
  KRISALA_WAKAD_PORTFOLIO,
  WEST_PUNE_14_LOCATIONS,
  WEST_PUNE_3_4_BHK_MATRIX,
  type EcosystemPillar,
  type KrisalaPortfolioProject,
} from '../data/seoEcosystem';
import { useSeoHead } from '../seo/useSeoHead';

interface SeoEcosystemSectionProps {
  onOpenInquiry: (context: string) => void;
}

const ICONS: Record<EcosystemPillar['id'], typeof Building2> = {
  'wakad-micro': Building2,
  'pune-west': TrendingUp,
  'krisala-legacy': Award,
};

const PORTFOLIO_FILTERS: Array<'All' | KrisalaPortfolioProject['microMarket']> = [
  'All',
  'Wakad',
  'Tathawade',
  'Punawale',
  'Ravet & Kiwale',
  'Hinjewadi & Balewadi',
];

export function SeoEcosystemSection({ onOpenInquiry }: SeoEcosystemSectionProps) {
  const [activeId, setActiveId] = useState<EcosystemPillar['id']>('wakad-micro');
  const [marketFilter, setMarketFilter] = useState<'All' | KrisalaPortfolioProject['microMarket']>('All');
  const current = ECOSYSTEM_PILLARS.find((p) => p.id === activeId) ?? ECOSYSTEM_PILLARS[0];

  const filteredPortfolio =
    marketFilter === 'All'
      ? KRISALA_WAKAD_PORTFOLIO
      : KRISALA_WAKAD_PORTFOLIO.filter((item) => item.microMarket === marketFilter);

  useSeoHead({
    title: current.seoTitle,
    description: current.seoDescription,
  });

  return (
    <section
      id="pune-ecosystem"
      aria-labelledby="pune-ecosystem-heading"
      className="py-24 lg:py-28 bg-white text-[#0E1619] border-t border-[#E2DDD3]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A059]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#5D6B68] font-semibold">
                Pune Real Estate Intelligence
              </span>
            </div>
            <h2
              id="pune-ecosystem-heading"
              className="font-serif text-3xl sm:text-5xl leading-[1.1]"
            >
              The Wakad, Pune West &amp; Krisala Developers Ecosystem.
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-full bg-[#F7F5F0] border border-[#E2DDD3]">
            {ECOSYSTEM_PILLARS.map((pillar) => {
              const Icon = ICONS[pillar.id];
              const isSelected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setActiveId(pillar.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E1619] text-white shadow-sm'
                      : 'text-[#5D6B68] hover:text-[#0E1619]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>
                    {pillar.id === 'wakad-micro'
                      ? 'Wakad Riverfront'
                      : pillar.id === 'pune-west'
                        ? 'Pune West Corridor'
                        : 'Krisala Developers'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Ecosystem Article */}
        <article className="grid lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-10 rounded-3xl bg-[#F7F5F0] border border-[#E2DDD3]">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#855F18] font-semibold">
                {current.eyebrow}
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl text-[#0E1619] mt-1.5">
                {current.title}
              </h3>
              <p className="text-sm sm:text-base text-[#3D494C] font-light leading-relaxed mt-4">
                {current.summary}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 pt-2">
              {current.highlights.map((item) => (
                <div
                  key={item.heading}
                  className="p-5 rounded-2xl bg-white border border-[#E2DDD3]"
                >
                  <h4 className="font-serif text-xl text-[#0E1619] mb-2">{item.heading}</h4>
                  <p className="text-xs sm:text-sm text-[#5D6B68] leading-relaxed font-light">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 gap-3">
              {current.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center justify-between px-5 py-4 rounded-2xl bg-[#0E1619] text-white"
                >
                  <span className="text-xs uppercase tracking-[0.14em] text-white/70">
                    {metric.label}
                  </span>
                  <span className="font-serif text-2xl text-[#DEC185]">{metric.value}</span>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E2DDD3] space-y-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#5D6B68] font-semibold">
                Key Search &amp; Investment Corridors
              </div>
              <div className="flex flex-wrap gap-2">
                {current.corridors.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full bg-[#F7F5F0] border border-[#E2DDD3] text-xs text-[#0E1619]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => onOpenInquiry(`Market Dossier — ${current.title}`)}
                className="mt-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E1619] hover:text-[#C5A059] transition-colors cursor-pointer"
              >
                Request Pune West Investment Dossier
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" />
              </button>
            </div>
          </div>
        </article>

        {/* Krisala Developers Wakad & Pune West Portfolio Grid */}
        <div className="mt-14 pt-12 border-t border-[#E2DDD3]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#855F18] font-semibold">
                Krisala Developers Footprint
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#0E1619] mt-1">
                Krisala Developers Entire Pune &amp; PCMC Ecosystem
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {PORTFOLIO_FILTERS.map((market) => (
                <button
                  key={market}
                  type="button"
                  onClick={() => setMarketFilter(market)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    marketFilter === market
                      ? 'bg-[#0E1619] text-white border-[#0E1619]'
                      : 'bg-[#F7F5F0] text-[#5D6B68] border-[#E2DDD3] hover:border-[#C5A059]'
                  }`}
                >
                  {market === 'All' ? 'All Corridors' : market}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPortfolio.map((proj) => {
              const isFlagship = proj.status === 'Flagship Riverfront';
              return (
                <div
                  key={proj.name}
                  className={`p-6 rounded-2xl border flex flex-col justify-between gap-4 transition-colors ${
                    isFlagship
                      ? 'bg-[#0E1619] text-white border-[#C5A059]'
                      : 'bg-[#F7F5F0] text-[#0E1619] border-[#E2DDD3] hover:border-[#C5A059]'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] font-semibold ${
                          isFlagship ? 'text-[#DEC185]' : 'text-[#855F18]'
                        }`}
                      >
                        <MapPin className="w-3 h-3" />
                        {proj.microMarket}, Pune
                      </span>
                      <span
                        className={`text-[10px] px-2.5 py-0.5 rounded-full border ${
                          isFlagship
                            ? 'border-[#C5A059]/60 text-[#DEC185]'
                            : 'border-[#E2DDD3] bg-white text-[#5D6B68]'
                        }`}
                      >
                        {proj.status}
                      </span>
                    </div>
                    <h4 className="font-serif text-2xl">{proj.name}</h4>
                    <p
                      className={`text-xs font-medium ${
                        isFlagship ? 'text-white/85' : 'text-[#0E1619]/80'
                      }`}
                    >
                      {proj.configurations}
                    </p>
                    <p
                      className={`text-xs leading-relaxed font-light ${
                        isFlagship ? 'text-white/70' : 'text-[#5D6B68]'
                      }`}
                    >
                      {proj.highlight}
                    </p>
                  </div>

                  {isFlagship && (
                    <a
                      href="#residences"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#DEC185] hover:text-white font-semibold pt-2 border-t border-white/10"
                    >
                      Explore 3 &amp; 4 BHK Floor Plans
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* West Pune & Pune Luxury 3 & 4 BHK Keyword Directory */}
        <div className="mt-14 pt-12 border-t border-[#E2DDD3]">
          <div className="mb-8 max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#7A591C] font-semibold">
              Pune &amp; West Pune Real Estate Directory
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#0E1619] mt-1">
              Luxury 3 BHK &amp; 4 BHK Homes Across West Pune
            </h3>
            <p className="text-xs sm:text-sm text-[#5D6B68] font-light mt-1.5">
              Explore Krisala Riverside’s 3 &amp; 4 BHK riverfront inventory tailored for Pune West
              homebuyers across Wakad, Baner, Balewadi, Hinjewadi, Aundh, Tathawade, and Punawale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEST_PUNE_3_4_BHK_MATRIX.map((group) => (
              <div
                key={group.category}
                className="p-6 rounded-2xl bg-[#F7F5F0] border border-[#E2DDD3] space-y-4"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#855F18] font-semibold">
                    {group.category}
                  </span>
                  <h4 className="font-serif text-xl text-[#0E1619] mt-1 leading-snug">
                    {group.headline}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.terms.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => onOpenInquiry(term)}
                      className="text-left px-3.5 py-2 min-h-[32px] rounded-full bg-white border border-[#E2DDD3] hover:border-[#C5A059] text-[11px] text-[#3D494C] hover:text-[#0E1619] transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 14-Location West Pune 3 & 4 BHK Matrix */}
          <div className="mt-10 rounded-3xl bg-[#F7F5F0] border border-[#E2DDD3] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E2DDD3]">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#855F18] font-semibold">
                14 West Pune Residential Hubs
              </span>
              <h4 className="font-serif text-xl sm:text-2xl text-[#0E1619] mt-0.5">
                3 BHK &amp; 4 BHK Luxury Coverage Across West Pune
              </h4>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 p-5">
              {WEST_PUNE_14_LOCATIONS.map((loc) => (
                <button
                  key={loc.location}
                  type="button"
                  onClick={() => onOpenInquiry(`${loc.kw3Bhk} / ${loc.kw4Bhk}`)}
                  className="text-left p-4 rounded-2xl bg-white border border-[#E2DDD3] hover:border-[#C5A059] transition-colors cursor-pointer"
                >
                  <div className="font-serif text-lg text-[#0E1619] font-medium">{loc.location}</div>
                  <div className="text-[11px] text-[#5D6B68] mt-1">{loc.kw3Bhk}</div>
                  <div className="text-[11px] text-[#855F18] font-medium">{loc.kw4Bhk}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Core Google Topic-Cluster Pillar Guides (In-Body Link Equity) */}
          <div className="mt-10 rounded-3xl bg-[#0E1619] text-white border border-white/10 p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#DEC185] font-semibold">
                  Dedicated Central Wakad &amp; Krisala Ecosystem Guides
                </span>
                <h4 className="font-serif text-2xl sm:text-3xl text-white mt-0.5">
                  Deep-Dive Resource Hubs for Buyers &amp; Investors
                </h4>
              </div>
              <span className="text-xs text-white/70">35 Indexed HTML5 Pillar &amp; Spoke Pages</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  eyebrow: 'Flagship Overview',
                  title: 'Krisala Riverside Central Wakad',
                  desc: '4.5-acre Mula Riverfront masterplan, 78% greens & 40+ amenities.',
                  href: '/krisala-riverside-central-wakad/',
                },
                {
                  eyebrow: '3 & 3.5 BHK Homes',
                  title: '3 BHK & 3.5 BHK in Central Wakad',
                  desc: '1,505–1,840 sq.ft. usable area with private lift foyer from ₹1.85 Cr*.',
                  href: '/krisala-riverside-central-wakad-3-bhk/',
                },
                {
                  eyebrow: 'Ultra-Luxury Sky Villas',
                  title: '4 BHK Sky Villas Central Wakad',
                  desc: '2,620 sq.ft. usable, 2 per floor & 340 sq.ft. sky deck from ₹3.35 Cr*.',
                  href: '/krisala-riverside-central-wakad-4-bhk-sky-villas/',
                },
                {
                  eyebrow: 'Pricing & 2D Plans',
                  title: 'Price Sheet, Carpet Area & Brochure',
                  desc: 'Itemized cost sheet, 2D floor plans & MahaRERA milestone schedule.',
                  href: '/krisala-riverside-central-wakad-price-floor-plan/',
                },
                {
                  eyebrow: '2026 Wakad Benchmark',
                  title: 'Krisala Riverside vs. Top Wakad Projects',
                  desc: 'Compare vs Austin Aurus, Broadway, Luxton, Embercrest & Kasturi.',
                  href: '/krisala-riverside-central-wakad-vs-wakad-projects/',
                },
                {
                  eyebrow: 'Complete Brand Portfolio',
                  title: 'Krisala Developers Pune Ecosystem',
                  desc: '41 Presidency, Commune, Luxovert, Aventis, Zillenia & Evoke directory.',
                  href: '/krisala-developers-pune-wakad-ecosystem/',
                },
              ].map((hub) => (
                <a
                  key={hub.href}
                  href={hub.href}
                  className="p-5 rounded-2xl bg-[#152125] border border-white/10 hover:border-[#C5A059] transition-colors flex flex-col justify-between gap-2"
                >
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#DEC185] font-semibold">
                    {hub.eyebrow}
                  </span>
                  <div className="font-serif text-lg text-white font-medium">{hub.title}</div>
                  <p className="text-xs text-white/75 font-light leading-relaxed">{hub.desc}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#DEC185] pt-1">
                    Open Guide <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
