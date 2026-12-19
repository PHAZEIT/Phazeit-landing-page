import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav aria-label="Primary navigation" className={`fixed w-full z-50 top-0 transition-all duration-500 ${scrolled ? 'bg-black/20 backdrop-blur-xl border-b border-white/[0.06]' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">

        {/* Logo */}
        <a href="#top" aria-label="Phazeit Home" className="flex items-center gap-3 group">
          <img src="/Phazeit_logo.png" alt="Phazeit Logo" className="w-8 h-8 object-contain transition-transform group-hover:scale-105" />
          <img src="/PHAZEIT.png" alt="Phazeit" className="h-[12px] object-contain opacity-90 transition-opacity group-hover:opacity-100" />
        </a>

        {/* Nav links */}
        <div className="hidden md:flex items-center md:gap-4 lg:gap-7 text-sm font-sans text-gray-500">
          {['Our Products', 'Features', 'Why Us', 'How it works', 'About', 'FAQ'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="hover:text-white transition-colors duration-200 whitespace-nowrap"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-3">
          {/* <button className="hidden sm:block text-gray-400 hover:text-white text-[13px] font-sans transition-colors px-3 py-1.5">
            Request Demo
          </button> */}
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScptysKIsyNVYpdWUc88E_l9yFVahO4GuITx2defaJscXC11w/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block bg-purple-600 hover:bg-purple-500 active:scale-95 text-white text-sm font-sans px-5 py-2 rounded-full font-medium transition-all duration-200 shadow-lg shadow-purple-900/30 cursor-pointer"
          >
            Join Waitlist
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-400 hover:text-white transition-colors cursor-pointer p-1"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      <div
        className={`md:hidden fixed top-18 left-0 w-full bg-black/95 backdrop-blur-2xl border-b border-white/[0.06] transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-5 text-sm font-sans text-gray-400">
          {['Our Products', 'Features', 'Why Us', 'How it works', 'About', 'FAQ'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setIsOpen(false)}
              className="hover:text-white transition-colors duration-200 py-1"
            >
              {item}
            </a>
          ))}
          <div className="pt-2 border-t border-white/[0.06]">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScptysKIsyNVYpdWUc88E_l9yFVahO4GuITx2defaJscXC11w/viewform"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full text-center bg-purple-600 hover:bg-purple-500 active:scale-95 text-white text-sm font-sans px-5 py-2.5 rounded-full font-medium transition-all duration-200 shadow-lg shadow-purple-900/30 cursor-pointer block"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
