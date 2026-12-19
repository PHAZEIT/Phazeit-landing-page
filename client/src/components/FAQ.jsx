import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { PHAZEIT_FAQS } from '../lib/faqData';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-24 relative px-6 max-w-4xl mx-auto"
    >
      <div className="text-center mb-14 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.07] text-gray-500 text-xs font-mono uppercase tracking-[0.15em] mb-7">
          <Sparkles size={12} className="text-purple-400" aria-hidden="true" />
          Questions &amp; Answers
        </div>
        <h2
          id="faq-heading"
          className="text-4xl md:text-5xl font-serif font-medium text-white mb-4 tracking-tight"
        >
          Frequently asked{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400 italic">
            questions.
          </span>
        </h2>
        <p className="text-base text-gray-500 max-w-xl mx-auto font-sans leading-relaxed">
          Everything students, faculty, colleges, and recruiters need to know about Phazeit.
        </p>
      </div>

      <div className="space-y-3 relative z-10">
        {PHAZEIT_FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const triggerId = `faq-trigger-${idx}`;

          return (
            <article
              key={item.q}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'border-purple-500/30 bg-purple-500/[0.04]'
                  : 'border-white/[0.07] bg-white/[0.015] hover:border-white/[0.14]'
              }`}
            >
              <h3 className="m-0">
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="text-sm md:text-base font-medium font-sans text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 text-purple-400/80 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="px-6 pb-5 pt-1 border-t border-white/[0.05]"
                >
                  <p className="text-sm text-gray-400 leading-relaxed font-sans">{item.a}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
