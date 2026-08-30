import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { ArrowUpRight, X } from 'lucide-react';
import { Project } from '../types';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const images = [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop"
  ];

  useGSAP(() => {
    const cards = gsap.utils.toArray('.project-card');
    cards.forEach((card: any) => {
      // Create a single smooth timeline for the entire scroll journey of the card
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top bottom", // Starts when top of card hits bottom of viewport
          end: "bottom top",   // Ends when bottom of card hits top of viewport
          scrub: 1.5,          // 1.5s smoothing (inertia) makes it buttery smooth
        }
      });

      // Animate in (scale up) for the first half, animate out (scale down) for the second half
      tl.fromTo(card,
        { scale: 0.85, opacity: 0.4 },
        {
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          duration: 1
        }
      ).to(card, {
        scale: 0.85,
        opacity: 0.4,
        ease: "power2.in",
        duration: 1
      });
      
      // Parallax on image inside the card, matched with the same smooth scrub
      const img = card.querySelector('img');
      gsap.fromTo(img,
        { scale: 1.25, y: -40 },
        {
          scale: 1,
          y: 40,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5
          }
        }
      );
    });
    gsap.to('.marquee-text', {
      xPercent: -20,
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
    <section id="projects" ref={containerRef} className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none opacity-5 z-0 select-none">
        <h2 className="marquee-text text-[15vw] font-black text-white whitespace-nowrap tracking-tighter leading-none">
          SELECTED WORKS — SELECTED WORKS — SELECTED WORKS
        </h2>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-4 mb-16 pt-12">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white whitespace-nowrap">Selected Works</h2>
        <div className="hidden md:block h-px flex-1 bg-white/10"></div>
      </div>

      <div className="flex flex-col gap-8">
        {PROJECTS.map((project, index) => (
          <div 
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="project-card group relative rounded-[2rem] overflow-hidden bg-zinc-900 border border-white/5 aspect-[4/5] md:aspect-[21/9] cursor-pointer"
          >
            <img 
              src={images[index]} 
              alt={project.title} 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6 md:p-12">
              <div className="flex items-end justify-between gap-6">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-medium text-white border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">{project.title}</h3>
                  <p className="text-zinc-300 md:text-lg leading-relaxed max-w-2xl hidden md:block">
                    {project.description}
                  </p>
                </div>
                <button className="hidden md:flex w-16 h-16 rounded-full bg-white text-black items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-8 h-8" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ opacity: 0, y: "100%", scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: "100%", scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-x-0 bottom-0 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full md:w-[90vw] md:max-w-4xl h-[85vh] md:h-[80vh] bg-[#09090b] border-t md:border border-white/10 md:rounded-3xl z-[101] overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="flex justify-between items-center p-6 border-b border-white/5 bg-zinc-900/50">
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-light text-zinc-500">{selectedProject.id}</span>
                  <h3 className="text-xl font-bold text-white truncate">{selectedProject.title}</h3>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 md:p-10 no-scrollbar">
                <div className="grid md:grid-cols-3 gap-12">
                  <div className="md:col-span-2 space-y-12">
                    <section>
                      <h4 className="text-sm uppercase tracking-widest text-zinc-500 mb-4 font-semibold">Overview</h4>
                      <p className="text-zinc-300 leading-relaxed text-lg">{selectedProject.overview}</p>
                    </section>
                    <section>
                      <h4 className="text-sm uppercase tracking-widest text-zinc-500 mb-4 font-semibold">The Problem</h4>
                      <p className="text-zinc-300 leading-relaxed text-lg">{selectedProject.problem}</p>
                    </section>
                    <section>
                      <h4 className="text-sm uppercase tracking-widest text-zinc-500 mb-4 font-semibold">The Solution</h4>
                      <p className="text-zinc-300 leading-relaxed text-lg">{selectedProject.solution}</p>
                    </section>
                    <section>
                      <h4 className="text-sm uppercase tracking-widest text-zinc-500 mb-4 font-semibold">Key Features</h4>
                      <ul className="list-disc pl-5 space-y-2 text-zinc-300 text-lg">
                        {selectedProject.keyFeatures.map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                      </ul>
                    </section>
                  </div>
                  
                  <div className="space-y-12">
                    <section>
                      <h4 className="text-sm uppercase tracking-widest text-zinc-500 mb-4 font-semibold">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.technologies.map((tech, i) => (
                          <span key={i} className="px-3 py-1.5 bg-zinc-900 border border-white/10 text-zinc-300 rounded-lg text-sm font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </section>
                    <section>
                      <h4 className="text-sm uppercase tracking-widest text-zinc-500 mb-4 font-semibold">What I Learned</h4>
                      <ul className="space-y-4">
                        {selectedProject.learnings.map((learning, i) => (
                          <li key={i} className="flex gap-3">
                            <div className="mt-2 w-1.5 h-1.5 rounded-full bg-white shrink-0"></div>
                            <span className="text-zinc-400 text-sm leading-relaxed">{learning}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
