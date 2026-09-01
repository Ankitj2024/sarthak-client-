import React, { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import DeveloperSection from './components/DeveloperSection';
import Contact from './components/Contact';
import Footer from './components/Footer';



export default function App() {
  const bgRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans selection:bg-white selection:text-black pb-24 md:pb-0 relative">
      
      {/* Animated Background Design */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#050505]">
        {/* Radial glow for elegance */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100vw] h-[100vh] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04)_0%,transparent_60%)]"></div>
        
        {/* Subtle dot pattern for artistic grid */}
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.03) 1px, transparent 0)', backgroundSize: '48px 48px' }}></div>
        
        {/* Artistic soft light sweeps */}
        <div className="absolute top-1/4 -left-64 w-96 h-96 bg-zinc-500/5 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-zinc-500/5 rounded-full blur-[120px] mix-blend-screen"></div>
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
            <Certifications />
            <DeveloperSection />
            <Contact />
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}
