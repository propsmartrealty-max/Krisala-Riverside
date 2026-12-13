import { useState } from 'react';
import { ArrowUpRight, Check, Maximize2, Compass, Sparkles, Image as ImageIcon, Layers } from 'lucide-react';
import { RESIDENCE_PLANS } from '../data/projectData';
import { FloorPlanBlueprint } from './FloorPlanBlueprint';

interface ResidencesSectionProps {
  onOpenInquiry: (context: string) => void;
}

export function ResidencesSection({ onOpenInquiry }: ResidencesSectionProps) {
  const [activeId, setActiveId] = useState(RESIDENCE_PLANS[0].id);
  const [viewMode, setViewMode] = useState<'photo' | 'blueprint'>('photo');
  const activePlan = RESIDENCE_PLANS.find((p) => p.id === activeId) ?? RESIDENCE_PLANS[0];

  return (
    <section id="residences" className="py-24 lg:py-32 bg-white text-[#0E1619] border-y border-[#E2DDD3]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header & Interactive Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A059]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#5D6B68] font-semibold">
                The Residences
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1]">
              Expansive 3 &amp; 4 BHK Riverfront Homes.
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-full bg-[#F7F5F0] border border-[#E2DDD3]">
            {RESIDENCE_PLANS.map((plan) => {
              const isSelected = plan.id === activeId;
              return (
                <button
                  key={plan.id}
                  onClick={() => setActiveId(plan.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E1619] text-white shadow-sm'
                      : 'text-[#5D6B68] hover:text-[#0E1619]'
                  }`}
                >
                  {plan.name.replace('The ', '')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Residence Showcase */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Visual & Quick Specs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative rounded-2xl overflow-hidden aspect-[16/11] bg-[#0E1619] shadow-xl">
              {viewMode === 'photo' ? (
                <>
                  <img
                    src={activePlan.image}
                    srcSet={`${activePlan.image.replace('.webp', '-mobile.webp')} 640w, ${activePlan.image} 1118w`}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    alt={`${activePlan.name} at Krisala Riverside Wakad, Pune`}
                    width={1600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#0E1619]/85 backdrop-blur-md border border-white/15 text-[11px] uppercase tracking-[0.18em] text-[#DEC185] font-medium">
                    {activePlan.tag}
                  </div>
                  <div className="absolute bottom-4 right-4 px-4 py-2 rounded-xl bg-white/95 backdrop-blur-md text-[#0E1619] shadow-md">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#5D6B68]">
                      Indicative Pricing
                    </div>
                    <div className="font-serif text-xl font-semibold text-[#0E1619]">
                      {activePlan.priceGuide}
                    </div>
                  </div>
                </>
              ) : (
                <FloorPlanBlueprint plan={activePlan} />
              )}
            </div>

            {/* View Switcher: Interior Photo vs 2D Blueprint */}
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex p-1 rounded-full bg-[#F7F5F0] border border-[#E2DDD3]">
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    viewMode === 'photo'
                      ? 'bg-[#0E1619] text-white'
                      : 'text-[#5D6B68] hover:text-[#0E1619]'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  Interior View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('blueprint')}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    viewMode === 'blueprint'
                      ? 'bg-[#0E1619] text-white'
                      : 'text-[#5D6B68] hover:text-[#0E1619]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 text-[#C5A059]" />
                  2D Floor Plan
                </button>
              </div>
              <span className="text-[11px] text-[#5D6B68]">
                {activePlan.facing}
              </span>
            </div>

            {/* Area Breakdown Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#E2DDD3]">
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#5D6B68] mb-1">
                  Carpet Area
                </div>
                <div className="font-serif text-xl sm:text-2xl text-[#0E1619]">
                  {activePlan.carpetArea}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#E2DDD3]">
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#5D6B68] mb-1">
                  Sky Deck
                </div>
                <div className="font-serif text-xl sm:text-2xl text-[#0E1619]">
                  {activePlan.deckArea}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#0E1619] text-white">
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#DEC185] mb-1">
                  Total Usable
                </div>
                <div className="font-serif text-xl sm:text-2xl text-white">
                  {activePlan.totalArea}
                </div>
              </div>
            </div>
          </div>

          {/* Right Specifications & Room Matrix */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#0E1619]">
                {activePlan.name}
              </h3>
              <p className="text-sm sm:text-base text-[#5D6B68] mt-2 font-light">
                {activePlan.subtitle}
              </p>

              <div className="flex flex-wrap gap-6 mt-5 pt-5 border-t border-[#E2DDD3] text-xs text-[#3D494C]">
                <div className="flex items-center gap-2">
                  <Maximize2 className="w-4 h-4 text-[#C5A059]" />
                  <span>{activePlan.ceilingHeight}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#C5A059]" />
                  <span>{activePlan.facing}</span>
                </div>
              </div>
            </div>

            {/* Room Dimensions Grid */}
            <div>
              <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#5D6B68] font-semibold mb-3">
                Spatial Dimensions
              </h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {activePlan.rooms.map((room) => (
                  <div
                    key={room.label}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#F7F5F0] border border-[#E2DDD3]/80"
                  >
                    <span className="text-xs font-medium text-[#0E1619]">{room.label}</span>
                    <span className="text-xs font-mono text-[#5D6B68]">{room.dimensions}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Signature Features */}
            <div>
              <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#5D6B68] font-semibold mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                Bespoke Inclusions
              </h4>
              <ul className="space-y-2.5">
                {activePlan.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#3D494C]">
                    <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => onOpenInquiry(`Floor Plan & Cost Sheet — ${activePlan.name}`)}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0E1619] hover:bg-[#152125] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-all cursor-pointer"
              >
                Request Floor Plan &amp; Cost Sheet
                <ArrowUpRight className="w-4 h-4 text-[#DEC185] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
