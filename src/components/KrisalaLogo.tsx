interface KrisalaLogoProps {
  compact?: boolean;
}

export function KrisalaLogo({ compact = false }: KrisalaLogoProps) {
  return (
    <div className="inline-flex items-center gap-3 shrink-0 group select-none">
      <img
        src="/images/krisala-logo-light.png"
        alt="Krisala Developers Official Logo"
        width={140}
        height={100}
        decoding="async"
        className={`${
          compact ? 'h-8 sm:h-9' : 'h-10 sm:h-11'
        } w-auto object-contain transition-transform duration-500 group-hover:scale-105`}
      />

      <div className="h-6 w-px bg-[#C5A059]/45 shrink-0" aria-hidden="true" />

      <div className="flex flex-col leading-none">
        <span className="font-serif italic text-base sm:text-lg tracking-[0.14em] text-[#DEC185] font-normal whitespace-nowrap">
          Riverside
        </span>
        <span className="text-[8.5px] tracking-[0.28em] uppercase text-white/75 font-medium mt-1 whitespace-nowrap">
          {compact ? 'Wakad Central' : 'Wakad Central · Pune'}
        </span>
      </div>
    </div>
  );
}
