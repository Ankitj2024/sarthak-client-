import React, { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import DeveloperSection from './components/DeveloperSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  useGSAP(() => {
    // Subtle background animation
    gsap.to(bgRef.current, {
      y: "-50%",
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom top",
        scrub: 1
      }
    });
  });

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans selection:bg-white selection:text-black pb-24 md:pb-0 relative">
      
      {/* Animated Background Design */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div ref={bgRef} className="absolute top-0 left-0 w-full h-[200vh]">
          {/* Subtle Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_30%,#000_10%,transparent_100%)]"></div>
          {/* Glowing Orbs */}
          <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px]"></div>
          <div className="absolute top-[40%] right-[10%] w-[600px] h-[600px] bg-emerald-900/10 rounded-full blur-[150px]"></div>
          <div className="absolute bottom-[20%] left-[30%] w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[120px]"></div>
        </div>
        {/* Grain Overlay */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          
          {/* Cover Layer: This container slides up and covers the hero section */}
          <div className="relative z-20 bg-[#09090b]/80 backdrop-blur-3xl rounded-t-[3rem] border-t border-white/5 shadow-[0_-30px_50px_rgba(0,0,0,0.5)] pt-12">
            <About />
            <Projects />
            <Skills />
            <Education />
            <DeveloperSection />
            <Contact />
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}
