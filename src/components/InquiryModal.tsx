import { useState, type FormEvent } from 'react';
import { X, CheckCircle2, ShieldCheck } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  context: string;
  onClose: () => void;
}

export function InquiryModal({ isOpen, context, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [config, setConfig] = useState('3 BHK Luxury');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setEmail('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E1619]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#F7F5F0] text-[#0E1619] border border-[#E2DDD3] shadow-2xl overflow-hidden">
        <button
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-full text-[#5D6B68] hover:text-[#0E1619] hover:bg-black/5 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-7 sm:p-9">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#C5A059] mx-auto" />
              <h3 className="font-serif text-3xl text-[#0E1619]">
                Thank You, {name || 'Guest'}
              </h3>
              <p className="text-sm text-[#5D6B68] leading-relaxed max-w-sm mx-auto">
                Our Private Client Relations team has received your request for{' '}
                <strong className="text-[#0E1619]">{context}</strong> ({config}). The
                digital brochure and floor plans have been queued for{' '}
                <span className="text-[#0E1619] font-medium">{email || phone}</span>.
              </p>
              <button
                onClick={handleResetAndClose}
                className="mt-4 px-7 py-3 rounded-full bg-[#0E1619] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#152125] transition-colors cursor-pointer"
              >
                Return to Website
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#C5A059] font-semibold">
                  Krisala Riverside · Wakad
                </span>
                <h3 className="font-serif text-3xl text-[#0E1619] mt-1">{context}</h3>
                <p className="text-xs text-[#5D6B68] mt-1.5">
                  Receive bespoke floor plans, river-facing inventory availability &amp; private viewing slots.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5D6B68] mb-1.5 font-medium">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Deshmukh"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E2DDD3] focus:border-[#C5A059] focus:outline-none text-sm"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5D6B68] mb-1.5 font-medium">
                      Mobile Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E2DDD3] focus:border-[#C5A059] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5D6B68] mb-1.5 font-medium">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E2DDD3] focus:border-[#C5A059] focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#5D6B68] mb-1.5 font-medium">
                    Preferred Residence
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {['3 BHK Luxury', '3.5 BHK Deck', '4 BHK Sky Villa'].map((item) => (
                      <button
                        type="button"
                        key={item}
                        onClick={() => setConfig(item)}
                        className={`py-2.5 px-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                          config === item
                            ? 'bg-[#0E1619] text-white border-[#0E1619]'
                            : 'bg-white text-[#5D6B68] border-[#E2DDD3] hover:border-[#C5A059]'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#C5A059] hover:bg-[#DEC185] text-[#0E1619] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer mt-2"
                >
                  Confirm &amp; Request Details
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#5D6B68] pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>100% private consultation · Zero spam guarantee</span>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
