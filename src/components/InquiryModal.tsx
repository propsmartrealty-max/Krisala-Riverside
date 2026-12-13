import { useState, type FormEvent } from 'react';
import { X, CheckCircle2, ShieldCheck, Printer, FileDown, MessageCircle } from 'lucide-react';
import { submitLeadToApi, trackEvent } from '../utils/analytics';
import { TurnstileWidget } from './TurnstileWidget';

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
  const [turnstileToken, setTurnstileToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const res = await submitLeadToApi({
      name,
      phone,
      email,
      config,
      context,
      turnstileToken,
    });

    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || 'Unable to submit. Please try again.');
      return;
    }

    setReferenceId(res.referenceId || '');
    setSubmitted(true);
    trackEvent('lead_submit', { form: 'inquiry_modal', config, context });
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    setReferenceId('');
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
              {referenceId && (
                <div className="inline-block px-3 py-1 rounded-full bg-white border border-[#E2DDD3] text-[11px] font-mono text-[#5D6B68]">
                  Ref: {referenceId}
                </div>
              )}
              <p className="text-sm text-[#5D6B68] leading-relaxed max-w-sm mx-auto">
                Our Private Client Relations team has received your request for{' '}
                <strong className="text-[#0E1619]">{context}</strong> ({config}). The
                digital brochure and floor plans have been queued for{' '}
                <span className="text-[#0E1619] font-medium">{email || phone}</span>.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href="/krisala-riverside-wakad-brochure.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C5A059] text-[#0E1619] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#DEC185] transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  Open E-Brochure
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#E2DDD3] text-[#0E1619] text-xs uppercase tracking-[0.16em] font-semibold hover:border-[#C5A059] transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-[#C5A059]" />
                  Save Page
                </button>
                <button
                  onClick={handleResetAndClose}
                  className="px-7 py-3 rounded-full bg-[#0E1619] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#152125] transition-colors cursor-pointer"
                >
                  Return to Website
                </button>
              </div>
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
                  <label htmlFor="inq-name" className="block text-[11px] uppercase tracking-[0.16em] text-[#3D494C] mb-1.5 font-medium">
                    Full Name
                  </label>
                  <input
                    id="inq-name"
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
                    <label htmlFor="inq-phone" className="block text-[11px] uppercase tracking-[0.16em] text-[#3D494C] mb-1.5 font-medium">
                      Mobile Number
                    </label>
                    <input
                      id="inq-phone"
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E2DDD3] focus:border-[#C5A059] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-email" className="block text-[11px] uppercase tracking-[0.16em] text-[#3D494C] mb-1.5 font-medium">
                      Email Address
                    </label>
                    <input
                      id="inq-email"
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

                <TurnstileWidget theme="light" onToken={setTurnstileToken} />

                {error && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-full bg-[#C5A059] hover:bg-[#DEC185] disabled:opacity-60 text-[#0E1619] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer mt-2"
                >
                  {submitting ? 'Submitting Request...' : 'Confirm & Request Details'}
                </button>

                <a
                  href={`https://wa.me/917744009295?text=${encodeURIComponent(`Hello, I am interested in ${config} at Krisala Riverside, Wakad Central (${context}).${name ? ` Name: ${name}` : ''}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'inquiry_modal', config })}
                  className="w-full py-3 rounded-full bg-[#0E1619] hover:bg-[#152125] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#DEC185]" />
                  WhatsApp Enquiry (77440 09295)
                </a>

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
