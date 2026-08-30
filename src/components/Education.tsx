import React, { useRef } from 'react';
import { EDUCATION } from '../data';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".edu-card", {
      x: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });

    gsap.fromTo(".timeline-line", 
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        transformOrigin: "top",
        scrollTrigger: {
          trigger: ".timeline-container",
          start: "top 50%",
          end: "bottom 50%",
          scrub: 1
        }
      }
    );

    gsap.from(".timeline-dot", {
      scale: 0,
      opacity: 0,
      stagger: 0.5,
      ease: "back.out(2)",
      scrollTrigger: {
        trigger: ".timeline-container",
        start: "top 50%",
        end: "bottom 50%",
        scrub: 1
      }
    });

  }, { scope: containerRef });

  return (
    <section id="education" ref={containerRef} className="py-24 px-6 max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-16 text-center">Education</h2>
      <div className="timeline-container relative flex flex-col gap-6 pl-8 md:pl-0">
        
        {/* Timeline drawing line (desktop center, mobile left) */}
        <div className="absolute top-0 bottom-0 left-0 md:left-1/2 md:-translate-x-1/2 w-px bg-white/10 z-0">
          <div className="timeline-line absolute top-0 left-0 w-full h-full bg-white origin-top z-10"></div>
        </div>

        {EDUCATION.map((edu, idx) => (
          <div 
            key={edu.id}
            className={`edu-card relative flex flex-col md:flex-row justify-between gap-4 p-8 rounded-[2rem] bg-zinc-900/80 backdrop-blur-md border border-white/5 hover:border-white/20 hover:bg-zinc-900 transition-colors w-full md:w-[calc(50%-2rem)] z-20 ${idx % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}
          >
            {/* Timeline Dot */}
            <div className={`timeline-dot absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white shadow-[0_0_15px_#fff] z-30 hidden md:block ${idx % 2 === 0 ? '-right-[2.1rem]' : '-left-[2.1rem]'}`}></div>
            <div className="timeline-dot absolute top-1/2 -translate-y-1/2 -left-[2.1rem] w-4 h-4 rounded-full bg-white shadow-[0_0_15px_#fff] z-30 md:hidden"></div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
              <p className="text-lg text-zinc-400">{edu.institution}</p>
              <p className="text-sm text-zinc-500 mt-1">{edu.location}</p>
            </div>
            <div className="md:text-right flex flex-col justify-between">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-mono text-zinc-300 w-fit md:ml-auto">
                {edu.period}
              </span>
              <span className="text-xl font-bold text-white mt-4 md:mt-0">{edu.score}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
