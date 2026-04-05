"use client"

import { useRef, useLayoutEffect, useEffect, useState, useCallback } from "react"
import { Briefcase, Video, MessageSquare, Award } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

import { useLanguage } from "../lib/LanguageContext"

/* ─────────────── Types ─────────────── */
interface TimelineItem {
  title: string
  subtitle: string
  period: string
  description: string
  icon: React.ReactNode
  tags: string[]
  accentColor: "cyan" | "purple" | "mixed"
  category: "experience" | "achievement"
}

/* ─────────────── Timeline Card ─────────────── */
function TimelineCard({
  item,
  index,
  onDotMount,
}: {
  item: TimelineItem
  index: number
  onDotMount: (index: number, el: HTMLDivElement | null) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  const dotCallbackRef = useCallback(
    (el: HTMLDivElement | null) => {
      onDotMount(index, el)
    },
    [index, onDotMount]
  )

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

  const categoryBadge = {
    experience: {
      text: item.tags.find((t) => t !== item.period) || "Experience",
      className: "text-purple-400 border-purple-500/30 bg-purple-500/10",
    },
    achievement: {
      text: item.tags.find((t) => t !== item.period) || "Achievement",
      className: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    },
  }

  /* Scroll-triggered card entrance — clip-path reveal on desktop */
  useLayoutEffect(() => {
    const card = cardRef.current
    if (!card) return

    const mm = gsap.matchMedia()

    mm.add("(min-width: 768px)", () => {
      gsap.set(card, {
        opacity: 0,
        clipPath: "inset(0 100% 0 0)",
      })
      gsap.to(card, {
        opacity: 1,
        clipPath: "inset(0 0% 0 0)",
        duration: 0.9,
        delay: index * 0.05,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "top 55%",
          toggleActions: "play none none reverse",
        },
      })
    })

    mm.add("(max-width: 767px)", () => {
      gsap.set(card, { opacity: 0, y: 30 })
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.5,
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

  /* Magnetic hover (desktop only) */
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(cardRef.current, {
      rotateY: x * 0.015,
      rotateX: -y * 0.015,
      duration: 0.4,
      ease: "power2.out",
    })
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    })
  }

  const handleMouseEnter = () => {
    if (!cardRef.current) return
    gsap.to(cardRef.current, { y: -6, duration: 0.3, ease: "power2.out" })
  }

  return (
    <div className="relative flex items-start">
      {/* ── Timeline Dot (positioned on the vertical line) ── */}
      <div
        ref={dotCallbackRef}
        className="
          relative z-10 flex-shrink-0
          w-3 h-3 md:w-3.5 md:h-3.5
          rounded-full
          border-2 border-white/20
          mt-7 md:mt-8
          -ml-[21px] md:-ml-[27px]
          mr-3 md:mr-5
          transition-all duration-300
        "
        style={{
          background: "#030303",
          boxShadow: "0 0 0 3px #030303",
        }}
      />

      {/* ── Content Card ── */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        className={`
          group relative flex-1 glass-panel rounded-2xl p-5 sm:p-7
          transition-colors duration-500 ease-out cursor-pointer shimmer-on-enter
          ${borderHover[item.accentColor]}
          hover:bg-white/[0.04]
        `}
        style={{ transformStyle: "preserve-3d", perspective: "800px" }}
      >
        {/* Gradient overlay on hover */}
        <div
          className={`
            absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
            transition-opacity duration-500 pointer-events-none
            bg-gradient-to-br ${accentGradient[item.accentColor]}
          `}
        />

        {/* Card inner content */}
        <div className="relative z-10">
          {/* Top row: badge + period */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span
              className={`
                px-3 py-1 text-[10px] font-mono uppercase tracking-widest
                rounded-full border ${categoryBadge[item.category].className}
              `}
            >
              {categoryBadge[item.category].text}
            </span>
            <span className="text-xs font-mono text-white/40">{item.period}</span>
          </div>

          {/* Icon + Title */}
          <div className="flex items-start gap-3 mb-2">
            <div
              className={`
                w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0
                bg-gradient-to-br ${iconBg[item.accentColor]}
                border border-white/10 group-hover:shadow-[0_0_12px_rgba(6,182,212,0.1)]
                transition-shadow duration-300
              `}
            >
              <span className="text-white/80">{item.icon}</span>
            </div>
            <div className="min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-tight">
                {item.title}
              </h3>
              <p className="text-sm text-white/50 font-mono leading-tight mt-0.5">
                {item.subtitle}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-white/55 leading-relaxed mt-3">{item.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-[11px] font-mono text-white/45
                           bg-white/5 rounded-full border border-white/10
                           transition-all duration-300 hover:bg-white/10 hover:text-white/70"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Bottom accent line on hover */}
          <div
            className={`
              absolute bottom-0 left-5 right-5 h-[2px] rounded-full
              transform scale-x-0 group-hover:scale-x-100
              transition-transform duration-500 origin-center
              ${item.accentColor === "cyan" ? "bg-gradient-to-r from-transparent via-cyan-500 to-transparent" : ""}
              ${item.accentColor === "purple" ? "bg-gradient-to-r from-transparent via-purple-500 to-transparent" : ""}
              ${item.accentColor === "mixed" ? "bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500" : ""}
            `}
          />
        </div>
      </div>
    </div>
  )
}

/* ─────────────── Main WorkGrid (Animated Vertical Timeline) ─────────────── */
export function WorkGrid() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const headerWordsRef = useRef<HTMLHeadingElement>(null)
  const timelineTrackRef = useRef<HTMLDivElement>(null)
  const progressLineRef = useRef<HTMLDivElement>(null)
  const dotEls = useRef<(HTMLDivElement | null)[]>([])

  const [mounted, setMounted] = useState(false)

  const { t } = useLanguage()

  /* ── Build unified timeline data ── */
  const timelineItems: TimelineItem[] = [
    ...t.cvData.experiences.map((exp, idx) => {
      const isVideo =
        exp.role.toLowerCase().includes("video") || exp.role.toLowerCase().includes("media")
      return {
        title: exp.company,
        subtitle: exp.role,
        period: exp.period,
        description:
          exp.responsibilities[0] +
          (exp.responsibilities.length > 1 ? " " + exp.responsibilities[1] : ""),
        icon: isVideo ? <Video className="w-5 h-5" /> : <Briefcase className="w-5 h-5" />,
        tags: [exp.role.split(" ")[0], t.work.expTab],
        accentColor: (idx % 2 === 0 ? "purple" : "mixed") as "purple" | "mixed",
        category: "experience" as const,
      }
    }),
    ...t.cvData.achievements.map((achiev) => {
      const isUIUX = achiev.title.toLowerCase().includes("ui/ux")
      return {
        title: achiev.title,
        subtitle: achiev.date,
        period: achiev.date,
        description: achiev.description ? achiev.description.join(" ") : "Achievement unlocked.",
        icon: isUIUX ? (
          <MessageSquare className="w-5 h-5" />
        ) : (
          <Award className="w-5 h-5" />
        ),
        tags: [t.work.achTab, achiev.date.split(" ").pop() || "2023"],
        accentColor: "cyan" as const,
        category: "achievement" as const,
      }
    }),
  ]

  /* Store dot refs from children */
  const handleDotMount = useCallback((index: number, el: HTMLDivElement | null) => {
    dotEls.current[index] = el
  }, [])

  /* ── Prevent hydration issues ── */
  useEffect(() => {
    setMounted(true)
  }, [])

  /* ── Header animation (word-by-word) ── */
  useLayoutEffect(() => {
    if (!mounted) return
    const mm = gsap.matchMedia()

    mm.add("(min-width: 768px)", () => {
      // Section label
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

    return () => mm.revert()
  }, [mounted])

  /* ── Timeline progress line + dot activation ── */
  useLayoutEffect(() => {
    if (!mounted) return

    const track = timelineTrackRef.current
    const progress = progressLineRef.current
    if (!track || !progress) return

    // Allow a small tick for dot refs to settle
    const raf = requestAnimationFrame(() => {
      const ctx = gsap.context(() => {
        /* Progress line: scaleY from 0 → 1, scrub with scroll */
        gsap.set(progress, { scaleY: 0, transformOrigin: "top center" })

        gsap.to(progress, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top 70%",
            end: "bottom 30%",
            scrub: 0.3,
          },
        })

        /* Dot glow activation — enhanced pulse */
        dotEls.current.forEach((dot) => {
          if (!dot) return

          gsap.to(dot, {
            scale: 1.4,
            borderColor: "rgba(6,182,212,1)",
            backgroundColor: "rgba(6,182,212,0.35)",
            boxShadow:
              "0 0 12px 3px rgba(6,182,212,0.45), 0 0 0 3px #030303",
            duration: 0.4,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: dot,
              start: "top 72%",
              end: "top 50%",
              scrub: false,
              toggleActions: "play none none reverse",
            },
          })
        })

        /* Shimmer activation for timeline cards */
        const cards = track.querySelectorAll(".shimmer-on-enter")
        cards.forEach((card) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 80%",
            onEnter: () => card.classList.add("shimmer-active"),
            onLeaveBack: () => card.classList.remove("shimmer-active"),
          })
        })
      }, track)

      // Store cleanup
      ;(track as unknown as Record<string, unknown>).__gsapCtx = ctx
    })

    return () => {
      cancelAnimationFrame(raf)
      const ctx = (track as unknown as Record<string, unknown>).__gsapCtx as
        | gsap.Context
        | undefined
      if (ctx) ctx.revert()
    }
  }, [mounted, timelineItems.length])

  // Build word-reveal elements for the title
  const titlePrefixWords = t.work.titlePrefix.split(" ").filter(Boolean)
  const titleHighlightWords = t.work.titleHighlight.split(" ").filter(Boolean)

  return (
    <section ref={sectionRef} id="work" className="relative py-24 sm:py-32 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* ── Section Header ── */}
        <div ref={headerRef} className="mb-16 sm:mb-20 text-center md:text-left">
          <span className="inline-block text-sm font-mono text-purple-400 tracking-widest uppercase mb-4">
            {t.work.expTab} &amp; {t.work.achTab}
          </span>
          <h2
            ref={headerWordsRef}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
            style={{ perspective: "600px" }}
          >
            <span className="text-balance">
              {titlePrefixWords.map((word, i) => (
                <span key={i} className="word-reveal inline-block mr-[0.3em]">
                  {word}
                </span>
              ))}
              {titleHighlightWords.map((word, i) => (
                <span
                  key={`h-${i}`}
                  className="word-reveal inline-block mr-[0.3em] text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400"
                >
                  {word}
                </span>
              ))}
            </span>
          </h2>
        </div>

        {/* ── Timeline Container ── */}
        <div
          ref={timelineTrackRef}
          className="relative pl-7 md:pl-10"
        >
          {/* ── Static background line ── */}
          <div
            className="
              absolute left-[7px] md:left-[9px] top-0 bottom-0
              w-[2px] rounded-full
            "
            style={{ background: "rgba(255,255,255,0.08)" }}
          />

          {/* ── Animated progress line (gradient, grows via scaleY) ── */}
          <div
            ref={progressLineRef}
            className="
              absolute left-[7px] md:left-[9px] top-0 bottom-0
              w-[2px] rounded-full
            "
            style={{
              background:
                "linear-gradient(180deg, #a855f7 0%, #06b6d4 50%, #a855f7 100%)",
            }}
          />

          {/* ── Timeline Items ── */}
          <div className="flex flex-col gap-8 md:gap-12">
            {timelineItems.map((item, index) => (
              <TimelineCard
                key={`${item.title}-${index}`}
                item={item}
                index={index}
                onDotMount={handleDotMount}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
