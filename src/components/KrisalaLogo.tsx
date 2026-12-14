interface KrisalaLogoProps {
  compact?: boolean;
}

export function KrisalaLogo({ compact = false }: KrisalaLogoProps) {
  return (
    <div className="inline-flex items-center gap-3 shrink-0 group select-none">
      <img
        src="/images/krisala-logo-light.png"
        alt="Krisala Developers Official Logo"
        width={268}
        height={58}
        decoding="async"
        className={`${
          compact ? 'h-5 sm:h-6' : 'h-7 sm:h-8'
        } w-auto object-contain transition-transform duration-500 group-hover:scale-105`}
      />

      <div className="h-6 w-px bg-[#C5A059]/45 shrink-0" aria-hidden="true" />

      <div className="flex flex-col leading-none">
        <span className="font-serif italic text-base sm:text-lg tracking-[0.14em] text-[#F3D999] font-normal whitespace-nowrap">
          Riverside
        </span>
        <span className="text-[8.5px] tracking-[0.28em] uppercase text-white/90 font-medium mt-1 whitespace-nowrap">
          {compact ? 'Wakad Central' : 'Wakad Central · Pune'}
        </span>
      </div>
    </div>
  );
}
