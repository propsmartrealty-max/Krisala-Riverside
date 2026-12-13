import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, PhoneCall, ExternalLink, QrCode, MessageCircle } from 'lucide-react';
import { submitLeadToApi, trackEvent } from '../utils/analytics';
import { TurnstileWidget } from './TurnstileWidget';
import { KrisalaLogo } from './KrisalaLogo';

export function PrivateViewingSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [unitType, setUnitType] = useState('4 BHK Sky Villa');
  const [visitDate, setVisitDate] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const res = await submitLeadToApi({
      name,
      phone,
      config: unitType,
      visitDate,
      context: 'Private Viewing Appointment',
      turnstileToken,
    });

    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || 'Unable to schedule viewing. Please try again.');
      return;
    }

    setReferenceId(res.referenceId || '');
    setSubmitted(true);
    trackEvent('schedule_viewing', { unitType, visitDate });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[#0E1619] text-white overflow-hidden">
      {/* Subtle Background Image */}
      <div className="absolute inset-0 opacity-20">
        <img
          src="/images/riverfront-promenade.webp"
          alt="Mula Riverfront Promenade at Krisala Riverside Wakad"
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1619] via-[#0E1619]/90 to-[#0E1619]/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A059]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#DEC185] font-semibold">
                By Private Appointment
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1]">
              Experience the Riverfront Residence in Person.
            </h2>

            <p className="text-base text-white/75 font-light leading-relaxed max-w-lg">
              Walk through our full-scale 3 &amp; 4 BHK show residences, explore the riverfront
              model gallery, and review bespoke payment plans with our senior luxury advisors.
            </p>

            <div className="pt-4 flex items-center gap-4 text-sm text-white/80">
              <div className="w-11 h-11 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
                <PhoneCall className="w-4 h-4 text-[#DEC185]" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-white/55">
                  Private Concierge Desk
                </div>
                <div className="font-medium text-white">
                  +91 77440 09295 · propsmartrealty@gmail.com
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-7 sm:p-10 rounded-3xl bg-[#152125]/95 backdrop-blur-xl border border-white/15 shadow-2xl">
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#C5A059] mx-auto" />
                  <h3 className="font-serif text-3xl text-white">Viewing Scheduled</h3>
                  {referenceId && (
                    <div className="inline-block px-3 py-1 rounded-full bg-[#0E1619] border border-white/15 text-[11px] font-mono text-[#DEC185]">
                      Pass ID: {referenceId}
                    </div>
                  )}
                  <p className="text-sm text-white/75 max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{name}</strong>. Your private
                    appointment for the <strong className="text-[#DEC185]">{unitType}</strong>{' '}
                    {visitDate ? `on ${visitDate}` : ''} is confirmed. Our concierge will reach
                    out on {phone} with your VIP gate pass.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setError('');
                      setReferenceId('');
                      setName('');
                      setPhone('');
                    }}
                    className="mt-2 px-6 py-2.5 rounded-full border border-white/25 text-xs uppercase tracking-[0.18em] text-white hover:border-[#C5A059] cursor-pointer"
                  >
                    Book Another Slot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-serif text-2xl sm:text-3xl text-white mb-1">
                    Schedule a Private Tour
                  </h3>
                  <p className="text-xs text-white/60 mb-5">
                    Select your preferred configuration and date for a curated walkthrough.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="pv-name" className="block text-[11px] uppercase tracking-[0.16em] text-white/85 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="pv-name"
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full px-4 py-3 rounded-xl bg-[#0E1619] border border-white/20 focus:border-[#C5A059] focus:outline-none text-sm text-white placeholder:text-white/55"
                      />
                    </div>
                    <div>
                      <label htmlFor="pv-phone" className="block text-[11px] uppercase tracking-[0.16em] text-white/85 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="pv-phone"
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-[#0E1619] border border-white/20 focus:border-[#C5A059] focus:outline-none text-sm text-white placeholder:text-white/55"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="pv-unit" className="block text-[11px] uppercase tracking-[0.16em] text-white/85 mb-1.5">
                        Residence Interest
                      </label>
                      <select
                        id="pv-unit"
                        value={unitType}
                        onChange={(e) => setUnitType(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#0E1619] border border-white/20 focus:border-[#C5A059] focus:outline-none text-sm text-white"
                      >
                        <option>The Atelier 3 BHK</option>
                        <option>The Promenade 3.5 BHK</option>
                        <option>4 BHK Sky Villa</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="pv-date" className="block text-[11px] uppercase tracking-[0.16em] text-white/85 mb-1.5">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <input
                          id="pv-date"
                          type="date"
                          value={visitDate}
                          onChange={(e) => setVisitDate(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-[#0E1619] border border-white/20 focus:border-[#C5A059] focus:outline-none text-sm text-white"
                        />
                        <Calendar className="w-4 h-4 text-white/65 absolute right-3.5 top-3.5 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <TurnstileWidget theme="dark" onToken={setTurnstileToken} />

                  {error && (
                    <p className="text-xs text-red-200 bg-red-950/60 border border-red-500/40 rounded-xl px-3.5 py-2.5">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-full bg-[#C5A059] hover:bg-[#DEC185] disabled:opacity-60 text-[#0E1619] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer mt-2"
                  >
                    {submitting ? 'Scheduling...' : 'Confirm Private Viewing'}
                  </button>

                  <a
                    href={`https://wa.me/917744009295?text=${encodeURIComponent(`Hello, I want to schedule a private viewing for ${unitType} at Krisala Riverside, Wakad Central.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { source: 'private_viewing_form', unitType })}
                    className="w-full py-3 rounded-full bg-[#0E1619] border border-white/15 hover:border-[#C5A059] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-[#DEC185]" />
                    WhatsApp Instant Enquiry (77440 09295)
                  </a>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Internal Programmatic SEO Route Links (Internal Link Equity) */}
        <nav
          aria-label="Krisala Riverside Wakad & West Pune Guides"
          className="mt-16 pt-8 border-t border-white/10"
        >
          <div className="text-[10px] uppercase tracking-[0.22em] text-[#C5A059] font-semibold mb-3">
            Explore Dedicated Wakad Central &amp; West Pune Guides
          </div>
          <div className="flex flex-wrap gap-2.5 text-xs">
            {[
              { label: '3 BHK Wakad Central', href: '/3-bhk-wakad-central/' },
              { label: '4 BHK Sky Villas Wakad', href: '/4-bhk-sky-villa-wakad/' },
              { label: 'Wakad New Launch', href: '/wakad-new-launch-luxury-homes/' },
              { label: 'Pune Luxury Real Estate', href: '/pune-luxury-real-estate/' },
              { label: 'Price & 2D Floor Plans', href: '/krisala-riverside-price-floor-plan/' },
              { label: 'Krisala Developers Pune', href: '/krisala-developers-pune/' },
              { label: 'West Pune Luxury Homes', href: '/west-pune-luxury-homes/' },
              { label: 'Hinjewadi, Baner & Balewadi', href: '/hinjewadi-baner-balewadi-luxury-homes/' },
              { label: 'Aundh & Pimple Nilakh Upgrade', href: '/aundh-pimple-nilakh-pimple-saudagar-upgrade/' },
              { label: 'Digital E-Brochure', href: '/krisala-riverside-wakad-brochure.html' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/75 hover:text-[#DEC185] hover:border-[#C5A059]/60 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Architectural Footer + MahaRERA Verification Block */}
        <footer
          role="contentinfo"
          className="mt-10 pt-10 border-t border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 text-xs text-white/55"
        >
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/15 shrink-0" title="MahaRERA Verification QR Slot">
              <QrCode className="w-9 h-9 text-[#DEC185]" />
            </div>
            <div>
              <div className="mb-2">
                <KrisalaLogo />
              </div>
              <span className="mt-1 block text-white/75">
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

          <p className="max-w-lg text-[11px] leading-relaxed">
            Disclaimer: Architectural renders, 2D floor plan schematics, dimensions, and specifications
            are artistic representations for preview purposes. Final offerings are governed by the
            registered agreement for sale.
          </p>
        </footer>
      </div>
    </section>
  );
}
