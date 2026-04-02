"use client"

import { useRef, useLayoutEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const technologies = [
  { name: "Next.js", icon: "N" },
  { name: "Supabase", icon: "S" },
  { name: "Framer", icon: "F" },
  { name: "Tailwind", icon: "T" },
  { name: "React", icon: "R" },
  { name: "Python", icon: "Py" },
  { name: "Figma", icon: "Fi" },
  { name: "TypeScript", icon: "TS" },
]

function TechItem({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="flex items-center gap-4 px-8 py-4 group cursor-default">
      <span className="text-2xl text-white/30 group-hover:text-cyan-400 transition-colors duration-300 font-mono font-bold">
        {icon}
      </span>
      <span className="text-xl sm:text-2xl font-medium text-white/40 whitespace-nowrap tracking-wide group-hover:text-white/80 transition-colors duration-300">
        {name}
      </span>
      {/* Separator dot */}
      <span className="w-1.5 h-1.5 rounded-full bg-white/20 ml-4 group-hover:bg-cyan-400/50 transition-colors duration-300" />
    </div>
  )
}

export function TechMarquee() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Label slide in from left
      gsap.from(labelRef.current, {
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      // Marquee fade up
      gsap.from(marqueeRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="tech" className="relative py-16 sm:py-24 overflow-hidden">
      {/* Section Label */}
      <div 
        ref={labelRef}
        className="max-w-7xl mx-auto px-6 mb-8"
      >
        <span className="text-sm font-mono text-purple-400 tracking-widest uppercase inline-block">
          Tech Stack
        </span>
      </div>

      {/* Marquee Container */}
      <div 
        ref={marqueeRef}
        className="relative"
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030303] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030303] to-transparent z-10 pointer-events-none" />

        {/* Top border with gradient */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        {/* Bottom border with gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Scrolling content */}
        <div className="flex overflow-hidden">
          <div 
            className="flex shrink-0 animate-marquee"
          >
            {/* Double the items for seamless loop */}
            {[...technologies, ...technologies].map((tech, i) => (
              <TechItem key={`${tech.name}-${i}`} name={tech.name} icon={tech.icon} />
            ))}
          </div>
          <div 
            className="flex shrink-0 animate-marquee"
          >
            {/* Double the items for seamless loop */}
            {[...technologies, ...technologies].map((tech, i) => (
              <TechItem key={`${tech.name}-dup-${i}`} name={tech.name} icon={tech.icon} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
