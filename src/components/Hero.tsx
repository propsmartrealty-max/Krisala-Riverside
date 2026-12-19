import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { HERO_STATS } from '../data/projectData';

interface HeroProps {
  onOpenInquiry: (context: string) => void;
  eyebrow?: string;
  headline?: string;
  accent?: string;
  summary?: string;
}

export function Hero({ onOpenInquiry, eyebrow, headline, accent, summary }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-[#0E1619] text-white">
      {/* Background Twilight Render */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-twilight.webp"
          srcSet="/images/hero-twilight-mobile.webp 800w, /images/hero-twilight.webp 1440w"
          sizes="100vw"
          alt="Krisala Riverside Wakad Twin Luxury Towers at Twilight"
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1619] via-[#0E1619]/55 to-[#0E1619]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1619]/85 via-[#0E1619]/45 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-10 pt-32 pb-12 lg:pb-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 mb-6">
            <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-white/90 font-medium">
              Mula Riverfront · Wakad, Pune
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.03] tracking-[-0.01em] text-white mb-6">
            <span className="block text-xl sm:text-2xl tracking-[0.14em] uppercase text-[#DEC185] font-sans font-medium mb-2">
              {eyebrow ?? 'Krisala Riverside, Wakad Central'}
            </span>
            {headline ?? 'Where the River Meets'}{' '}
            <span className="italic text-shimmer-gold">{accent ?? 'Architectural Stillness.'}</span>
          </h1>

          <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed max-w-xl mb-9">
            {summary ?? (
              <>
                Introducing <strong className="font-medium text-white">Krisala Riverside</strong> —
                bespoke 3 &amp; 4 BHK sky and riverfront residences crafted with cantilevered decks,
                private elevator foyers, and 270° waterfront serenity in the heart of Wakad.
              </>
            )}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#residences"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C5A059] hover:bg-[#DEC185] text-[#0E1619] text-xs font-semibold uppercase tracking-[0.18em] transition-all"
            >
              Explore 3 &amp; 4 BHKs
              <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              onClick={() => onOpenInquiry('E-Brochure & Price Sheet Download')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white text-xs font-medium uppercase tracking-[0.18em] transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#DEC185]" />
              Download E-Brochure
            </button>
          </div>
        </div>

        {/* Bottom Architectural Metrics Bar */}
        <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-serif text-2xl sm:text-3xl text-[#DEC185] font-medium">
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-[0.16em] text-white/85">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
