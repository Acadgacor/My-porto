"use client"

import { useRef, useLayoutEffect } from "react"
import { ArrowUpRight, Code, Globe, Layout, Monitor } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import { type WebProject } from "../lib/data"
import { useLanguage } from "../lib/LanguageContext"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

function WebProjectCard({ project, index }: { project: WebProject; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const iconRef = useRef<HTMLDivElement>(null)
  
  // Decide colors based on index
  const accents = ["cyan", "purple", "mixed"] as const;
  const accentColor = accents[index % accents.length];

  const accentGradient = {
    cyan: "from-cyan-500/20 to-cyan-500/0",
    purple: "from-purple-500/20 to-purple-500/0",
    mixed: "from-cyan-500/20 via-purple-500/10 to-purple-500/20",
  }

  const borderHover = {
    cyan: "hover:border-cyan-500/50",
    purple: "hover:border-purple-500/50",
    mixed: "hover:border-cyan-500/30",
  }

  const iconBg = {
    cyan: "from-cyan-500/20 to-cyan-500/5",
    purple: "from-purple-500/20 to-purple-500/5",
    mixed: "from-cyan-500/20 to-purple-500/20",
  }
  
  const getIcon = () => {
    switch (index % 4) {
      case 0: return <Code className="w-6 h-6" />;
      case 1: return <Globe className="w-6 h-6" />;
      case 2: return <Monitor className="w-6 h-6" />;
      default: return <Layout className="w-6 h-6" />;
    }
  }

  // Scroll-triggered animation — staggered grid entrance
  useLayoutEffect(() => {
    const card = cardRef.current
    if (!card) return

    const mm = gsap.matchMedia()

    mm.add("(min-width: 768px)", () => {
      // Varied entrance: odd cards from right, even from left
      const fromX = index % 2 === 0 ? -40 : 40

      gsap.set(card, {
        opacity: 0,
        y: 60,
        x: fromX,
        rotateX: -8,
        scale: 0.95,
      })

      gsap.to(card, {
        opacity: 1,
        y: 0,
        x: 0,
        rotateX: 0,
        scale: 1,
        duration: 0.9,
        delay: index * 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "top 50%",
          toggleActions: "play none none reverse",
        },
      })

      // Shimmer on enter
      ScrollTrigger.create({
        trigger: card,
        start: "top 80%",
        onEnter: () => card.classList.add("shimmer-active"),
        onLeaveBack: () => card.classList.remove("shimmer-active"),
      })
    })

    mm.add("(max-width: 767px)", () => {
      gsap.set(card, { opacity: 0, y: 40 })
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: index * 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 92%",
          toggleActions: "play none none none",
        },
      })
    })

    return () => mm.revert()
  }, [index])

  // Magnetic hover effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !contentRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(cardRef.current, {
      rotateY: x * 0.02,
      rotateX: -y * 0.02,
      duration: 0.5,
      ease: "power2.out"
    })

    gsap.to(contentRef.current, {
      x: x * 0.02,
      y: y * 0.02,
      duration: 0.5,
      ease: "power2.out"
    })

    // Icon animation
    gsap.to(iconRef.current, {
      scale: 1.1,
      rotate: 5,
      duration: 0.3,
      ease: "back.out(1.7)"
    })
  }

  const handleMouseLeave = () => {
    if (!cardRef.current || !contentRef.current) return

    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.5)"
    })

    gsap.to(contentRef.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.5)"
    })

    gsap.to(iconRef.current, {
      scale: 1,
      rotate: 0,
      duration: 0.3,
      ease: "power2.out"
    })
  }

  const handleMouseEnter = () => {
    if (!cardRef.current) return

    gsap.to(cardRef.current, {
      y: -8,
      duration: 0.3,
      ease: "power2.out"
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={`
        group relative glass-panel rounded-2xl p-6 sm:p-8
        transition-colors duration-500 ease-out cursor-pointer shimmer-on-enter
        ${borderHover[accentColor]}
        hover:bg-white/[0.04]
        col-span-1
      `}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Gradient overlay on hover */}
      <div
        className={`
          absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
          transition-opacity duration-500 pointer-events-none
          bg-gradient-to-br ${accentGradient[accentColor]}
        `}
      />

      {/* Content */}
      <div ref={contentRef} className="relative z-10 h-full flex flex-col" style={{ transform: "translateZ(20px)" }}>
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          {/* Icon */}
          <div
            ref={iconRef}
            className={`
              w-12 h-12 rounded-xl flex items-center justify-center
              bg-gradient-to-br ${iconBg[accentColor]}
              border border-white/10 group-hover:shadow-[0_0_12px_rgba(6,182,212,0.1)]
              transition-shadow duration-300
            `}
          >
            <span className="text-white/80">{getIcon()}</span>
          </div>

          {/* Link Icons */}
          <div className="flex gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} source code`}
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center
                         text-white/40 hover:text-white
                         transition-all duration-300
                         hover:bg-white/10"
              >
                <Code className="w-4 h-4 transition-transform duration-300 hover:scale-110" />
              </a>
            )}
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${project.title} live site`}
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center
                         text-white/40 hover:text-white
                         transition-all duration-300
                         hover:bg-white/10"
              >
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 hover:rotate-45" />
              </a>
            ) : (
              <div
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center
                        text-white/40 group-hover:text-white
                        transition-all duration-300
                        group-hover:bg-white/10"
              >
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
              </div>
            )}
          </div>
        </div>

        {/* Title */}
        <div className="mb-4">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 tracking-tight">
            {project.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-white/60 leading-relaxed flex-grow">
          {project.description}
        </p>

        {/* Tags (Tech Stack) */}
        <div className="flex flex-wrap gap-2 mt-6">
          {project.techStack.map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 text-xs font-mono text-white/50 
                       bg-white/5 rounded-full border border-white/10
                       transition-all duration-300 hover:bg-white/10 hover:text-white/70"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bottom accent line - appears on hover */}
        <div
          className={`
            absolute bottom-0 left-6 right-6 h-[2px] rounded-full
            transform scale-x-0 group-hover:scale-x-100
            transition-transform duration-500 origin-center
            ${accentColor === "cyan" ? "bg-gradient-to-r from-transparent via-cyan-500 to-transparent" : ""}
            ${accentColor === "purple" ? "bg-gradient-to-r from-transparent via-purple-500 to-transparent" : ""}
            ${accentColor === "mixed" ? "bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500" : ""}
          `}
        />
      </div>
    </div>
  )
}

export function WebProjects() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const headerWordsRef = useRef<HTMLHeadingElement>(null)
  const { t } = useLanguage()

  // Header scroll animation — word by word
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add("(min-width: 768px)", () => {
        // Label
        const label = headerRef.current?.querySelector("span")
        if (label) {
          gsap.set(label, { opacity: 0, x: -30 })
          gsap.to(label, {
            opacity: 1, x: 0, duration: 0.6, ease: "power3.out",
            scrollTrigger: { trigger: headerRef.current, start: "top 85%", toggleActions: "play none none reverse" },
          })
        }

        // Title words
        if (headerWordsRef.current) {
          const words = headerWordsRef.current.querySelectorAll(".word-reveal")
          if (words.length > 0) {
            gsap.set(words, { opacity: 0, y: 40, rotateX: -30 })
            gsap.to(words, {
              opacity: 1, y: 0, rotateX: 0, stagger: 0.08, duration: 0.7, ease: "back.out(1.4)",
              scrollTrigger: { trigger: headerRef.current, start: "top 85%", toggleActions: "play none none reverse" },
            })
          }
        }
      })

      mm.add("(max-width: 767px)", () => {
        gsap.set(headerRef.current, { opacity: 0, y: 20 })
        gsap.to(headerRef.current, {
          opacity: 1, y: 0, duration: 0.5, ease: "power2.out",
          scrollTrigger: { trigger: headerRef.current, start: "top 92%", toggleActions: "play none none none" },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const titleWords = t.projects.title.split(" ").filter(Boolean)

  return (
    <section ref={sectionRef} id="web-projects" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        
        {/* Header Section */}
        <div ref={headerRef} className="mb-12 sm:mb-16">
          <span className="text-sm font-mono text-cyan-400 tracking-widest uppercase">
            {t.projects.subTitle}
          </span>
          <h2
            ref={headerWordsRef}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 tracking-tight"
            style={{ perspective: "600px" }}
          >
            <span className="text-balance">
              {titleWords.map((word, i) => (
                <span key={i} className="word-reveal inline-block mr-[0.3em]">
                  {word}
                </span>
              ))}
            </span>
          </h2>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {t.webProjects.map((project, index) => (
            <WebProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  )
}
