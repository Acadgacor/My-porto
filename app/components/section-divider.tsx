"use client"

import { useRef, useLayoutEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface SectionDividerProps {
  variant?: "default" | "glow"
}

export function SectionDivider({ variant = "default" }: SectionDividerProps) {
  const dividerRef = useRef<HTMLDivElement>(null)
  const lineLeftRef = useRef<HTMLDivElement>(null)
  const lineRightRef = useRef<HTMLDivElement>(null)
  const diamondRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = dividerRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      // Lines expand from center
      gsap.set([lineLeftRef.current, lineRightRef.current], {
        scaleX: 0,
      })
      gsap.set(diamondRef.current, { scale: 0, opacity: 0 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      tl.to(diamondRef.current, {
        scale: 1,
        opacity: 0.6,
        duration: 0.4,
        ease: "back.out(1.7)",
      })
        .to(
          lineLeftRef.current,
          {
            scaleX: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .to(
          lineRightRef.current,
          {
            scaleX: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.6"
        )
    }, el)

    return () => ctx.revert()
  }, [])

  const lineColor =
    variant === "glow"
      ? "from-transparent via-cyan-500/30 to-transparent"
      : "from-transparent via-white/10 to-transparent"

  return (
    <div
      ref={dividerRef}
      className="relative flex items-center justify-center py-4 sm:py-8 max-w-5xl mx-auto px-6"
      aria-hidden="true"
    >
      {/* Left line */}
      <div
        ref={lineLeftRef}
        className={`flex-1 h-[1px] bg-gradient-to-r ${lineColor}`}
        style={{ transformOrigin: "right center" }}
      />

      {/* Center diamond */}
      <div
        ref={diamondRef}
        className="w-2 h-2 mx-3 shrink-0 rounded-sm border border-white/20"
        style={{
          transform: "rotate(45deg)",
          background:
            variant === "glow"
              ? "linear-gradient(135deg, rgba(6,182,212,0.3), rgba(168,85,247,0.3))"
              : "rgba(255,255,255,0.08)",
        }}
      />

      {/* Right line */}
      <div
        ref={lineRightRef}
        className={`flex-1 h-[1px] bg-gradient-to-l ${lineColor}`}
        style={{ transformOrigin: "left center" }}
      />
    </div>
  )
}
