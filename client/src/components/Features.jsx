import React from 'react';
import { User, GraduationCap, Building2, Layout, History, LineChart, FileSignature, CheckSquare, BarChart3, Search, BadgeCheck, MessageSquare, ArrowRight, Zap, Shield, Globe } from 'lucide-react';

const Features = () => {
  return (
    <section id="features" className="py-32 relative px-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="text-center mb-20 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.07] text-gray-500 text-[11px] font-mono uppercase tracking-[0.15em] mb-8">
          <Zap size={11} className="text-purple-400" />
          Platform Capabilities
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-medium text-white mb-5 tracking-tight">
          One platform, 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-200 italic">
            <span> </span>three superpowers.
          </span>
        </h2>
        <p className="text-base text-gray-500 max-w-lg mx-auto font-sans leading-relaxed">
          Tailored capabilities for every role in the project lifecycle, wrapped in one unified workspace.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 relative z-10">

        {/* ─── FOR STUDENTS ─── 7 cols */}
        <div className="md:col-span-7 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-8 md:p-10 flex flex-col group hover:border-white/[0.14] transition-all duration-500 relative overflow-hidden">
          
          {/* Subtle glow on hover */}
          <div className="absolute -top-20 -right-20 w-[300px] h-[300px] bg-purple-600/0 group-hover:bg-purple-600/[0.06] rounded-full blur-[80px] transition-colors duration-700 pointer-events-none"></div>

          {/* Label */}
          <div className="flex items-center justify-between mb-8 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                <User size={18} className="text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-sans font-medium text-white">For Students</h3>
                <p className="text-[11px] text-gray-600 font-mono uppercase tracking-widest mt-0.5">Build. Ship. Get hired.</p>
              </div>
            </div>
            <ArrowRight size={16} className="text-gray-700 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
          </div>

          {/* Description */}
          <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-md relative z-10">
            Every line of code, every design decision, every review you do is captured and tied to your profile. Build a verified portfolio that speaks louder than any resume.
          </p>

          {/* Feature grid */}
          <div className="grid sm:grid-cols-2 gap-3 mt-auto relative z-10">
            <FeatureItem icon={<Layout size={15} />} title="Phase-based projects" desc="Structured milestones with clear deliverables" />
            <FeatureItem icon={<History size={15} />} title="Contribution timeline" desc="Every commit, task, and review logged" />
            <FeatureItem icon={<LineChart size={15} />} title="Skill-graph profile" desc="Auto-generated from your real work" />
            <FeatureItem icon={<Globe size={15} />} title="Recruiter discovery" desc="Opt in to be found by hiring teams" />
          </div>
        </div>

        {/* ─── FOR FACULTY ─── 5 cols */}
        <div className="md:col-span-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-8 md:p-10 flex flex-col group hover:border-white/[0.14] transition-all duration-500 relative overflow-hidden">
          
          <div className="absolute -bottom-20 -left-20 w-[250px] h-[250px] bg-fuchsia-600/0 group-hover:bg-fuchsia-600/[0.05] rounded-full blur-[80px] transition-colors duration-700 pointer-events-none"></div>

          {/* Label */}
          <div className="flex items-center justify-between mb-8 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center">
                <GraduationCap size={18} className="text-fuchsia-400" />
              </div>
              <div>
                <h3 className="text-lg font-sans font-medium text-white">For Faculty</h3>
                <p className="text-[11px] text-gray-600 font-mono uppercase tracking-widest mt-0.5">Evaluate fairly.</p>
              </div>
            </div>
            <ArrowRight size={16} className="text-gray-700 group-hover:text-fuchsia-400 group-hover:translate-x-1 transition-all" />
          </div>

          {/* Description */}
          <p className="text-gray-500 text-sm leading-relaxed mb-8 relative z-10">
            Stop grading from memory. See what each student actually contributed, review at every phase, and generate fair assessments backed by data.
          </p>

          {/* Feature list */}
          <div className="space-y-3 mt-auto relative z-10">
            <FeatureItem icon={<FileSignature size={15} />} title="Continuous review" desc="Evaluate across the full timeline" />
            <FeatureItem icon={<CheckSquare size={15} />} title="Per-student rubrics" desc="Individual scoring, not group grades" />
            <FeatureItem icon={<BarChart3 size={15} />} title="Class analytics" desc="Effort distribution and engagement data" />
          </div>
        </div>

        {/* ─── FOR RECRUITERS ─── Full 12 cols */}
        <div className="md:col-span-12 rounded-2xl border border-white/[0.07] bg-white/[0.02] overflow-hidden group hover:border-white/[0.14] transition-all duration-500 relative">
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-purple-600/0 group-hover:bg-purple-600/[0.04] rounded-full blur-[100px] transition-colors duration-700 pointer-events-none"></div>

          <div className="flex flex-col md:flex-row relative z-10">

            {/* Left intro */}
            <div className="md:w-[38%] p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/[0.06] flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                  <Building2 size={18} className="text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-sans font-medium text-white">For Recruiters</h3>
                  <p className="text-[11px] text-gray-600 font-mono uppercase tracking-widest mt-0.5">Hire from real work.</p>
                </div>
              </div>

              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Skip the resume screening. Discover candidates by verified skills, faculty-endorsed contributions, and real project depth.
              </p>

              <button className="inline-flex items-center gap-2 text-purple-400 text-sm font-sans hover:text-purple-300 transition-colors group/btn cursor-pointer">
                Learn more <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right feature cards */}
            <div className="md:w-[62%] p-6 md:p-8">
              <div className="grid sm:grid-cols-3 gap-3 h-full">
                <RecruiterCard
                  icon={<Search size={20} />}
                  title="Skill-based discovery"
                  desc="Filter candidates by verified tech stacks, project types, and contribution depth."
                  stat="12+"
                  statLabel="Filterable skills"
                />
                <RecruiterCard
                  icon={<BadgeCheck size={20} />}
                  title="Faculty-verified work"
                  desc="Every contribution is reviewed and endorsed. No puffed-up resumes, just real output."
                  stat="100%"
                  statLabel="Verified profiles"
                />
                <RecruiterCard
                  icon={<MessageSquare size={20} />}
                  title="Direct outreach"
                  desc="Shortlist, compare, and reach out to students directly from the platform."
                  stat="1-click"
                  statLabel="Contact flow"
                />
              </div>
            </div>

          </div>
        </div>

        {/* ─── Bottom trust bar ─── */}
        <div className="md:col-span-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-6 text-[11px] font-mono text-gray-700 uppercase tracking-[0.15em]">
          <span className="flex items-center gap-2"><Shield size={12} className="text-gray-600" /> End-to-end encrypted</span>
          <span className="flex items-center gap-2"><Zap size={12} className="text-gray-600" /> Real-time sync</span>
          <span className="flex items-center gap-2"><Globe size={12} className="text-gray-600" /> Works on any device</span>
        </div>

      </div>
    </section>
  );
};

/* ── Sub-components ── */

const FeatureItem = ({ icon, title, desc }) => (
  <div className="bg-white/[0.02] p-4 rounded-xl border border-white/[0.05] hover:bg-white/[0.05] hover:border-white/[0.1] transition-all duration-300 group/item cursor-default">
    <div className="flex items-center gap-3 mb-2">
      <div className="text-purple-400/70 group-hover/item:text-purple-400 transition-colors">
        {icon}
      </div>
      <span className="text-gray-200 font-medium text-[13px] font-sans">{title}</span>
    </div>
    <p className="text-[11px] text-gray-600 leading-relaxed pl-[27px]">{desc}</p>
  </div>
);

const RecruiterCard = ({ icon, title, desc, stat, statLabel }) => (
  <div className="bg-white/[0.02] rounded-xl border border-white/[0.05] p-5 flex flex-col hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-300 group/card">
    <div className="text-purple-400/60 mb-4 group-hover/card:text-purple-400 transition-colors">{icon}</div>
    <h4 className="text-white text-[13px] font-medium font-sans mb-2">{title}</h4>
    <p className="text-[11px] text-gray-600 leading-relaxed flex-1 mb-5">{desc}</p>
    <div className="border-t border-white/[0.05] pt-4 mt-auto">
      <div className="text-xl font-serif font-medium text-white tracking-tight">{stat}</div>
      <div className="text-[9px] font-mono text-gray-700 uppercase tracking-widest mt-0.5">{statLabel}</div>
    </div>
  </div>
);

export default Features;
