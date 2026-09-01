import React from 'react';
import { CERTIFICATIONS } from '../data';
import { Award, ExternalLink } from 'lucide-react';

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-16 pt-12">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white whitespace-nowrap">Certifications</h2>
        <div className="hidden md:block h-px flex-1 bg-white/10"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATIONS.map((cert, index) => {
          const content = (
            <div className="bg-zinc-900 border border-white/5 p-8 rounded-[2rem] hover:bg-zinc-800/50 transition-colors flex flex-col h-full group relative">
              {cert.link && cert.link !== "#" && (
                <div className="absolute top-8 right-8">
                  <ExternalLink className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />
                </div>
              )}
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 shrink-0 group-hover:bg-white group-hover:text-black transition-colors">
                <Award className="w-6 h-6 text-zinc-400 group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{cert.title}</h3>
              <p className="text-zinc-400 mb-6">{cert.issuer}</p>
              <div className="mt-auto pt-6 border-t border-white/5">
                <p className="text-sm font-mono text-zinc-500">{cert.date}</p>
              </div>
            </div>
          );

          return cert.link && cert.link !== "#" ? (
            <a key={index} href={cert.link} target="_blank" rel="noopener noreferrer" className="block outline-none">
              {content}
            </a>
          ) : (
            <div key={index}>{content}</div>
          );
        })}
      </div>
    </section>
  );
}
