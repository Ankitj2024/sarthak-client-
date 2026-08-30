import React, { useRef } from 'react';
import { PERSONAL_INFO } from '../data';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".contact-elem", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
      }
    });
    gsap.to(".big-text", {
      scale: 1.2,
      y: -20,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });
  }, { scope: containerRef });

  return (
    <section id="contact" ref={containerRef} className="py-32 px-6 max-w-7xl mx-auto text-center relative overflow-hidden">
      <div className="flex flex-col items-center relative z-10">
        <h2 className="contact-elem big-text text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter text-white mb-8 origin-bottom">
          LET'S TALK
        </h2>
        <p className="contact-elem text-xl md:text-2xl text-zinc-400 max-w-2xl mb-12">
          Interested in collaborating or have an opportunity? Drop me a line and let's build something great.
        </p>
        <a 
          href={`mailto:${PERSONAL_INFO.email}`}
          className="contact-elem text-2xl md:text-4xl font-medium text-white hover:text-zinc-300 underline underline-offset-8 decoration-white/20 hover:decoration-white transition-all"
        >
          {PERSONAL_INFO.email}
        </a>
      </div>
    </section>
  );
}
