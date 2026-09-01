import React, { useState, useEffect } from 'react';
import { Home, User, Briefcase, Code2, GraduationCap, Mail, Award } from "lucide-react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "skills", "education", "certifications", "contact"];
      let current = "home";
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 300) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home', icon: Home },
    { name: 'About', href: '#about', id: 'about', icon: User },
    { name: 'Projects', href: '#projects', id: 'projects', icon: Briefcase },
    { name: 'Skills', href: '#skills', id: 'skills', icon: Code2 },
    { name: 'Education', href: '#education', id: 'education', icon: GraduationCap },
    { name: 'Certifications', href: '#certifications', id: 'certifications', icon: Award },
    { name: 'Contact', href: '#contact', id: 'contact', icon: Mail },
  ];

  return (
    <div 
      className="fixed bottom-6 md:bottom-auto md:top-8 left-1/2 -translate-x-1/2 z-50 w-[90%] md:w-auto"
    >
      <nav className="bg-zinc-900/80 backdrop-blur-2xl border border-white/10 rounded-full p-1.5 flex items-center justify-between md:justify-center gap-1 shadow-[0_0_40px_-10px_rgba(0,0,0,0.8)] overflow-x-auto no-scrollbar">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = activeSection === link.id;
          return (
            <a 
              key={link.name}
              href={link.href} 
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all text-sm font-medium whitespace-nowrap
                ${isActive ? 'bg-white text-black' : 'text-zinc-400 hover:text-white hover:bg-white/10'}
              `}
            >
              <Icon className="w-4 h-4 md:hidden" />
              <span className="hidden md:block">{link.name}</span>
            </a>
          )
        })}
      </nav>
    </div>
  );
}
