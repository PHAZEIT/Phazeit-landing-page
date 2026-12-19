import React from 'react';
import { Minus, Check } from 'lucide-react';

const rows = [
  { cap: "Evaluation model",        legacy: "One-shot demo day",       phazeit: "Continuous, contribution-based" },
  { cap: "Individual effort tracking", legacy: "Mostly invisible",        phazeit: "Per-student timeline"           },
  { cap: "Tools required",          legacy: "Sheets, email, chat",      phazeit: "One unified workspace"          },
  { cap: "Recruiter visibility",    legacy: "Resumes & PDFs",           phazeit: "Verified live profiles"         },
  { cap: "Analytics",               legacy: "None",                     phazeit: "Multi-dimensional insights"     },
];

const Comparison = () => {
  return (
    <section id="comparison" aria-labelledby="comparison-heading" className="py-32 relative px-6 max-w-5xl mx-auto">

      <div className="text-center mb-16 relative z-10">
        <h2 id="comparison-heading" className="text-4xl md:text-5xl font-serif font-medium text-white mb-5 tracking-tight">
          Not just another
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-200 italic">
            <span> </span>project tracker.
          </span>
        </h2>
        <p className="text-base text-gray-500 max-w-xl mx-auto font-sans">
          A recognition engine built for the full project lifecycle.
        </p>
      </div>

      <div className="relative z-10 rounded-2xl border border-white/[0.07] overflow-x-auto">
        <div role="table" aria-label="Comparison of Phazeit against legacy project tracking tools" className="min-w-[580px] md:min-w-full">

          {/* Table header */}
          <div role="row" className="grid grid-cols-3 bg-white/[0.03] border-b border-white/[0.07]">
            <div role="columnheader" className="px-4 md:px-6 py-4 text-xs font-mono text-gray-600 uppercase tracking-[0.15em]">
              Capability
            </div>
            <div role="columnheader" className="px-4 md:px-6 py-4 text-xs font-mono text-gray-600 uppercase tracking-[0.15em] text-center border-l border-white/[0.05]">
              Legacy tools
            </div>
            <div role="columnheader" className="px-4 md:px-6 py-4 text-xs font-mono text-purple-400/80 uppercase tracking-[0.15em] text-center border-l border-purple-500/20 bg-purple-500/5">
              Phazeit
            </div>
          </div>

          {/* Rows */}
          <div role="rowgroup" className="divide-y divide-white/[0.05]">
            {rows.map((row, idx) => (
              <div key={idx} role="row" className="grid grid-cols-3 group hover:bg-white/[0.015] transition-colors">
                
                {/* Capability */}
                <div role="cell" className="px-4 md:px-6 py-4 md:py-5 flex items-center">
                  <span className="text-gray-300 text-sm font-sans">{row.cap}</span>
                </div>

                {/* Legacy */}
                <div role="cell" className="px-4 md:px-6 py-4 md:py-5 flex items-center justify-center gap-2.5 border-l border-white/[0.05]">
                  <Minus size={14} aria-hidden="true" className="text-gray-700 shrink-0" />
                  <span className="text-gray-600 text-sm font-sans text-center">{row.legacy}</span>
                </div>

                {/* Phazeit */}
                <div role="cell" className="px-4 md:px-6 py-4 md:py-5 flex items-center justify-center gap-2.5 border-l border-purple-500/[0.15] bg-purple-500/[0.04] group-hover:bg-purple-500/[0.08] transition-colors">
                  <div className="w-4 h-4 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                    <Check size={10} aria-hidden="true" className="text-purple-300" />
                  </div>
                  <span className="text-purple-100/80 text-sm font-sans text-center">{row.phazeit}</span>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Comparison;
