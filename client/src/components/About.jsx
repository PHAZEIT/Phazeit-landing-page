import React from 'react';
import { Target, Eye, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 relative px-6 max-w-6xl mx-auto overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-purple-900/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="text-center mb-20 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.07] text-gray-500 text-[11px] font-mono uppercase tracking-[0.15em] mb-8">
          About Phazeit
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-medium text-white mb-5 tracking-tight">
          Bridging the gap between <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400 italic">
            learning and recognition.
          </span>
        </h2>
        <p className="text-base text-gray-500 max-w-xl mx-auto font-sans leading-relaxed">
          We are rebuilding the link between student achievements, faculty guidance, and career opportunities.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 relative z-10">
        
        {/* Card 1: Our Mission */}
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.015] p-8 hover:border-white/[0.12] hover:bg-white/[0.03] transition-all duration-300 flex flex-col group">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-105 transition-transform duration-300">
            <Target size={22} />
          </div>
          <h3 className="text-xl font-serif font-medium text-white mb-3">Our Mission</h3>
          <p className="text-sm text-gray-500 leading-relaxed font-sans">
            To make real work visible. We believe student evaluation shouldn't be a one-shot demo day, but a documented journey of contributions, feedback, and growth.
          </p>
        </div>

        {/* Card 2: Our Vision */}
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.015] p-8 hover:border-white/[0.12] hover:bg-white/[0.03] transition-all duration-300 flex flex-col group">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-105 transition-transform duration-300">
            <Eye size={22} />
          </div>
          <h3 className="text-xl font-serif font-medium text-white mb-3">Our Vision</h3>
          <p className="text-sm text-gray-500 leading-relaxed font-sans">
            A world where portfolios speak louder than grades. We want every college student to step into the industry with a verified history of their actual capabilities and contributions.
          </p>
        </div>

        {/* Card 3: Our Community */}
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.015] p-8 hover:border-white/[0.12] hover:bg-white/[0.03] transition-all duration-300 flex flex-col group">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-105 transition-transform duration-300">
            <Users size={22} />
          </div>
          <h3 className="text-xl font-serif font-medium text-white mb-3">Who It's For</h3>
          <p className="text-sm text-gray-500 leading-relaxed font-sans">
            Built for engineering colleges, placement cells, faculty members, and progressive recruiters who want to bypass inflated resumes and focus on actual verified project engineering.
          </p>
        </div>

      </div>

      {/* Story / Quote Banner */}
      <div className="mt-12 rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-950/20 to-transparent p-8 md:p-10 relative overflow-hidden z-10 flex flex-col md:flex-row items-center gap-8">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex-1">
          <h4 className="text-[11px] font-mono text-purple-400 uppercase tracking-[0.15em] mb-2">The Background</h4>
          <p className="text-base text-gray-300 font-sans leading-relaxed max-w-3xl">
            "Phazeit was founded to solve a simple yet critical disconnect in academic engineering: students spend months building massive capstones, faculty evaluate them blindly in a single 15-minute presentation, and recruiters filter them out using generic GPA screens. We set out to build a platform that turns continuous contributions into verified talent discovery."
          </p>
        </div>
      </div>

    </section>
  );
};

export default About;
