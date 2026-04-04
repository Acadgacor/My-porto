"use client"

import { useRef, useLayoutEffect, useEffect, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import {
  Code2,
  BrainCircuit,
  Palette,
  Camera,
  Users,
  Zap,
  TrendingUp,
  Shield,
  Target,
  Sparkles,
} from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

import { useLanguage } from "../lib/LanguageContext"

/* ─── skill icon mapping ─── */
const skillIcons: Record<string, React.ReactNode> = {
  web: <Code2 className="w-5 h-5" />,
  ai: <BrainCircuit className="w-5 h-5" />,
  ui: <Palette className="w-5 h-5" />,
  media: <Camera className="w-5 h-5" />,
  leadership: <Users className="w-5 h-5" />,
}

function matchSkillIcon(skill: string): React.ReactNode {
  const s = skill.toLowerCase()
  if (s.includes("web") || s.includes("react") || s.includes("javascript")) return skillIcons.web
  if (s.includes("ai") || s.includes("automation") || s.includes("langchain")) return skillIcons.ai
  if (s.includes("ui") || s.includes("ux") || s.includes("design")) return skillIcons.ui
  if (s.includes("media") || s.includes("video") || s.includes("photo")) return skillIcons.media
  if (s.includes("leader") || s.includes("team") || s.includes("management"))
    return skillIcons.leadership
  return <Zap className="w-5 h-5" />
}

/* ─── SWOT card config ─── */
const swotConfig = {
  strengths: {
    icon: <Shield className="w-5 h-5" />,
    gradient: "from-emerald-500/20 to-emerald-500/5",
    borderHover: "hover:border-emerald-500/40",
    dotColor: "bg-emerald-400",
    textColor: "text-emerald-400",
  },
  weaknesses: {
    icon: <Target className="w-5 h-5" />,
    gradient: "from-amber-500/20 to-amber-500/5",
    borderHover: "hover:border-amber-500/40",
    dotColor: "bg-amber-400",
    textColor: "text-amber-400",
  },
  opportunities: {
    icon: <TrendingUp className="w-5 h-5" />,
    gradient: "from-cyan-500/20 to-cyan-500/5",
    borderHover: "hover:border-cyan-500/40",
    dotColor: "bg-cyan-400",
    textColor: "text-cyan-400",
  },
  threats: {
    icon: <Sparkles className="w-5 h-5" />,
    gradient: "from-rose-500/20 to-rose-500/5",
    borderHover: "hover:border-rose-500/40",
    dotColor: "bg-rose-400",
    textColor: "text-rose-400",
  },
}

/* ─────────────── AboutMe Component ─────────────── */
export function AboutMe() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const bioRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<HTMLDivElement>(null)
  const swotRefs = useRef<(HTMLDivElement | null)[]>([])

  const [mounted, setMounted] = useState(false)

  const { t } = useLanguage()

  useEffect(() => {
    setMounted(true)
  }, [])

  /* ── All scroll animations (set→to pattern, never gsap.from) ── */
  useLayoutEffect(() => {
    if (!mounted) return
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      /* ════ DESKTOP ════ */
      mm.add("(min-width: 768px)", () => {
        // Header
        if (headerRef.current) {
          gsap.set(headerRef.current, { opacity: 0, y: 50 })
          gsap.to(headerRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          })
        }

        // Bio
        if (bioRef.current) {
          gsap.set(bioRef.current, { opacity: 0, y: 40 })
          gsap.to(bioRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bioRef.current,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          })
        }

        // Skills grid
        if (skillsRef.current) {
          const cards = skillsRef.current.querySelectorAll(".skill-card")
          gsap.set(cards, { opacity: 0, y: 30, scale: 0.95 })
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.08,
            duration: 0.6,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: skillsRef.current,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          })
        }

        // SWOT cards
        swotRefs.current.forEach((el, idx) => {
          if (!el) return
          gsap.set(el, {
            opacity: 0,
            x: idx % 2 === 0 ? -40 : 40,
            rotateY: idx % 2 === 0 ? 8 : -8,
          })
          gsap.to(el, {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          })
        })
      })

      /* ════ MOBILE ════ */
      mm.add("(max-width: 767px)", () => {
        // Header
        if (headerRef.current) {
          gsap.set(headerRef.current, { opacity: 0, y: 24 })
          gsap.to(headerRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 94%",
              toggleActions: "play none none none",
            },
          })
        }

        // Bio
        if (bioRef.current) {
          gsap.set(bioRef.current, { opacity: 0, y: 20 })
          gsap.to(bioRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bioRef.current,
              start: "top 94%",
              toggleActions: "play none none none",
            },
          })
        }

        // Skills
        if (skillsRef.current) {
          const cards = skillsRef.current.querySelectorAll(".skill-card")
          gsap.set(cards, { opacity: 0, y: 16 })
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            stagger: 0.05,
            duration: 0.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: skillsRef.current,
              start: "top 94%",
              toggleActions: "play none none none",
            },
          })
        }

        // SWOT
        swotRefs.current.forEach((el) => {
          if (!el) return
          gsap.set(el, { opacity: 0, y: 20 })
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 94%",
              toggleActions: "play none none none",
            },
          })
        })
      })
    }, section)

    return () => ctx.revert()
  }, [mounted])

  /* ── SWOT entries ── */
  const swotEntries = [
    { key: "strengths" as const, label: t.about.strengthsLabel, items: t.cvData.swot.strengths },
    { key: "weaknesses" as const, label: t.about.weaknessesLabel, items: t.cvData.swot.weaknesses },
    {
      key: "opportunities" as const,
      label: t.about.opportunitiesLabel,
      items: t.cvData.swot.opportunities,
    },
    { key: "threats" as const, label: t.about.threatsLabel, items: t.cvData.swot.threats },
  ]

  return (
    <section ref={sectionRef} id="about-me" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* ── Header ── */}
        <div ref={headerRef} className="text-center md:text-left mb-16 sm:mb-20">
          <span className="inline-block text-sm font-mono text-cyan-400 tracking-widest uppercase mb-4">
            {t.about.sectionLabel}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            <span className="text-balance">
              {t.about.title}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                {t.about.titleHighlight}
              </span>
            </span>
          </h2>
        </div>

        {/* ── Bio ── */}
        <div ref={bioRef} className="mb-16 sm:mb-20">
          <div className="glass-panel rounded-2xl p-6 sm:p-8 relative overflow-hidden">
            {/* Decorative gradient corner */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-tr-full pointer-events-none" />

            <div className="relative z-10">
              {t.cvData.about.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg text-white/65 leading-relaxed font-light"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* ── Skills ── */}
        <div className="mb-16 sm:mb-20">
          <h3 className="text-sm font-mono text-purple-400 tracking-widest uppercase mb-6">
            {t.about.skillsLabel}
          </h3>
          <div ref={skillsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {t.cvData.skills.map((skill) => (
              <div
                key={skill}
                className="skill-card group glass-panel rounded-xl p-4 flex items-center gap-3
                           transition-all duration-300
                           hover:bg-white/[0.06] hover:border-purple-500/30
                           cursor-default"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-purple-500/15 to-cyan-500/10 border border-white/10 group-hover:border-purple-500/30 transition-colors duration-300">
                  <span className="text-white/70 group-hover:text-purple-300 transition-colors duration-300">
                    {matchSkillIcon(skill)}
                  </span>
                </div>
                <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors duration-300 font-medium">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── SWOT Analysis ── */}
        <div>
          <h3 className="text-sm font-mono text-cyan-400 tracking-widest uppercase mb-6">
            SWOT Analysis
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {swotEntries.map((entry, idx) => {
              const config = swotConfig[entry.key]
              return (
                <div
                  key={entry.key}
                  ref={(el) => {
                    swotRefs.current[idx] = el
                  }}
                  className={`glass-panel rounded-2xl p-5 sm:p-6 transition-all duration-500 ${config.borderHover} hover:bg-white/[0.04] group`}
                  style={{ perspective: "600px" }}
                >
                  {/* Card header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br ${config.gradient} border border-white/10`}
                    >
                      <span className={`${config.textColor}`}>{config.icon}</span>
                    </div>
                    <h4 className={`text-sm font-semibold uppercase tracking-wider ${config.textColor}`}>
                      {entry.label}
                    </h4>
                  </div>
                  {/* Items */}
                  <ul className="space-y-2.5">
                    {entry.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${config.dotColor} mt-2 flex-shrink-0 opacity-60`}
                        />
                        <span className="text-sm text-white/55 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
