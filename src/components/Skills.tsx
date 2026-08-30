import React, { useRef } from 'react';
import { SKILL_CATEGORIES } from '../data';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { 
  SiCplusplus,
  SiPython,
  SiC,
  SiJavascript,
  SiArduino,
  SiEspressif,
  SiGit,
  SiGithub
} from 'react-icons/si';
import { IoLogoTableau } from 'react-icons/io5';
import { DiMsqlServer } from 'react-icons/di';
import { 
  Lightbulb, 
  Users, 
  RefreshCcw, 
  Layers, 
  BookOpen 
} from 'lucide-react';

const getIconForSkill = (skillName: string) => {
  const iconProps: any = { className: "w-6 h-6" };
  switch (skillName) {
    case 'C++': return <SiCplusplus {...iconProps} />;
    case 'Python': return <SiPython {...iconProps} />;
    case 'C': return <SiC {...iconProps} />;
    case 'JavaScript': return <SiJavascript {...iconProps} />;
    case 'Tableau': return <IoLogoTableau {...iconProps} />;
    case 'Arduino': return <SiArduino {...iconProps} />;
    case 'ESP32': return <SiEspressif {...iconProps} />;
    case 'MS SQL Server': return <DiMsqlServer {...iconProps} />;
    case 'Git': return <SiGit {...iconProps} />;
    case 'GitHub': return <SiGithub {...iconProps} />;
    case 'Problem Solving': return <Lightbulb className="w-6 h-6" />;
    case 'Team Player': return <Users className="w-6 h-6" />;
    case 'Adaptability': return <RefreshCcw className="w-6 h-6" />;
    case 'Multitasking': return <Layers className="w-6 h-6" />;
    case 'Continuous Learning': return <BookOpen className="w-6 h-6" />;
    default: return <SiCplusplus {...iconProps} />;
  }
};

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Animations removed
  }, { scope: containerRef });

  return (
    <section id="skills" ref={containerRef} className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-3 gap-12 border-y border-white/10 py-16">
        {SKILL_CATEGORIES.map((category) => (
          <div 
            key={category.title}
            className="skill-col relative"
          >
            <h3 className="text-sm font-mono text-zinc-500 uppercase tracking-widest mb-8 font-semibold inline-block relative">
              {category.title}
              <div className="absolute -bottom-2 left-0 h-px bg-white/30 w-full skill-progress"></div>
            </h3>
            <div className="flex flex-col gap-6">
              {category.skills.map(skill => (
                <div key={skill.name} className="skill-item group flex gap-4 items-start border-b border-white/5 pb-4 last:border-0 hover:pl-2 transition-all duration-300">
                  <div className="skill-icon-container p-2 rounded-lg bg-white/5 text-zinc-400 group-hover:bg-white/10 group-hover:text-white transition-all duration-300 origin-center">
                    {getIconForSkill(skill.name)}
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xl font-medium text-white">{skill.name}</span>
                    <span className="text-sm text-zinc-400">{skill.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
