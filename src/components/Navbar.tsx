import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: (context: string) => void;
}

const NAV_LINKS = [
  { label: 'Vision', href: '#vision' },
  { label: 'Residences', href: '#residences' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Location', href: '#location' },
  { label: 'Launch Guide', href: '#launch-guide' },
  { label: 'Pune Ecosystem', href: '#pune-ecosystem' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0E1619]/92 backdrop-blur-md border-b border-white/10 py-3.5 shadow-lg'
          : 'bg-gradient-to-b from-[#0E1619]/80 via-[#0E1619]/35 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        <a href="#" className="group flex flex-col shrink-0">
          <span className="font-serif text-xl sm:text-2xl tracking-[0.14em] uppercase text-white font-medium whitespace-nowrap">
            Krisala Riverside
          </span>
          <span className="text-[10px] tracking-[0.32em] uppercase text-[#C5A059] font-medium whitespace-nowrap">
            Wakad · Pune West
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.2em] text-white/80 hover:text-[#C5A059] transition-colors font-medium whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <button
            onClick={() => onOpenInquiry('Private Viewing Request')}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C5A059] hover:bg-[#DEC185] text-[#0E1619] text-xs font-semibold uppercase tracking-[0.15em] transition-all cursor-pointer whitespace-nowrap"
          >
            Book Viewing
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 text-white hover:text-[#C5A059] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0E1619]/98 backdrop-blur-xl border-t border-white/10 px-6 py-6 space-y-5">
          <div className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-white/90 hover:text-[#C5A059]"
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
            className="w-full py-3 rounded-full bg-[#C5A059] text-[#0E1619] text-xs font-semibold uppercase tracking-[0.18em]"
          >
            Book Private Viewing
          </button>
        </div>
      )}
    </header>
  );
}
