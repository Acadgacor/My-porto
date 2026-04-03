"use client"

import { useRef, useLayoutEffect } from "react"
import { ArrowUpRight, Cpu, ShoppingBag, Activity } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface Project {
  title: string
  subtitle: string
  description: string
  icon: React.ReactNode
  tags: string[]
  size: "large" | "medium"
  accentColor: "cyan" | "purple" | "mixed"
}

const projects: Project[] = [
  {
    title: "AcadLabs",
    subtitle: "Multi-Model AI Engine",
    description:
      "A sophisticated AI platform enabling seamless switching between multiple language models. Built for researchers and developers who need flexibility and power.",
    icon: <Cpu className="w-6 h-6" />,
    tags: ["AI/ML", "Next.js", "Python", "LangChain"],
    size: "large",
    accentColor: "cyan",
  },
  {
    title: "Beaulytics",
    subtitle: "E-Commerce & AI Consultation",
    description:
      "AI-powered beauty consultation platform with personalized product recommendations and skin analysis.",
    icon: <ShoppingBag className="w-6 h-6" />,
    tags: ["E-Commerce", "AI", "React", "Supabase"],
    size: "medium",
    accentColor: "purple",
  },
  {
    title: "Early Warning System",
    subtitle: "Real-time Data Prototype",
    description:
      "Real-time monitoring and alert system for critical data anomalies with predictive analytics.",
    icon: <Activity className="w-6 h-6" />,
    tags: ["Real-time", "Data", "Python", "WebSocket"],
    size: "medium",
    accentColor: "mixed",
  },
]

// Magnetic Project Card with GSAP
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const iconRef = useRef<HTMLDivElement>(null)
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

  // Scroll-triggered animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state
      gsap.set(cardRef.current, { 
        opacity: 0, 
        y: 60,
        rotateX: -10 
      })

      // Scroll trigger animation
      gsap.to(cardRef.current, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.8,
        delay: index * 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          end: "top 50%",
          toggleActions: "play none none reverse",
        },
      })
    }, cardRef)

    return () => ctx.revert()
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

  const cardVariants = {
    hidden: { opacity: 0, y: 60, rotateX: -10 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={`
        group relative glass-panel rounded-2xl p-6 sm:p-8
        transition-colors duration-500 ease-out cursor-pointer
        ${borderHover[project.accentColor]}
        hover:bg-white/[0.04]
        ${project.size === "large" ? "col-span-1 md:col-span-2 row-span-2" : "col-span-1"}
      `}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Gradient overlay on hover */}
      <div
        className={`
          absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
          transition-opacity duration-500 pointer-events-none
          bg-gradient-to-br ${accentGradient[project.accentColor]}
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
              bg-gradient-to-br ${iconBg[project.accentColor]}
              border border-white/10
            `}
          >
            <span className="text-white/80">{project.icon}</span>
          </div>

          {/* Arrow link */}
          <a
            href="#"
            className="w-10 h-10 rounded-full glass-panel flex items-center justify-center
                     text-white/40 group-hover:text-white
                     transition-all duration-300
                     group-hover:bg-white/10"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </div>

        {/* Title & Subtitle */}
        <div className="mb-4">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm text-white/50 font-mono">{project.subtitle}</p>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-white/60 leading-relaxed flex-grow">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-mono text-white/50 
                       bg-white/5 rounded-full border border-white/10
                       transition-all duration-300 hover:bg-white/10 hover:text-white/70"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom accent line - appears on hover */}
        <div
          className={`
            absolute bottom-0 left-6 right-6 h-[2px] rounded-full
            transform scale-x-0 group-hover:scale-x-100
            transition-transform duration-500 origin-center
            ${project.accentColor === "cyan" ? "bg-gradient-to-r from-transparent via-cyan-500 to-transparent" : ""}
            ${project.accentColor === "purple" ? "bg-gradient-to-r from-transparent via-purple-500 to-transparent" : ""}
            ${project.accentColor === "mixed" ? "bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500" : ""}
          `}
        />
      </div>
    </div>
  )
}

export function WorkGrid() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  // Header scroll animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(headerRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      // Grid stagger animation is handled by individual cards
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="work" className="relative py-24 sm:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="mb-16">
          <span className="text-sm font-mono text-cyan-400 tracking-widest uppercase">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 tracking-tight">
            <span className="text-balance">Projects that push boundaries.</span>
          </h2>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
