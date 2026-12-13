import { ARCHITECTURAL_PILLARS } from '../data/projectData';

export function ArchitecturalVision() {
  return (
    <section id="vision" className="py-24 lg:py-32 bg-[#F7F5F0] text-[#0E1619]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Editorial Intro Split */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A059]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#5D6B68] font-semibold">
                The Philosophy
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1] text-[#0E1619]">
              A Private Sanctuary Carved Along the Water’s Edge.
            </h2>

            <p className="text-base text-[#3D494C] leading-relaxed font-light">
              Set on a rare 4.5-acre riverfront parcel in Wakad, Krisala Riverside reimagines
              urban luxury by placing nature at the center of daily life. Twin sculpted towers
              rise effortlessly above terraced water courts, ensuring every 3 &amp; 4 BHK home
              breathes in unobstructed river breezes and golden-hour light.
            </p>

            <div className="pt-2 flex items-center gap-8 border-t border-[#E2DDD3]">
              <div>
                <div className="font-serif text-3xl text-[#0E1619]">4.5 Acres</div>
                <div className="text-xs uppercase tracking-[0.14em] text-[#5D6B68]">
                  Riverfront Parcel
                </div>
              </div>
              <div className="h-10 w-px bg-[#E2DDD3]" />
              <div>
                <div className="font-serif text-3xl text-[#0E1619]">2 Towers</div>
                <div className="text-xs uppercase tracking-[0.14em] text-[#5D6B68]">
                  32 Storeys Each
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[16/10] group">
              <img
                src="/images/living-riverview.webp"
                srcSet="/images/living-riverview-mobile.webp 640w, /images/living-riverview.webp 1118w"
                sizes="(max-width: 1024px) 100vw, 58vw"
                alt="Krisala Riverside Wakad 4 BHK Living Room overlooking Mula riverfront deck"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto bg-[#0E1619]/85 backdrop-blur-md text-white px-5 py-3.5 rounded-xl border border-white/10">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#DEC185]">
                  Interior Craftsmanship
                </p>
                <p className="text-sm font-light text-white/90 mt-0.5">
                  Italian travertine floors, fluted oak walls &amp; 11-ft floor-to-ceiling glazing
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Architectural Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ARCHITECTURAL_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="p-7 rounded-2xl bg-white border border-[#E2DDD3] hover:border-[#C5A059] transition-colors shadow-xs"
            >
              <span className="font-serif text-2xl text-[#855F18] block mb-4">
                {pillar.code}
              </span>
              <h3 className="font-serif text-xl font-medium text-[#0E1619] mb-2.5">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#5D6B68] leading-relaxed font-light">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
