import React from 'react';
import { ArrowRight } from 'lucide-react';
import PixelBlast from './PixelBlast';

const Hero = () => {
  return (
    <section
      id="top"
      aria-label="Phazeit overview"
      className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center text-center px-6"
    >
      <div className="absolute inset-0 opacity-20 z-0">
        <PixelBlast
          variant="square"
          pixelSize={4}
          color="#a855f7"
          patternScale={5}
          patternDensity={0.8}
          pixelSizeJitter={0}
          enableRipples
          rippleSpeed={0.4}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          liquid={false}
          liquidStrength={0.12}
          liquidRadius={1.2}
          liquidWobbleSpeed={5}
          speed={0.5}
          edgeFade={0.25}
          transparent
        />
      </div>
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-purple-700/20 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="relative z-10 max-w-3xl mx-auto">

        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-xs uppercase tracking-[0.2em] mb-6 shadow-[0_0_20px_rgba(168,85,247,0.15)] animate-glow">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
          </span>
          Coming Soon 2026
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-[72px] font-serif font-medium text-white mb-6 leading-[1.05] tracking-tight">
          Track. Contribute.{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400 italic block md:inline">
            Get Recognized.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-base md:text-medium text-gray-400 mb-5 max-w-6xl mx-auto font-sans leading-relaxed">
          Phazeit is the project management and contribution-tracking platform built for colleges. One system where students grow, faculty evaluate fairly, and recruiters discover real talent.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScptysKIsyNVYpdWUc88E_l9yFVahO4GuITx2defaJscXC11w/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-purple-600 hover:bg-purple-500 active:scale-[0.98] text-white px-7 py-3.5 rounded-full text-sm font-medium transition-all duration-200 shadow-lg shadow-purple-900/40 hover:shadow-purple-900/60 flex items-center justify-center gap-2 group cursor-pointer"
          >
            Join Waitlist
            <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
          {/* <button className="w-full sm:w-auto bg-white/[0.04] hover:bg-white/[0.08] active:scale-[0.98] text-white border border-white/[0.08] px-7 py-3.5 rounded-full text-sm font-medium transition-all duration-200">
            Request Demo
          </button> */}
        </div>

        <p className="mt-6 text-xs text-gray-300 font-sans tracking-wide">
          No credit card &nbsp;·&nbsp; No spam &nbsp;·&nbsp; Be first when we launch
        </p>
      </div>
    </section>
  );
};

export default Hero;
