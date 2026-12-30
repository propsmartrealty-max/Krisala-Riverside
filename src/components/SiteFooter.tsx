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
              { label: 'Krisala Riverside Central Wakad', href: '/krisala-riverside-central-wakad/' },
              { label: '3 BHK Central Wakad', href: '/krisala-riverside-central-wakad-3-bhk/' },
              { label: '4 BHK Sky Villas Wakad', href: '/krisala-riverside-central-wakad-4-bhk-sky-villas/' },
              { label: 'Price & 2D Floor Plans', href: '/krisala-riverside-central-wakad-price-floor-plan/' },
              { label: 'Brochure & Cost Sheet', href: '/krisala-riverside-central-wakad-brochure/' },
              { label: 'Wakad New Launch EOI', href: '/krisala-riverside-central-wakad-new-launch/' },
              { label: 'Sky Club & River Amenities', href: '/krisala-riverside-central-wakad-riverfront-amenities/' },
              { label: 'Krisala vs Wakad Projects', href: '/krisala-riverside-central-wakad-vs-wakad-projects/' },
              { label: 'NRI Investment Wakad', href: '/krisala-riverside-central-wakad-nri-investment/' },
              { label: 'Hinjewadi & Baner Corridor', href: '/krisala-riverside-central-wakad-hinjewadi-baner/' },
              { label: 'Balewadi & Aundh Upgrade', href: '/krisala-riverside-central-wakad-balewadi-aundh/' },
              { label: 'Tathawade & Punawale', href: '/krisala-riverside-central-wakad-tathawade-punawale/' },
              { label: 'Pimple Nilakh & Saudagar', href: '/krisala-riverside-central-wakad-pimple-nilakh-saudagar/' },
              { label: 'Sky Deck Homes Wakad', href: '/krisala-riverside-central-wakad-sky-deck-homes/' },
              { label: 'Mula River View Flats', href: '/krisala-riverside-central-wakad-mula-river-view/' },
              { label: 'Blogs & Market Articles', href: '/krisala-riverside-central-wakad-blogs-articles/' },
              { label: '25 Essential Buyer FAQs', href: '/krisala-riverside-central-wakad-faqs/' },
              { label: 'Krisala Developers Ecosystem', href: '/krisala-developers-pune-wakad-ecosystem/' },
              { label: 'Pune Luxury Real Estate', href: '/pune-luxury-real-estate-krisala-riverside-wakad/' },
              { label: 'West Pune 7-Market Guide', href: '/west-pune-luxury-3-4-bhk-krisala-riverside/' },
              { label: 'Sample Flat & Site Visit', href: '/krisala-riverside-central-wakad-sample-flat-site-visit/' },
              { label: 'MahaRERA & Aluform Specs', href: '/krisala-riverside-central-wakad-maharera-specs/' },
              { label: 'Kothrud, Bavdhan & Sus', href: '/krisala-riverside-central-wakad-kothrud-bavdhan-sus/' },
              { label: 'Ravet & Kiwale Upgrade', href: '/krisala-riverside-central-wakad-ravet-kiwale/' },
              { label: 'Atelier, Promenade & Sovereign', href: '/krisala-riverside-central-wakad-atelier-promenade-sovereign/' },
              { label: '41 Presidency Towers Wakad', href: '/krisala-41-presidency-towers-wakad/' },
              { label: '41 Commune & 41 Estasha', href: '/krisala-41-commune-estasha-wakad/' },
              { label: '41 Luxovert Tathawade', href: '/krisala-41-luxovert-tathawade/' },
              { label: 'Krisala Aventis Tathawade', href: '/krisala-aventis-tathawade/' },
              { label: 'Shakai & Big Heart', href: '/krisala-shakai-big-heart-tathawade/' },
              { label: '41 Cosmo & 41 Elite', href: '/krisala-41-cosmo-elite-tathawade/' },
              { label: '41 Zillenia, Estera & Rizz', href: '/krisala-41-zillenia-estera-rizz-punawale/' },
              { label: '41 Evoke & 41 Magia', href: '/krisala-41-evoke-magia-ravet-kiwale/' },
              { label: 'Krisala Zoy+ & West World', href: '/krisala-zoy-plus-west-world-hinjewadi-balewadi/' },
              { label: 'Blog: 3 BHK Launch Wakad', href: '/blog/krisala-riverside-wakad-central-3-bhk-new-launch/' },
              { label: 'Blog: 4 BHK Sky Villa', href: '/blog/krisala-riverside-4-bhk-sky-villa-pune-west/' },
              { label: 'Blog: vs Wakad Projects', href: '/blog/krisala-riverside-vs-austin-aurus-broadway-luxton/' },
              { label: 'Blog: Wakad vs Baner ROI', href: '/blog/wakad-central-mula-riverfront-roi-vs-baner/' },
              { label: 'Blog: Carpet & Price Guide', href: '/blog/krisala-riverside-carpet-area-price-guide/' },
              { label: 'Blog: Krisala 41 Ecosystem', href: '/blog/krisala-developers-41-series-wakad-ecosystem/' },
              { label: 'Blog: Metro & Phoenix Mall', href: '/blog/wakad-chowk-metro-phoenix-mall-corridor/' },
              { label: 'Blog: Aluform & Lift Specs', href: '/blog/aluform-engineering-private-lift-foyer-specs/' },
              { label: 'FAQs: Pricing & MahaRERA', href: '/faq/krisala-riverside-wakad-central-pricing-rera/' },
              { label: 'FAQs: Location & Sky Club', href: '/faq/krisala-riverside-wakad-central-connectivity-amenities/' },
              { label: 'Artifact: Architectural Dossier', href: '/artifacts/krisala-riverside-wakad-central-architectural-dossier/' },
              { label: 'Artifact: Investment Dossier', href: '/artifacts/krisala-riverside-wakad-central-investment-dossier/' },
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
                MahaRERA Registration: <strong className="text-[#DEC185]">Under Process</strong> (Verify official details at{' '}
                <a
                  href="https://maharerait.mahaonline.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#DEC185]"
                >
                  maharerait.mahaonline.gov.in
                </a>
                )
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
