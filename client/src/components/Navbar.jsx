import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 top-0 transition-all duration-500 ${scrolled ? 'bg-black/20 backdrop-blur-xl border-b border-white/[0.06]' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <img src="/Phazeit_logo.png" alt="Phazeit Logo" className="w-8 h-8 object-contain transition-transform group-hover:scale-105" />
          <img src="/PHAZEIT.png" alt="Phazeit" className="h-[12px] object-contain opacity-90 transition-opacity group-hover:opacity-100" />
        </a>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-7 text-[13px] font-sans text-gray-500">
          {['Features', 'How it works', 'Use cases', 'Pricing'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="hover:text-white transition-colors duration-200"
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
          <button onClick={() => document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })} className="bg-purple-600 hover:bg-purple-500 active:scale-95 text-white text-[13px] font-sans px-5 py-2 rounded-full font-medium transition-all duration-200 shadow-lg shadow-purple-900/30 cursor-pointer">
            Join Waitlist
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
