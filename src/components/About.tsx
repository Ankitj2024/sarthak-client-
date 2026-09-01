import React, { useRef } from 'react';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  return (
    <section id="about" ref={containerRef} className="min-h-[100dvh] w-full px-6 max-w-5xl mx-auto pt-40 md:pt-56 pb-24">
      <div className="w-full">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium leading-tight md:leading-tight lg:leading-tight text-zinc-400 tracking-tight flex flex-wrap gap-x-3 gap-y-2">
        <span className="reveal-text">I'm</span>
        <span className="reveal-text">a</span>
        <span className="reveal-text">Computer</span>
        <span className="reveal-text">Science</span>
        <span className="reveal-text">student</span>
        <span className="reveal-text">with</span>
        <span className="reveal-text">a</span>
        <span className="reveal-text">strong</span>
        <span className="reveal-text">interest</span>
        <span className="reveal-text">in</span>
        <span className="reveal-text text-white font-bold">software development,</span>
        <span className="reveal-text text-white font-bold">embedded systems,</span>
        <span className="reveal-text text-white font-bold">IoT,</span>
        <span className="reveal-text">and</span>
        <span className="reveal-text">building</span>
        <span className="reveal-text">practical</span>
        <span className="reveal-text">technology</span>
        <span className="reveal-text">solutions.</span>
        <span className="w-full h-4"></span>
        <span className="reveal-text">I</span>
        <span className="reveal-text">enjoy</span>
        <span className="reveal-text">turning</span>
        <span className="reveal-text">ideas</span>
        <span className="reveal-text">into</span>
        <span className="reveal-text">working</span>
        <span className="reveal-text">systems</span>
        <span className="reveal-text">by</span>
        <span className="reveal-text">combining</span>
        <span className="reveal-text text-white font-bold">programming,</span>
        <span className="reveal-text text-white font-bold">hardware,</span>
        <span className="reveal-text">and</span>
        <span className="reveal-text text-white font-bold">user-focused design.</span>
      </h2>
      </div>
    </section>
  );
}
