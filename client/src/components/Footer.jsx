import React from 'react';
import { ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="waitlist" className="relative border-t border-white/[0.06] bg-black pt-28 overflow-hidden mt-20">

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-purple-900/15 rounded-full blur-[120px] pointer-events-none"></div>

      {/* CTA Section */}
      <div className="max-w-2xl mx-auto px-6 mb-28 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-serif font-medium text-white mb-5 tracking-tight">
          Be part of the future of <br/>
          <span className="italic text-purple-400">project evaluation.</span>
        </h2>
        <p className="text-base text-gray-500 mb-10 font-sans max-w-md mx-auto leading-relaxed">
          Join the waitlist. We'll reach out with early access, pilot invites, and founding-college rates.
        </p>

        <form className="flex flex-col sm:flex-row max-w-md mx-auto gap-2.5" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="you@college.edu"
            className="flex-1 bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all font-sans"
            required
          />
          <button type="submit" className="bg-purple-600 hover:bg-purple-500 active:scale-[0.98] text-white px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer">
            Join Waitlist <ArrowRight size={15} />
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-5 mt-6 text-[11px] text-gray-600 font-mono tracking-wide">
          <span>No credit card</span>
          <span className="text-white/10">·</span>
          <span>No spam</span>
          <span className="text-white/10">·</span>
          <span>Cancel anytime</span>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-6 pb-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-b border-white/[0.06] pb-12 mb-8">

          {/* Logo */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-3 group mb-4">
              <img src="/Phazeit_logo.png" alt="Phazeit Logo" className="w-8 h-8 object-contain transition-transform group-hover:scale-105" />
              <img src="/PHAZEIT.png" alt="Phazeit" className="h-[12px] object-contain opacity-90 transition-opacity group-hover:opacity-100" />
            </a>
            <p className="text-xs text-gray-600 font-sans leading-relaxed max-w-[200px]">
              The placement driven project management platform built for colleges.
            </p>
          </div>

          {/* Links */}
          {[
            { title: "Product", links: [
              { href: "#features", text: "Features" },
              { href: "#how-it-works", text: "How it works" },
              { href: "#use-cases", text: "Use cases" },
              { href: "#pricing", text: "Pricing" },
            ]},
            { title: "Company", links: [
              { href: "#", text: "About" },
              { href: "#", text: "Contact" },
              { href: "#", text: "Privacy Policy" },
              { href: "#", text: "Terms" },
            ]},
            { title: "Resources", links: [
              { href: "#", text: "Pilot program" },
              { href: "#", text: "For colleges" },
              { href: "#", text: "For recruiters" },
              { href: "#", text: "FAQ" },
            ]},
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-mono text-gray-600 uppercase tracking-[0.15em] mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.text}>
                    <a href={link.href} className="text-gray-500 hover:text-white text-sm font-sans transition-colors duration-200">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] font-sans text-gray-700">
          <p>© {new Date().getFullYear()} Phazeit</p>
          <p>Built for colleges, faculty & students.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
