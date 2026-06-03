import React, { useEffect, useRef, useState } from 'react';

const TimelineStep = ({ step, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div 
      ref={ref} 
      className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-0 group transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${step.align === 'right' ? 'md:flex-row-reverse' : ''}`}
    >
      
      {/* Timeline Node */}
      <div className="absolute left-[28px] md:left-1/2 w-8 h-8 rounded-full bg-black border border-white/10 -translate-x-1/2 z-10 flex items-center justify-center transition-all duration-500 group-hover:border-purple-500 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]">
        <div className={`w-2 h-2 rounded-full transition-colors duration-700 group-hover:shadow-[0_0_10px_rgba(168,85,247,1)] ${isVisible ? 'bg-purple-400/40 group-hover:bg-purple-400' : 'bg-white/10'}`}></div>
      </div>
      
      {/* Content */}
      <div className={`pl-16 md:pl-0 md:w-1/2 ${step.align === 'left' ? 'md:pr-20 text-left md:text-right' : 'md:pl-20 text-left'}`}>
        <div className="relative">
          <div className={`absolute top-1/2 -translate-y-1/2 w-full h-full bg-purple-500/0 group-hover:bg-purple-500/5 blur-3xl transition-colors duration-500 -z-10 ${step.align === 'left' ? 'right-0' : 'left-0'}`}></div>
          
          <div className={`font-mono text-6xl font-bold text-white/18 mb-2 group-hover:text-purple-500/20 transition-colors duration-500 tracking-tighter ${step.align === 'left' ? 'md:text-right text-left' : 'text-left'}`}>
            {step.num}
          </div>
          <h3 className="text-2xl font-serif font-medium text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">
            {step.title}
          </h3>
          <p className="text-gray-400 text-base leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
            {step.desc}
          </p>
        </div>
      </div>

      {/* Empty spacer for flex layout */}
      <div className="hidden md:block md:w-1/2"></div>
    </div>
  );
};

const Workflow = () => {
  const steps = [
    {
      num: "01",
      title: "Create project phases",
      desc: "Faculty or team leads scope projects into ordered phases with clear deliverables and ownership.",
      align: "left"
    },
    {
      num: "02",
      title: "Track student contributions",
      desc: "Every commit, task, review and discussion is logged against the right contributor - automatically.",
      align: "right"
    },
    {
      num: "03",
      title: "Faculty review & evaluate",
      desc: "Continuous, rubric-based feedback at every phase - not a single high-stakes demo day.",
      align: "left"
    },
    {
      num: "04",
      title: "Recruiters discover talent",
      desc: "Verified profiles surface to recruiters by skill, depth and ownership - straight from the source.",
      align: "right"
    }
  ];

  return (
    <section id="how-it-works" className="py-32 relative px-6 max-w-5xl mx-auto overflow-hidden">
      
      <div className="text-center mb-24 relative z-10">
        <h2 className="text-4xl md:text-6xl font-serif font-medium text-white mb-6 tracking-tight">
          From scope to <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">offer letter.</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-sans leading-relaxed">
          A continuous loop that captures real work - and turns it into recognition.
        </p>
      </div>

      <div className="relative z-10">
        {/* Animated Central timeline line */}
        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 md:-translate-x-1/2 rounded-full overflow-hidden">
          <div className="w-full h-1/2 bg-gradient-to-b from-transparent via-purple-500 to-transparent animate-[float_4s_ease-in-out_infinite] opacity-50"></div>
        </div>

        <div className="space-y-16 md:space-y-32">
          {steps.map((step, index) => (
            <TimelineStep key={index} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
