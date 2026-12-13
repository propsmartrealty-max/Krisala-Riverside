import { ExternalLink, QrCode } from 'lucide-react';
import { KrisalaLogo } from './KrisalaLogo';

export function SiteFooter() {
  return (
    <footer
      role="contentinfo"
      className="bg-[#0E1619] text-white border-t border-white/10 py-14"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-10">
        {/* Internal Programmatic SEO Route Links (Internal Link Equity) */}
        <nav aria-label="Krisala Riverside Wakad and West Pune Guides">
          <div className="text-[10px] uppercase tracking-[0.22em] text-[#DEC185] font-semibold mb-3">
            Explore Dedicated Wakad Central &amp; West Pune Guides
          </div>
          <div className="flex flex-wrap gap-2.5 text-xs">
            {[
              { label: 'Krisala Riverside Wakad', href: '/krisala-riverside-wakad/' },
              { label: '3 BHK Wakad Central', href: '/3-bhk-wakad-central/' },
              { label: '4 BHK Sky Villas Wakad', href: '/4-bhk-sky-villa-wakad/' },
              { label: 'Luxury 3 BHK Wakad', href: '/luxury-3-bhk-flats-wakad/' },
              { label: 'Luxury 4 BHK Wakad', href: '/luxury-4-bhk-flats-wakad/' },
              { label: 'Wakad New Launch', href: '/wakad-new-launch-luxury-homes/' },
              { label: 'Price & 2D Floor Plans', href: '/krisala-riverside-price-floor-plan/' },
              { label: 'Brochure & Price List', href: '/krisala-riverside-brochure-floor-plan/' },
              { label: 'Krisala vs Wakad Projects', href: '/krisala-riverside-vs-wakad-projects/' },
              { label: 'Krisala Developers Pune', href: '/krisala-developers-pune/' },
              { label: 'Pune Luxury Real Estate', href: '/pune-luxury-real-estate/' },
              { label: 'Luxury Apartments West Pune', href: '/luxury-apartments-west-pune/' },
              { label: '3 BHK Flats West Pune', href: '/3-bhk-flats-west-pune/' },
              { label: '4 BHK Flats West Pune', href: '/4-bhk-flats-west-pune/' },
              { label: 'Luxury Projects Wakad', href: '/luxury-projects-wakad/' },
              { label: 'West Pune Luxury Homes', href: '/west-pune-luxury-homes/' },
              { label: '3 BHK Flats Near Baner', href: '/luxury-3-bhk-flats-baner/' },
              { label: '4 BHK Flats Near Baner', href: '/luxury-4-bhk-flats-baner/' },
              { label: 'Balewadi High Street Homes', href: '/luxury-flats-balewadi-high-street/' },
              { label: 'Baner & Balewadi Projects', href: '/premium-projects-baner-balewadi/' },
              { label: 'Hinjewadi IT Park Homes', href: '/luxury-3-bhk-4-bhk-hinjewadi/' },
              { label: 'Hinjewadi, Baner & Balewadi', href: '/hinjewadi-baner-balewadi-luxury-homes/' },
              { label: 'Tathawade & Punawale', href: '/3-bhk-4-bhk-flats-tathawade-punawale/' },
              { label: 'Aundh & Pimple Nilakh', href: '/aundh-pimple-nilakh-pimple-saudagar-upgrade/' },
              { label: 'NRI Investment Wakad', href: '/nri-luxury-property-investment-wakad/' },
              { label: 'River View Flats Wakad', href: '/river-view-flats-wakad-pune/' },
              { label: 'Sky Deck Homes Pune West', href: '/ready-sky-deck-apartments-pune-west/' },
              { label: 'Digital E-Brochure', href: '/krisala-riverside-wakad-brochure.html' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/85 hover:text-[#DEC185] hover:border-[#C5A059]/60 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* MahaRERA Verification & Disclaimer */}
        <div className="pt-8 border-t border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 text-xs text-white/75">
          <div className="flex items-start gap-4">
            <div
              className="p-2.5 rounded-xl bg-white/5 border border-white/15 shrink-0"
              title="MahaRERA Verification QR Slot"
            >
              <QrCode className="w-9 h-9 text-[#DEC185]" />
            </div>
            <div>
              <div className="mb-2">
                <KrisalaLogo />
              </div>
              <span className="mt-1 block text-white/85">
                MahaRERA Registration: <strong className="text-[#DEC185]">P521000XXXXX</strong> (Update with official certificate ID)
              </span>
              <a
                href="https://maharerait.mahaonline.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-[#DEC185] hover:underline mt-1"
              >
                Verify on maharerait.mahaonline.gov.in
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <p className="max-w-lg text-[11px] leading-relaxed text-white/75">
            Disclaimer: Architectural renders, 2D floor plan schematics, dimensions, and specifications
            are artistic representations for preview purposes. Final offerings are governed by the
            registered agreement for sale.
          </p>
        </div>
      </div>
    </footer>
  );
}
