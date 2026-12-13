import { Phone, MessageCircle } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export function FloatingConcierge() {
  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 animate-float-slow"
      aria-label="Quick Concierge Contact"
    >
      <a
        href="tel:+917744009295"
        onClick={() => trackEvent('click_to_call', { source: 'floating_bar' })}
        aria-label="Call Krisala Riverside Concierge"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0E1619]/95 hover:bg-[#152125] text-white border border-white/20 shadow-xl backdrop-blur-md text-xs font-medium tracking-[0.12em] uppercase transition-all"
      >
        <Phone className="w-3.5 h-3.5 text-[#DEC185]" />
        <span className="hidden sm:inline">Call Desk</span>
      </a>

      <a
        href="https://wa.me/917744009295?text=Hello%2C%20I%20would%20like%20details%2C%20pricing%20and%20floor%20plans%20for%20Krisala%20Riverside%2C%20Wakad%20Central%20(3%20%26%204%20BHK)."
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { source: 'floating_bar' })}
        aria-label="Chat on WhatsApp with Krisala Riverside Concierge"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#C5A059] hover:bg-[#DEC185] text-[#0E1619] shadow-xl text-xs font-semibold tracking-[0.12em] uppercase transition-all"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
