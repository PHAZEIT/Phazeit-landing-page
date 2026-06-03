import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Finally, something that captures what each student actually did. Our project review committees have wanted this for years.",
    author: "Dr. Karthik R.",
    role: "HoD, CSE",
    org: "Pilot College"
  },
  {
    quote: "I could shortlist candidates from a verified contribution log instead of a generic resume. Game-changing for campus hiring.",
    author: "Priya S.",
    role: "Talent Lead",
    org: "Lumen Labs"
  },
  {
    quote: "Less admin, more mentorship. Phase reviews mean I see effort early and step in when it matters.",
    author: "Prof. Manoj V.",
    role: "Faculty",
    org: "ECE Department"
  },
  {
    quote: "Recruiters can finally see what I built, not just what fits on a one-page resume.",
    author: "Aakash M.",
    role: "Final-year Student",
    org: ""
  },
  {
    quote: "Our placement cell ran the entire drive on Phazeit's pilot. Spreadsheets are not coming back.",
    author: "Lakshmi N.",
    role: "TPO",
    org: "Engineering College"
  },
  {
    quote: "The ability to track contributions in real-time has transformed how we manage capstone projects. It's seamless.",
    author: "Dr. Sarah J.",
    role: "Project Coordinator",
    org: "Tech University"
  }
];

const Testimonials = () => {
  return (
    <section className="py-32 relative px-6 max-w-6xl mx-auto overflow-hidden">

      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif font-medium text-white mb-5 tracking-tight">
          Pilot insights from those <span className="italic text-purple-400">closest to the work.</span>
        </h2>
        <p className="text-sm text-gray-500 max-w-md mx-auto font-sans leading-relaxed">
          We're pre-launch. These are direct quotes from faculty, recruiters and students in our pilot conversations.
        </p>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
        {testimonials.map((t, idx) => (
          <div key={idx} className="break-inside-avoid rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 hover:border-white/[0.12] transition-colors duration-300 group">
            <Quote className="text-purple-500/20 mb-4 group-hover:text-purple-500/40 transition-colors" size={24} />
            <p className="text-gray-300 font-sans text-sm leading-relaxed mb-6">
              "{t.quote}"
            </p>
            <div className="border-t border-white/[0.06] pt-4">
              <div className="text-white text-sm font-medium">{t.author}</div>
              <div className="text-[11px] text-gray-600 font-mono mt-1 flex flex-wrap gap-1 tracking-wide">
                <span>{t.role}</span>
                {t.org && (
                  <>
                    <span className="text-white/10">·</span>
                    <span>{t.org}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
