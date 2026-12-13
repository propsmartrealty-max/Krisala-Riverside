import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { KrisalaLogo } from './KrisalaLogo';

interface NavbarProps {
  onOpenInquiry: (context: string) => void;
}

const NAV_LINKS = [
  { label: 'Vision', href: '#vision' },
  { label: 'Residences', href: '#residences' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Location', href: '#location' },
  { label: 'Launch', href: '#launch-guide' },
  { label: 'Ecosystem', href: '#pune-ecosystem' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('#vision');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 140;
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (el instanceof HTMLElement) {
          if (scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
            setActiveHash(link.href);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto rounded-full transition-all duration-500 border ${
          scrolled
            ? 'bg-[#0E1619]/95 backdrop-blur-xl border-[#C5A059]/35 shadow-[0_12px_40px_rgba(14,22,25,0.45)] py-2 px-4 sm:px-5'
            : 'bg-[#0E1619]/90 backdrop-blur-lg border-white/15 shadow-[0_8px_30px_rgba(14,22,25,0.28)] py-2.5 px-4 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#" aria-label="Riverside Wakad Central — Krisala Riverside Home" className="shrink-0">
            <KrisalaLogo compact />
          </a>

          {/* Centered Pill Nav Track */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/10"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHash === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHash(link.href)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-medium transition-all duration-300 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#C5A059] text-[#0E1619] font-semibold shadow-sm'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenInquiry('Private Viewing Request')}
              className="group inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#C5A059] to-[#DEC185] hover:from-[#DEC185] hover:to-[#C5A059] text-[#0E1619] text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 shadow-md hover:shadow-[#C5A059]/25 cursor-pointer whitespace-nowrap"
            >
              Book Viewing
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="xl:hidden p-2 rounded-full text-white hover:text-[#DEC185] hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto xl:hidden max-w-7xl mx-auto mt-2.5 rounded-3xl bg-[#0E1619]/96 backdrop-blur-xl border border-[#C5A059]/25 px-6 py-6 space-y-5 shadow-2xl animate-fade-up">
          <div className="flex flex-wrap gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveHash(link.href);
                  setMobileOpen(false);
                }}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] border transition-colors ${
                  activeHash === link.href
                    ? 'bg-[#C5A059] text-[#0E1619] border-[#C5A059] font-semibold'
                    : 'bg-white/5 text-white/85 border-white/10 hover:border-[#C5A059]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenInquiry('Private Viewing Request');
            }}
            className="w-full py-3 rounded-full bg-gradient-to-r from-[#C5A059] to-[#DEC185] text-[#0E1619] text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
          >
            Book Private Viewing
          </button>
        </div>
      )}
    </header>
  );
}
