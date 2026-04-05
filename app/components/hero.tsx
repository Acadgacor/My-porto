"use client"

import { useRef, useLayoutEffect, useEffect, useState, Suspense, lazy } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import dynamic from "next/dynamic"

const Lanyard = dynamic(() => import("./lanyard"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center space-y-4">
      <div className="w-32 h-44 border-2 border-white/10 rounded-xl bg-white/5 animate-pulse relative overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.05)]">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500 to-purple-500"></div>
      </div>
      <div className="text-white/30 text-xs font-mono uppercase tracking-widest animate-pulse">Loading...</div>
    </div>
  )
})
import { useLanguage } from "../lib/LanguageContext"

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
    gradient: "bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:opacity-90 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] ripple-container"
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

/* ── Character-by-character reveal helper ── */
function CharReveal({
  text,
  delay = 0,
  className = "",
  innerClassName = "",
}: {
  text: string
  delay?: number
  className?: string
  innerClassName?: string
}) {
  const containerRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (!containerRef.current) return
    const chars = containerRef.current.querySelectorAll(".char")
    if (chars.length === 0) return

    const ctx = gsap.context(() => {
      gsap.set(chars, { y: 60, opacity: 0 })
      gsap.to(chars, {
        y: 0,
        opacity: 1,
        stagger: 0.03,
        duration: 0.6,
        delay,
        ease: "power3.out",
      })
    }, containerRef)

    return () => ctx.revert()
  }, [delay, text])

  return (
    <span ref={containerRef} className={`inline-block ${className}`}>
      {text.split(" ").map((word, wordIndex, arr) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {word.split("").map((char, i) => (
            <span
              key={i}
              className="char inline-block"
            >
              <span className={`inline-block ${innerClassName}`}>
                {char}
              </span>
            </span>
          ))}
          {wordIndex < arr.length - 1 && (
            <span className="char inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </span>
  )
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const lanyardWrapperRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Motion scroll transforms
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })

  const textY = useTransform(scrollYProgress, [0, 1], [0, -100])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 50])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const photoOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.5])

  // GSAP smooth entrance animation for Lanyard (desktop vs mobile)
  useLayoutEffect(() => {
    if (!lanyardWrapperRef.current) return

    const mm = gsap.matchMedia()

    mm.add("(min-width: 768px)", () => {
      // Desktop: dramatic smooth drop from above
      gsap.set(lanyardWrapperRef.current, {
        y: -120,
        opacity: 0,
        scale: 0.85,
        rotateX: 15,
      })
      gsap.to(lanyardWrapperRef.current, {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateX: 0,
        duration: 1.6,
        delay: 0.8,
        ease: "elastic.out(1, 0.75)",
      })
    })

    mm.add("(max-width: 767px)", () => {
      // Mobile: simple subtle fade-in
      gsap.set(lanyardWrapperRef.current, {
        opacity: 0,
        y: 20,
      })
      gsap.to(lanyardWrapperRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.5,
        ease: "power2.out",
      })
    })

    return () => mm.revert()
  }, [])

  // Glowing underline animation on subtitle
  useLayoutEffect(() => {
    if (!mounted || !subtitleRef.current) return
    const el = subtitleRef.current.querySelector(".glow-underline")
    if (el) {
      // Small delay, then add the animate class
      const timer = setTimeout(() => el.classList.add("animate"), 1200)
      return () => clearTimeout(timer)
    }
  }, [mounted])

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
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
    }
  }

  const nameParts = t.cvData.name.split(' ')
  const firstLine = nameParts.slice(0, -1).join(' ')
  const lastWord = nameParts.slice(-1)[0]

  return (
    <motion.section
      ref={heroRef}
      id="about"
      className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20 overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="max-w-7xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Text Content */}
          <motion.div className="order-1 lg:order-1" style={{ y: textY }}>
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight"
            >
              <span className="block">
                <motion.span
                  variants={itemVariants}
                  className="inline-block"
                >
                  {mounted ? (
                    <CharReveal
                      text={firstLine}
                      className="text-glow-cyan"
                      innerClassName="bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-500 bg-clip-text text-transparent animate-gradient"
                      delay={0.3}
                    />
                  ) : (
                    <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-500 bg-clip-text text-transparent animate-gradient text-glow-cyan">
                      {firstLine}
                    </span>
                  )}
                </motion.span>
              </span>
              <span className="block mt-2">
                {mounted ? (
                  <CharReveal
                    text={`${lastWord}.`}
                    className="text-glow-purple"
                    innerClassName="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient"
                    delay={0.6}
                  />
                ) : (
                  <motion.span
                    className="inline-block bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient text-glow-purple"
                    initial={{ y: 100, rotateX: -80 }}
                    animate={{ y: 0, rotateX: 0 }}
                    transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {lastWord}.
                  </motion.span>
                )}
              </span>
            </motion.h1>

            {/* Subtitle with glowing underline */}
            <motion.div ref={subtitleRef} variants={itemVariants} className="mt-8">
              <p className="text-lg sm:text-xl text-white/60 font-medium tracking-wide">
                Software Engineer &{" "}
                <span className="text-cyan-400 glow-underline">Tech Enthusiast</span>
              </p>
            </motion.div>

            {/* Monospace bio */}
            <motion.div variants={itemVariants} className="mt-10 font-mono text-sm text-white/50 leading-relaxed max-w-lg space-y-4">
              {t.cvData.about.map((paragraph, idx) => (
                <p key={idx} className="border-l-2 border-white/10 pl-4 hover:border-cyan-500/40 transition-colors duration-500">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="mt-10 flex flex-wrap gap-4">
              <MagneticButton href="#about-me">
                {t.hero.workBtn}
              </MagneticButton>
              <MagneticButton href="#contact" variant="gradient">
                {t.hero.contactBtn}
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Right Column - Interactive Lanyard with float */}
          <div
            ref={lanyardWrapperRef}
            className="order-2 lg:order-2 flex justify-center lg:justify-end h-[400px] sm:h-[500px] lg:h-[600px]"
            style={{ perspective: "1000px" }}
          >
            <motion.div
              ref={photoRef}
              className="w-full h-full animate-float"
              style={{ y: photoY, scale: photoScale, opacity: photoOpacity }}
            >
              <Lanyard
                position={[0, 0, 35]}
                gravity={[0, -40, 0]}
                fov={25}
                transparent={true}
                className="w-full max-w-[400px] lg:max-w-[500px]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
