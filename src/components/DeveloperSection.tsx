import React, { useRef } from 'react';
import { Github, Code2, GitMerge } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export default function DeveloperSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(boxRef.current, {
      scale: 0.9,
      opacity: 0.5,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        end: "center 50%",
        scrub: true
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 px-6 max-w-7xl mx-auto">
      <div ref={boxRef} className="bg-zinc-900 rounded-[3rem] p-8 md:p-16 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative">
        <div className="absolute -right-20 -top-20 opacity-5 pointer-events-none">
           <Github className="w-96 h-96" />
        </div>
        
        <div className="max-w-xl relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tighter">Code & Builds</h2>
          <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
            Check out my GitHub to see my latest experiments, open-source contributions, and the code behind my projects.
          </p>
          <a 
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform"
          >
            <Github className="w-5 h-5" />
            @Valverde-8
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full md:w-auto relative z-10">
          <div className="bg-black/50 p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center gap-4">
            <Code2 className="w-8 h-8 text-white" />
            <span className="text-zinc-300 font-medium text-sm">Software Dev</span>
          </div>
          <div className="bg-black/50 p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center gap-4">
            <GitMerge className="w-8 h-8 text-white" />
            <span className="text-zinc-300 font-medium text-sm">IoT Systems</span>
          </div>
        </div>
      </div>
    </section>
  );
}
