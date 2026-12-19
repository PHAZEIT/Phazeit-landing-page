import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';

const LinkedinIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Footer = () => {

  return (
    <footer id="waitlist" className="relative border-t border-white/[0.06] bg-black pt-28 overflow-hidden mt-20">

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-purple-900/15 rounded-full blur-[120px] pointer-events-none"></div>

      {/* CTA Section */}
      <div className="max-w-2xl mx-auto px-6 mb-28 text-center relative z-10">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-xs uppercase tracking-[0.2em] mb-8 shadow-[0_0_20px_rgba(168,85,247,0.15)] animate-glow">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
          </span>
          Coming Soon 2026
        </div>
        <h2 className="text-3xl md:text-5xl font-serif font-medium text-white mb-5 tracking-tight">
          Be part of the future of <br/>
          <span className="italic text-purple-400">project evaluation.</span>
        </h2>
        <p className="text-base text-gray-500 mb-10 font-sans max-w-md mx-auto leading-relaxed">
          Join the waitlist. We'll reach out with early access, pilot invites, and founding-college rates.
        </p>

        <div className="max-w-md mx-auto flex justify-center">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScptysKIsyNVYpdWUc88E_l9yFVahO4GuITx2defaJscXC11w/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-purple-600 hover:bg-purple-500 active:scale-[0.98] text-white px-8 py-4 rounded-xl text-sm font-medium transition-all duration-200 shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 cursor-pointer"
          >
            Join Waitlist <ArrowRight size={15} />
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-5 mt-6 text-xs text-gray-600 font-mono tracking-wide">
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
            <a href="#top" aria-label="Phazeit Home" className="flex items-center gap-3 group mb-4">
              <img src="/Phazeit_logo.png" alt="Phazeit Logo" className="w-8 h-8 object-contain transition-transform group-hover:scale-105" />
              <img src="/PHAZEIT.png" alt="Phazeit" className="h-[12px] object-contain opacity-90 transition-opacity group-hover:opacity-100" />
            </a>
            <p className="text-sm text-gray-600 font-sans leading-relaxed max-w-[200px]">
              The placement driven project management platform built for colleges.
            </p>
          </div>

          {/* Links */}
          {[
            { title: "Products", links: [
              { href: "#our-products", text: "Our Products" },
              { href: "https://forms.phazeit.com/", text: "Nexoraforms", sameBrandSubdomain: true },
              { href: "https://elanly.phazeit.com/", text: "Elanly", sameBrandSubdomain: true },
              { href: "#features", text: "Features" },
              { href: "#why-us", text: "Why Us" },
              { href: "#how-it-works", text: "How it works" },
              { href: "#comparison", text: "Comparison" },
              { href: "#faq", text: "FAQ" },
            ]},
            { title: "Resources", links: [
              { href: "#about", text: "About Phazeit" },
              { href: "/sitemap.xml", text: "Sitemap" },
            ]},
            { title: "Connect", links: [
              { href: "mailto:phazeit.official@gmail.com", text: "phazeit.official@gmail.com", ariaLabel: "Email Phazeit", icon: <Mail size={14} aria-hidden="true" /> },
              { href: "https://www.linkedin.com/company/phazeit-bb75a33bb/", text: "PhazeIt", ariaLabel: "Phazeit on LinkedIn", icon: <LinkedinIcon aria-hidden="true" className="w-3.5 h-3.5" /> },
            ]},
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-mono text-gray-600 uppercase tracking-[0.15em] mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.text}>
                    <a
                      href={link.href}
                      aria-label={link.ariaLabel}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={
                        link.href.startsWith('http')
                          ? link.sameBrandSubdomain
                            ? 'noopener'
                            : 'noopener noreferrer'
                          : undefined
                      }
                      className="text-gray-500 hover:text-white text-sm font-sans transition-colors duration-200 inline-flex items-center gap-1.5"
                    >
                      {link.icon && link.icon}
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs font-sans text-gray-700">
          <p>© {new Date().getFullYear()} Phazeit</p>
          <p>Built for colleges, faculty & students.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
