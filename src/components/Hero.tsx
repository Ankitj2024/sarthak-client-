import React, { useRef } from 'react';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".bento-card", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power4.out",
      delay: 0.2
    });

    gsap.to(containerRef.current, {
      scale: 0.9,
      opacity: 0,
      filter: "blur(10px)",
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "bottom bottom",
        end: "bottom top",
        scrub: true,
        pin: true,
        pinSpacing: false
      }
    });
  }, { scope: sectionRef });

  return (
    <section id="home" ref={sectionRef} className="pt-24 md:pt-32 pb-16 px-6 max-w-7xl mx-auto min-h-[100dvh] flex flex-col justify-center relative z-0">
      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[220px]">
        
        {/* Main Title Card */}
        <div className="col-span-1 md:col-span-3 row-span-2 relative z-10">
          <div 
            className="bento-card w-full h-full bg-zinc-900/50 backdrop-blur-md rounded-[2rem] p-8 md:p-12 border border-white/5 flex flex-col justify-between relative overflow-hidden group origin-center"
          >
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity duration-700">
              <Sparkles className="w-12 h-12 text-zinc-500" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-zinc-400 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                AVAILABLE FOR OPPORTUNITIES
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-bold tracking-tighter text-white leading-[0.9]">
                SARTHAK<br/>JHA.
              </h1>
            </div>
            <div className="mt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <p className="text-lg md:text-xl text-zinc-400 max-w-md leading-relaxed font-light">
                Computer Science student building ideas into real-world technology. Focused on software, IoT, and embedded systems.
              </p>
              <a href="#projects" className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-black rounded-full font-medium hover:scale-105 transition-transform shrink-0">
                View Projects <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Photo Card */}
        <div 
          className="bento-card col-span-1 md:col-span-1 row-span-1 md:row-span-2 bg-zinc-900/50 backdrop-blur-md rounded-[2rem] border border-white/5 overflow-hidden relative aspect-square md:aspect-auto z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop" 
            alt="Sarthak Jha" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
          />
        </div>

        {/* Info Card 1 */}
        <div 
          className="bento-card col-span-1 md:col-span-2 row-span-1 bg-blue-600 rounded-[2rem] p-8 border border-white/5 flex flex-col justify-center relative overflow-hidden"
        >
          <div className="absolute -right-10 -bottom-10 opacity-20 pointer-events-none">
            <MapPin className="w-40 h-40 text-black" />
          </div>
          <p className="text-blue-200 font-medium mb-1 relative z-10">Currently studying at</p>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">Lovely Professional Univ.</h3>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/20 rounded-full w-fit relative z-10">
            <span className="font-mono font-bold text-white">9.58 CGPA</span>
          </div>
        </div>

        {/* Info Card 2 */}
        <div 
          className="bento-card col-span-1 md:col-span-2 row-span-1 bg-zinc-900/50 backdrop-blur-md rounded-[2rem] p-8 border border-white/5 flex flex-col justify-center"
        >
          <p className="text-zinc-500 font-medium mb-4">Core Stack</p>
          <div className="flex flex-wrap gap-2">
            {['C++', 'Python', 'C', 'JavaScript', 'Arduino', 'ESP32'].map((tech) => (
              <span key={tech} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-zinc-300 text-sm font-medium">
                {tech}
              </span>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
