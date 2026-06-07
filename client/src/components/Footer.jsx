import React, { useState, useEffect } from 'react';
import { ArrowRight, Check, Loader2, Share2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'
  const [position, setPosition] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    const savedEmail = localStorage.getItem('phazeit_waitlist_email');
    const savedPosition = localStorage.getItem('phazeit_waitlist_position');
    if (savedEmail && savedPosition) {
      setEmail(savedEmail);
      setPosition(parseInt(savedPosition, 10));
      setStatus('success');
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus('submitting');
    setError('');

    if (supabase) {
      try {
        // Insert email into 'waitlist' table and return the inserted row to get the actual ID/position
        const { data, error: dbError } = await supabase
          .from('waitlist')
          .insert([{ email: email }])
          .select();

        if (dbError) {
          // Check for unique constraint violation (email already exists in waitlist)
          if (dbError.code === '23505') {
            setError('This email is already registered on the waitlist!');
          } else {
            setError(dbError.message || 'Database insert failed.');
          }
          setStatus('idle');
          return;
        }

        if (data && data.length > 0) {
          const waitlistId = data[0].id; // The auto-incremented database ID
          localStorage.setItem('phazeit_waitlist_email', email);
          localStorage.setItem('phazeit_waitlist_position', waitlistId.toString());
          setPosition(waitlistId);
          setStatus('success');
        } else {
          // If insert succeeded but no select data returned, get count to estimate
          const { count } = await supabase
            .from('waitlist')
            .select('*', { count: 'exact', head: true });
          
          const waitlistId = count || (Math.floor(Math.random() * 1200) + 342);
          localStorage.setItem('phazeit_waitlist_email', email);
          localStorage.setItem('phazeit_waitlist_position', waitlistId.toString());
          setPosition(waitlistId);
          setStatus('success');
        }
      } catch (err) {
        setError('Connection to database failed. Please try again.');
        setStatus('idle');
      }
    } else {
      // Fallback/Demo mode when Supabase is not configured
      setTimeout(() => {
        const randomPosition = Math.floor(Math.random() * 1200) + 342;
        localStorage.setItem('phazeit_waitlist_email', email);
        localStorage.setItem('phazeit_waitlist_position', randomPosition.toString());
        setPosition(randomPosition);
        setStatus('success');
        console.warn('Supabase credentials are not configured in .env. Simulating submission.');
      }, 1200);
    }
  };

  const handleReset = () => {
    localStorage.removeItem('phazeit_waitlist_email');
    localStorage.removeItem('phazeit_waitlist_position');
    setEmail('');
    setStatus('idle');
    setError('');
  };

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

        {status === 'success' ? (
          <div className="max-w-md mx-auto p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md text-center transition-all duration-500 relative overflow-hidden">
            {/* Ambient light inside card */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-purple-500/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                <Check size={22} className="stroke-[2.5]" />
              </div>
              
              <h3 className="text-xl font-medium text-white mb-2 font-serif">You're on the list!</h3>
              <p className="text-sm text-gray-400 mb-4 font-sans max-w-sm">
                We've reserved your spot. Early access details will be sent to <span className="text-white font-medium">{email}</span>.
              </p>
              
              <div className="inline-flex flex-col items-center gap-1 bg-white/[0.03] border border-white/[0.05] rounded-xl px-5 py-2.5 mb-6">
                <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Waitlist Position</span>
                <span className="text-lg font-mono font-semibold text-purple-400">#{position}</span>
              </div>
              
              <div className="flex gap-3 w-full">
                <button
                  onClick={handleReset}
                  className="flex-1 bg-white/[0.03] hover:bg-white/[0.06] text-gray-300 hover:text-white border border-white/[0.08] px-4 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer"
                >
                  Change Email
                </button>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('Just joined the waitlist for Phazeit - the placement-driven project management platform for colleges! 🚀 Check it out: https://phazeit.com')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-purple-900/20 cursor-pointer"
                >
                  <Share2 size={13} /> Share on X
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <form className="flex flex-col sm:flex-row gap-2.5" onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className="flex-1 bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all font-sans"
                required
                disabled={status === 'submitting'}
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="bg-purple-600 hover:bg-purple-500 active:scale-[0.98] text-white px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-70 disabled:pointer-events-none"
              >
                {status === 'submitting' ? (
                  <>
                    Joining... <Loader2 size={15} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Join Waitlist <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>
            {error && (
              <p className="text-red-400 text-xs mt-2.5 font-sans text-center animate-in fade-in slide-in-from-top-1 duration-200">
                {error}
              </p>
            )}
          </div>
        )}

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
