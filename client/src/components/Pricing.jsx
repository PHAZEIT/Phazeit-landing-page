import React from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

const plans = [
  {
    audience: "Students",
    price: "Free",
    priceNote: "always",
    badge: "Available at launch",
    badgeStyle: "border-white/10 text-gray-400",
    features: [
      "Unlimited project phases",
      "Contribution timeline",
      "Skill-graph profile",
      "Recruiter discovery opt-in",
    ],
    cta: null,
    featured: false,
  },
  {
    audience: "Colleges",
    price: "Subscription",
    priceNote: null,
    badge: "Founding rates available",
    badgeStyle: "border-purple-500/30 text-purple-300 bg-purple-500/10",
    features: [
      "Faculty evaluation suite",
      "Multi-department workspaces",
      "Class & cohort analytics",
      "Placement cell tools",
    ],
    cta: "Get College Invite",
    featured: true,
  },
  {
    audience: "Recruiters",
    price: "Access Plans",
    priceNote: null,
    badge: "Available at launch",
    badgeStyle: "border-white/10 text-gray-400",
    features: [
      "Skill-based candidate search",
      "Verified profile access",
      "Shortlist & outreach",
      "Drive analytics",
    ],
    cta: null,
    featured: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-32 relative px-6 max-w-6xl mx-auto">

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="text-center mb-20 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 text-purple-300 text-xs font-mono uppercase tracking-widest mb-8">
          <Sparkles size={12} />
          Pre-launch Preview
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-medium text-white mb-5 tracking-tight">
          Simple, transparent pricing.
        </h2>
        <p className="text-base text-gray-500 max-w-xl mx-auto font-sans leading-relaxed">
          Final pricing unlocks at launch. Early-access partners get founding-rate locks.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 relative z-10">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`relative flex flex-col rounded-2xl p-8 border transition-all duration-500 ${
              plan.featured
                ? 'bg-white/[0.05] border-purple-500/40 shadow-[0_0_60px_rgba(168,85,247,0.12)] md:-translate-y-5'
                : 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04]'
            }`}
          >
            {/* Featured badge */}
            {plan.featured && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <span className="bg-purple-600 text-white text-[10px] font-mono px-4 py-1 rounded-full uppercase tracking-[0.15em] shadow-lg shadow-purple-900/50">
                  Most Requested
                </span>
              </div>
            )}

            {/* Header */}
            <div className="mb-8">
              <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-3">{plan.audience}</p>
              <div className="flex items-baseline gap-2 mb-5">
                <span className={`font-serif font-medium tracking-tight leading-none ${plan.price.length > 6 ? 'text-2xl' : 'text-4xl'} text-white`}>
                  {plan.price}
                </span>
                {plan.priceNote && (
                  <span className="text-gray-500 text-sm font-sans">{plan.priceNote}</span>
                )}
              </div>
              <span className={`inline-flex items-center px-3 py-1 rounded-full border text-[11px] font-mono ${plan.badgeStyle}`}>
                {plan.badge}
              </span>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-white/5 mb-8"></div>

            {/* Features */}
            <ul className="space-y-4 flex-1 mb-8">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${plan.featured ? 'bg-purple-500/20' : 'bg-white/5'}`}>
                    <Check size={10} className={plan.featured ? 'text-purple-300' : 'text-gray-400'} />
                  </div>
                  <span className="text-gray-400 text-sm font-sans">{f}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            {plan.cta ? (
              <button className="w-full mt-auto bg-purple-600 hover:bg-purple-500 active:scale-[0.98] text-white px-6 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-purple-900/40 cursor-pointer">
                {plan.cta}
                <ArrowRight size={15} />
              </button>
            ) : (
              <div className="w-full mt-auto border border-white/8 rounded-xl px-6 py-3.5 text-center text-sm text-gray-600 font-sans">
                Notify me at launch
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
