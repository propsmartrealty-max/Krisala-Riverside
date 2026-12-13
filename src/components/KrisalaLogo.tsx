interface KrisalaLogoProps {
  compact?: boolean;
}

export function KrisalaLogo({ compact = false }: KrisalaLogoProps) {
  return (
    <div className="inline-flex items-center gap-3 shrink-0 group">
      <svg
        viewBox="0 0 48 48"
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        className="shrink-0 transition-transform duration-500 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="krisalaGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DEC185" />
            <stop offset="50%" stopColor="#C5A059" />
            <stop offset="100%" stopColor="#9E7B3B" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill="#0E1619"
          stroke="url(#krisalaGold)"
          strokeWidth="1.5"
        />
        {/* Architectural Tower Pillar + K Monogram */}
        <path
          d="M15 12V36M15 24L27 12M19 20L28 32"
          stroke="url(#krisalaGold)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Flowing Mula River Wave */}
        <path
          d="M11 35.5C16.5 32.5 22.5 38.5 28 35.5C31.5 33.6 34.5 34.2 37 35.5"
          stroke="#DEC185"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-serif text-lg sm:text-xl tracking-[0.16em] uppercase text-white font-semibold whitespace-nowrap">
          Krisala <span className="text-[#DEC185] font-normal">Riverside</span>
        </span>
        {!compact && (
          <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-medium mt-1 whitespace-nowrap">
            Wakad Central · Pune
          </span>
        )}
      </div>
    </div>
  );
}
