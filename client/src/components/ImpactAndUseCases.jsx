import React from 'react';
import { ArrowUpRight, ArrowDownRight, Users, Library, ShieldCheck } from 'lucide-react';

const stats = [
  { value: "+72%", label: "Accountability",    desc: "Per-student visibility surfaces effort and ownership clearly.",      icon: <ArrowUpRight size={16} /> },
  { value: "-40%", label: "Faculty Workload",  desc: "Continuous rubrics replace end-of-term grading marathons.",           icon: <ArrowDownRight size={16} /> },
  { value: "3.5x", label: "Hiring Signals",    desc: "Recruiters evaluate verified work, not embellished resumes.",         icon: <ArrowUpRight size={16} /> },
  { value: "100%", label: "Transparency",      desc: "Every score is traceable to specific contributions.",                 icon: <ShieldCheck size={16} /> },
];

const ImpactAndUseCases = () => {
  return (
    <section id="use-cases" className="py-32 relative px-6 max-w-6xl mx-auto overflow-hidden">

      {/* Impact */}
      <div className="mb-32 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-white mb-4 tracking-tight">
            Outcomes 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-200 italic">
              <span> </span>everyone feels.
            </span>
          </h2>
          <p className="text-sm text-gray-600 font-mono uppercase tracking-widest">
            Projections based on pilot insights
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.06]">
          {stats.map((s, i) => (
            <div key={i} className="bg-black p-8 group hover:bg-white/[0.02] transition-colors duration-300">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-mono text-gray-600 uppercase tracking-widest">{s.label}</span>
                <span className="text-gray-700 group-hover:text-purple-400 transition-colors">{s.icon}</span>
              </div>
              <div className="text-5xl font-serif font-medium text-white mb-3 tracking-tight group-hover:text-purple-200 transition-colors">
                {s.value}
              </div>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Use Cases */}
      <div className="relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-white mb-5 tracking-tight">
            Built for where 
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">
                <span> </span>real work
            </span> 
            <span> </span>happens.
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-5">

          {/* Main card */}
          <div className="md:col-span-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-10 md:p-12 relative overflow-hidden group hover:border-white/[0.12] transition-colors duration-500">
            <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-purple-600/8 rounded-full blur-[80px] pointer-events-none group-hover:bg-purple-600/12 transition-colors duration-700"></div>

            <div className="flex items-center gap-3 mb-7 relative z-10">
              <div className="p-2.5 bg-purple-500/10 rounded-xl border border-purple-500/20">
                <Library size={22} className="text-purple-400" />
              </div>
              <h3 className="text-xl font-serif font-medium text-white">Engineering Colleges</h3>
            </div>

            <p className="text-2xl md:text-3xl font-serif font-medium text-white/90 mb-6 leading-snug relative z-10 max-w-lg">
              From CSE to ECE, every project tracked.
            </p>

            <p className="text-gray-500 leading-relaxed mb-9 text-sm max-w-xl relative z-10">
              Manage capstone, mini-projects and lab work across departments. Faculty evaluate continuously and the placement cell exports verified profiles in one click.
            </p>

            <div className="flex flex-wrap gap-2 relative z-10">
              {["Multi-department workspaces", "Lab-to-capstone tracking", "Outcome-based education ready"].map(t => (
                <span key={t} className="px-3 py-1.5 bg-white/[0.03] border border-white/[0.07] rounded-full text-[11px] font-mono text-gray-500 hover:text-gray-300 hover:border-white/20 transition-colors cursor-default">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Side card */}
          <div className="md:col-span-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-10 flex flex-col justify-between hover:border-white/[0.12] transition-colors duration-500">
            <div>
              <h3 className="text-sm font-mono text-gray-600 uppercase tracking-widest mb-8">Also built for</h3>
              <ul className="space-y-5">
                {[
                  { icon: <Users size={18} />, label: "Placement Cells" },
                  { icon: <Library size={18} />, label: "EdTech Platforms" },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 group cursor-default">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-center text-gray-600 group-hover:text-purple-400 group-hover:border-purple-500/30 transition-all duration-300">
                      {item.icon}
                    </div>
                    <span className="text-gray-400 text-sm font-sans group-hover:text-white transition-colors">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ImpactAndUseCases;
