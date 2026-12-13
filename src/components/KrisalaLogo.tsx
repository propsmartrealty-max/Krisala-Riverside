interface KrisalaLogoProps {
  compact?: boolean;
}

export function KrisalaLogo({ compact = false }: KrisalaLogoProps) {
  return (
    <div className="inline-flex items-center gap-3.5 shrink-0 group select-none">
      <svg
        viewBox="0 0 64 64"
        width={compact ? 38 : 46}
        height={compact ? 38 : 46}
        className="shrink-0 transition-transform duration-700 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="krisalaChampagne" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2CE" />
            <stop offset="35%" stopColor="#DEC185" />
            <stop offset="70%" stopColor="#C5A059" />
            <stop offset="100%" stopColor="#8E6B2A" />
          </linearGradient>
          <linearGradient id="krisalaObsidian" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#162328" />
            <stop offset="100%" stopColor="#091012" />
          </linearGradient>
        </defs>

        {/* Faceted Architectural Octagon Crest */}
        <polygon
          points="16,3 48,3 61,16 61,48 48,61 16,61 3,48 3,16"
          fill="url(#krisalaObsidian)"
          stroke="url(#krisalaChampagne)"
          strokeWidth="1.4"
        />
        <polygon
          points="18,6.5 46,6.5 57.5,18 57.5,46 46,57.5 18,57.5 6.5,46 6.5,18"
          fill="none"
          stroke="url(#krisalaChampagne)"
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />

        {/* Twin Architectural Spires + Serif K Monogram */}
        <path
          d="M21 15V44M27 18V41M27 30L42 15M31.5 25.5L43 43"
          stroke="url(#krisalaChampagne)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Crown Apex Diamond */}
        <polygon points="32,10.5 34.2,12.7 32,14.9 29.8,12.7" fill="#FFF2CE" opacity="0.9" />

        {/* Dual Mula River Horizon Waves */}
        <path
          d="M14 47.5C21 44.5 27 50.5 34 47.5C40 44.9 45 45.8 50 47.8"
          stroke="url(#krisalaChampagne)"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M18 51.5C24 49.4 30 53.6 36 51.5C40.5 49.9 44 50.4 47 51.6"
          stroke="#DEC185"
          strokeWidth="0.9"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-2 whitespace-nowrap">
          <span className="font-serif text-base sm:text-lg tracking-[0.26em] uppercase text-white font-semibold">
            Krisala
          </span>
          <span className="font-serif italic text-base sm:text-lg tracking-[0.12em] text-[#DEC185] font-normal">
            Riverside
          </span>
        </div>
        {!compact ? (
          <div className="flex items-center gap-2 mt-1.5">
            <span className="h-px w-4 bg-[#C5A059]/70" />
            <span className="text-[9px] tracking-[0.34em] uppercase text-[#C5A059] font-medium whitespace-nowrap">
              Wakad Central · Pune
            </span>
          </div>
        ) : (
          <span className="text-[8.5px] tracking-[0.32em] uppercase text-[#C5A059]/90 font-medium mt-1 whitespace-nowrap">
            Wakad Central
          </span>
        )}
      </div>
    </div>
  );
}
