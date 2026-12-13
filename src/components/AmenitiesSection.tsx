import { useState } from 'react';
import { AMENITY_CATEGORIES } from '../data/projectData';

export function AmenitiesSection() {
  const [selectedId, setSelectedId] = useState(AMENITY_CATEGORIES[0].id);
  const current = AMENITY_CATEGORIES.find((c) => c.id === selectedId) ?? AMENITY_CATEGORIES[0];

  return (
    <section id="amenities" className="py-24 lg:py-32 bg-[#0E1619] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A059]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#DEC185] font-semibold">
                40+ Curated Experiences
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1] text-white">
              Elevated Living Across Sky, Water &amp; Earth.
            </h2>
          </div>

          <p className="text-sm text-white/65 max-w-md font-light leading-relaxed">
            From a 32nd-level heated infinity pool to 450 meters of private Mula riverfront
            promenade, every amenity is designed for unhurried restoration.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {AMENITY_CATEGORIES.map((category, idx) => {
            const active = category.id === selectedId;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedId(category.id)}
                className={`text-left p-6 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#152125] border-[#C5A059] shadow-lg'
                    : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                }`}
              >
                <span className="text-[11px] font-mono text-[#C5A059] block mb-2">
                  0{idx + 1} / EXPERIENCE
                </span>
                <div className="font-serif text-2xl text-white mb-1">{category.title}</div>
                <div className="text-xs text-white/60 font-light">{category.tagline}</div>
              </button>
            );
          })}
        </div>

        {/* Active Amenity Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 items-center bg-[#152125] rounded-3xl p-5 sm:p-8 border border-white/10">
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden aspect-[16/10]">
              <img
                src={current.image}
                srcSet={`${current.image.replace('.webp', '-mobile.webp')} 640w, ${current.image} 1118w`}
                sizes="(max-width: 1024px) 100vw, 58vw"
                alt={`${current.title} at Krisala Riverside Wakad`}
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1619]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#DEC185]">
                  Signature Zone
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white mt-0.5">
                  {current.title}
                </h3>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5 px-2">
            {current.items.map((item) => (
              <div
                key={item.name}
                className="pb-5 border-b border-white/10 last:border-b-0 last:pb-0"
              >
                <h4 className="font-serif text-xl text-[#DEC185]">{item.name}</h4>
                <p className="text-sm text-white/70 font-light mt-1 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
