import { useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, PhoneCall } from 'lucide-react';

export function PrivateViewingSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [unitType, setUnitType] = useState('4 BHK Sky Villa');
  const [visitDate, setVisitDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[#0E1619] text-white overflow-hidden">
      {/* Subtle Background Image */}
      <div className="absolute inset-0 opacity-20">
        <img
          src="/images/riverfront-promenade.jpg"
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
                <div className="font-medium text-white">+91 20 6789 4400 · concierge@krisalariverside.in</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-7 sm:p-10 rounded-3xl bg-[#152125]/95 backdrop-blur-xl border border-white/15 shadow-2xl">
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#C5A059] mx-auto" />
                  <h3 className="font-serif text-3xl text-white">Viewing Scheduled</h3>
                  <p className="text-sm text-white/75 max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{name}</strong>. Your private
                    appointment for the <strong className="text-[#DEC185]">{unitType}</strong>{' '}
                    {visitDate ? `on ${visitDate}` : ''} is confirmed. Our concierge will reach
                    out on {phone} with your VIP gate pass.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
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
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-white/65 mb-1.5">
                        Your Name
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full px-4 py-3 rounded-xl bg-[#0E1619] border border-white/15 focus:border-[#C5A059] focus:outline-none text-sm text-white placeholder:text-white/35"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-white/65 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-[#0E1619] border border-white/15 focus:border-[#C5A059] focus:outline-none text-sm text-white placeholder:text-white/35"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-white/65 mb-1.5">
                        Residence Interest
                      </label>
                      <select
                        value={unitType}
                        onChange={(e) => setUnitType(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#0E1619] border border-white/15 focus:border-[#C5A059] focus:outline-none text-sm text-white"
                      >
                        <option>The Atelier 3 BHK</option>
                        <option>The Promenade 3.5 BHK</option>
                        <option>4 BHK Sky Villa</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.16em] text-white/65 mb-1.5">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={visitDate}
                          onChange={(e) => setVisitDate(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-[#0E1619] border border-white/15 focus:border-[#C5A059] focus:outline-none text-sm text-white"
                        />
                        <Calendar className="w-4 h-4 text-white/40 absolute right-3.5 top-3.5 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#C5A059] hover:bg-[#DEC185] text-[#0E1619] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer mt-2"
                  >
                    Confirm Private Viewing
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Architectural Footer */}
        <footer className="mt-20 pt-10 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-white/50">
          <div>
            <span className="font-serif text-lg text-white tracking-[0.12em] uppercase block">
              Krisala Riverside · Wakad
            </span>
            <span className="mt-1 block">
              MahaRERA Registration: P521000XXXXX (Indicative Showcase) · Pune West
            </span>
          </div>
          <p className="max-w-md text-[11px] leading-relaxed">
            Disclaimer: Architectural renders, dimensions, and specifications are artistic
            representations for preview purposes. Final offerings are governed by the registered
            agreement for sale.
          </p>
        </footer>
      </div>
    </section>
  );
}
