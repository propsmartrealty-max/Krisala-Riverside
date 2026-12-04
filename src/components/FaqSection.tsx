import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SEO_FAQS } from '../data/seoEcosystem';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 lg:py-28 bg-[#F7F5F0] text-[#0E1619] border-t border-[#E2DDD3]"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <div className="text-center space-y-3 mb-12">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#C5A059] font-semibold">
            Buyer &amp; Investor Guide
          </span>
          <h2 id="faq-heading" className="font-serif text-3xl sm:text-5xl text-[#0E1619]">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#5D6B68] max-w-xl mx-auto font-light">
            Essential insights on Krisala Riverside, Wakad carpet areas, Hinjewadi connectivity,
            and Krisala Developers in Pune West.
          </p>
        </div>

        <div className="space-y-3">
          {SEO_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-white border border-[#E2DDD3] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F7F5F0]/50 transition-colors"
                >
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-semibold block mb-1">
                      {faq.topic}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl text-[#0E1619] font-medium">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#5D6B68] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#C5A059]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-[#3D494C] font-light leading-relaxed border-t border-[#E2DDD3]/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
