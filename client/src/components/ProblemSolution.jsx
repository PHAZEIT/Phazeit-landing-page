import React from 'react';
import { X, Check, ArrowRight } from 'lucide-react';

const problems = [
  { title: "No real contribution tracking", desc: "Group projects mask individual effort. Hard workers stay invisible." },
  { title: "Scattered tools everywhere", desc: "GitHub, Sheets, WhatsApp, email. Context lives in 7 different places." },
  { title: "Unfair, one-shot evaluation", desc: "Final reviews ignore the journey, the iterations, and the actual learning." },
  { title: "Zero recruiter visibility", desc: "Real, shipped college work never makes it to the people hiring." },
];

const solutions = [
  { title: "Centralized project hub", desc: "Phases, files, milestones and team in one source of truth." },
  { title: "Per-person contribution log", desc: "Every commit, task, review, and update tied to the right student." },
  { title: "Continuous evaluation", desc: "Faculty review across the whole timeline, not just demo day." },
  { title: "Native placement integration", desc: "Verified profiles flow straight to recruiters. No exports, no PDFs." },
];

const ProblemSolution = () => {
  return (
    <section id="the-gap" className="py-24 relative px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-4xl md:text-6xl font-serif font-medium text-white mb-6 tracking-tight">
          The way colleges evaluate work is <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-200 italic">
            fundamentally broken.
          </span>
        </h2>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-sans leading-relaxed">
          We rebuilt the workflow from scratch, for students, faculty and recruiters.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid md:grid-cols-2 gap-4 relative z-10">

        {/* ─── PROBLEMS ─── */}
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.015] relative overflow-hidden group hover:border-white/[0.12] transition-all duration-500">

          {/* Header bar */}
          <div className="px-8 pt-8 pb-6 border-b border-white/[0.05]">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-2 h-2 rounded-full bg-gray-600"></div>
              <span className="text-[11px] font-mono text-gray-600 uppercase tracking-[0.15em]">Today</span>
            </div>
            <h3 className="text-2xl font-serif font-medium text-white tracking-tight">The Problems</h3>
          </div>

          {/* Items */}
          <div className="p-4">
            {problems.map((p, i) => (
              <div
                key={i}
                className="flex gap-4 px-4 py-4 rounded-xl hover:bg-white/[0.02] transition-colors group/item cursor-default"
              >
                <div className="mt-0.5 shrink-0">
                  <div className="w-6 h-6 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center group-hover/item:border-white/[0.12] transition-colors">
                    <X size={12} className="text-gray-600" />
                  </div>
                </div>
                <div>
                  <h4 className="text-gray-300 text-[13px] font-medium font-sans mb-1 group-hover/item:text-white transition-colors">{p.title}</h4>
                  <p className="text-[12px] text-gray-600 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── SOLUTION ─── */}
        <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-b from-purple-500/[0.04] to-transparent relative overflow-hidden group hover:border-purple-500/30 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(168,85,247,0.12)] transition-all duration-500">

          {/* Ambient glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-purple-600/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-purple-600/15 transition-colors duration-700"></div>

          {/* Header bar */}
          <div className="px-8 pt-8 pb-6 border-b border-purple-500/10 relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_6px_rgba(168,85,247,0.8)]"></div>
                  <span className="text-[11px] font-mono text-purple-400/60 uppercase tracking-[0.15em]">With Phazeit</span>
                </div>
                <h3 className="text-2xl font-serif font-medium text-white tracking-tight">The Solution</h3>
              </div>
              <button className="flex items-center gap-1.5 text-purple-400 text-[11px] font-sans hover:text-purple-300 transition-colors group/btn cursor-pointer">
                Learn more <ArrowRight size={12} className="group-hover/btn:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Items */}
          <div className="p-4 relative z-10">
            {solutions.map((s, i) => (
              <div
                key={i}
                className="flex gap-4 px-4 py-4 rounded-xl hover:bg-purple-500/[0.04] transition-all group/item cursor-default"
              >
                <div className="mt-0.5 shrink-0">
                  <div className="w-6 h-6 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center group-hover/item:bg-purple-500/20 group-hover/item:border-purple-500/30 transition-colors">
                    <Check size={12} className="text-purple-400" />
                  </div>
                </div>
                <div>
                  <h4 className="text-white text-[13px] font-medium font-sans mb-1">{s.title}</h4>
                  <p className="text-[12px] text-gray-500 leading-relaxed group-hover/item:text-gray-400 transition-colors">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom accent line */}
          <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent mx-8 mb-4"></div>
        </div>

      </div>
    </section>
  );
};

export default ProblemSolution;
