"use client"

import { useRef, useLayoutEffect } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

// Magnetic Button Component with GSAP
interface MagneticButtonProps {
  href: string
  children: React.ReactNode
  variant?: "default" | "gradient"
}

function MagneticButton({ href, children, variant = "default" }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const contentRef = useRef<HTMLSpanElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!buttonRef.current || !contentRef.current) return
    
    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    
    gsap.to(buttonRef.current, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: "power2.out"
    })
    
    gsap.to(contentRef.current, {
      x: x * 0.1,
      y: y * 0.1,
      duration: 0.3,
      ease: "power2.out"
    })
  }

  const handleMouseLeave = () => {
    if (!buttonRef.current || !contentRef.current) return
    
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.3)"
    })
    
    gsap.to(contentRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.3)"
    })
  }

  const baseClasses = "relative inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 overflow-hidden"
  
  const variantClasses = {
    default: "glass-panel text-white hover:bg-white/10 border border-white/10 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]",
    gradient: "bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:opacity-90 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]"
  }

  return (
    <a
      ref={buttonRef}
      href={href}
      className={`${baseClasses} ${variantClasses[variant]}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <span ref={contentRef} className="relative z-10">
        {children}
      </span>
    </a>
  )
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLSpanElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  // Motion scroll transforms
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })

  const textY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  // GSAP ScrollTrigger effects
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax text on scroll
      gsap.to(textRef.current, {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      })

      // Photo scale and fade on scroll
      gsap.to(photoRef.current, {
        scale: 0.9,
        opacity: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      })

      // Staggered text reveal animation on load
      const tl = gsap.timeline({ delay: 0.5 })
      
      tl.from(nameRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })
      .from(subtitleRef.current?.children || [], {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      }, "-=0.5")
      .from(ctaRef.current?.children || [], {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
      }, "-=0.3")
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <motion.section
      ref={heroRef}
      id="about"
      className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20 overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div ref={textRef} className="max-w-7xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Text Content */}
          <motion.div className="order-2 lg:order-1" style={{ y: textY }}>
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1]"
            >
              <span className="block overflow-hidden">
                <span 
                  ref={nameRef}
                  className="inline-block bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-500 bg-clip-text text-transparent animate-gradient"
                >
                  Muhammad Rasyad
                </span>
              </span>
              <span className="block mt-2 overflow-hidden">
                <motion.span 
                  className="inline-block bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient"
                  initial={{ y: 100, rotateX: -80 }}
                  animate={{ y: 0, rotateX: 0 }}
                  transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  Azizan.
                </motion.span>
              </span>
            </motion.h1>

            {/* Subtitle */}
            <div ref={subtitleRef} className="mt-8">
              <p className="text-lg sm:text-xl text-white/60 font-medium tracking-wide">
                Software Engineering Telkom Univ.
              </p>
              <p className="text-lg sm:text-xl text-white/60 font-medium tracking-wide">
                Specializing in{" "}
                <span className="text-cyan-400">Scalable AI</span>.
              </p>
            </div>

            {/* Monospace bio */}
            <div className="mt-10 font-mono text-sm text-white/50 leading-relaxed max-w-lg">
              <p className="border-l-2 border-white/10 pl-4">
                Building intelligent systems that bridge the gap between 
                cutting-edge AI research and production-ready applications. 
                Focused on creating scalable, efficient, and user-centric 
                digital experiences.
              </p>
            </div>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="mt-10 flex flex-wrap gap-4">
              <MagneticButton href="#work">
                View Work
              </MagneticButton>
              <MagneticButton href="#contact" variant="gradient">
                Get in Touch
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Column - Interactive Photo */}
          <motion.div 
            ref={photoRef}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
            style={{ y: photoY }}
          >
            <motion.div
              className="relative group cursor-pointer"
              initial={{ scale: 0.8, opacity: 0, rotateY: -30 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Photo container */}
              <div
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96
                         rounded-3xl overflow-hidden
                         transition-shadow duration-500 ease-out"
              >
                {/* Gradient border effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/30 via-transparent to-purple-500/30 p-[2px]">
                  <div className="w-full h-full rounded-3xl bg-[#0a0a0a] overflow-hidden">
                    {/* Placeholder image */}
                    <div className="w-full h-full bg-gradient-to-br from-white/5 to-white/[0.02] flex items-center justify-center">
                      <div className="text-center">
                        <motion.div 
                          className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center mb-4"
                          animate={{ rotate: [0, 5, -5, 0] }}
                          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <span className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            MR
                          </span>
                        </motion.div>
                        <p className="text-xs text-white/30 font-mono">
                          // Photo placeholder
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ambient glow effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              </div>

              {/* Status indicator */}
              <motion.div 
                className="absolute -bottom-2 -right-2 flex items-center gap-2 glass-panel px-3 py-1.5 rounded-full"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1, type: "spring", stiffness: 200 }}
              >
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse-glow" />
                <span className="text-xs text-white/60 font-mono">online</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
