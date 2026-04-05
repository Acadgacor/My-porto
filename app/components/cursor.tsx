"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { motion, useMotionValue, useSpring } from "motion/react"

interface TrailDot {
  id: number
  x: number
  y: number
  opacity: number
}

const TRAIL_LENGTH = 8
const TRAIL_INTERVAL = 40 // ms between trail dots

export function Cursor() {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [accentColor, setAccentColor] = useState("rgba(6, 182, 212, 0.5)") // default cyan
  const [trail, setTrail] = useState<TrailDot[]>([])

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const trailCounterRef = useRef(0)
  const lastTrailTimeRef = useRef(0)

  const springConfig = { damping: 25, stiffness: 400 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  // Accent color map per section
  const sectionColorMap = useCallback(() => {
    return {
      "about": "rgba(6, 182, 212, 0.5)",
      "about-me": "rgba(6, 182, 212, 0.5)",
      "work": "rgba(168, 85, 247, 0.5)",
      "tech": "rgba(168, 85, 247, 0.5)",
      "web-projects": "rgba(6, 182, 212, 0.5)",
      "contact": "rgba(168, 85, 247, 0.5)",
    }
  }, [])

  useEffect(() => {
    // Don't render on touch devices
    if (typeof window !== "undefined" && "ontouchstart" in window) {
      return
    }

    // Reduced motion check
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setIsVisible(true)

      // Trail dots with throttle
      const now = Date.now()
      if (now - lastTrailTimeRef.current > TRAIL_INTERVAL) {
        lastTrailTimeRef.current = now
        trailCounterRef.current += 1
        const newDot: TrailDot = {
          id: trailCounterRef.current,
          x: e.clientX,
          y: e.clientY,
          opacity: 0.4,
        }
        setTrail((prev) => [...prev.slice(-(TRAIL_LENGTH - 1)), newDot])
      }
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    // Detect hoverable elements
    const handleElementEnter = () => setIsHovered(true)
    const handleElementLeave = () => setIsHovered(false)

    const addHoverListeners = () => {
      const hoverableElements = document.querySelectorAll('a, button, [role="button"], .group')
      hoverableElements.forEach((el) => {
        el.addEventListener("mouseenter", handleElementEnter)
        el.addEventListener("mouseleave", handleElementLeave)
      })
      return hoverableElements
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseenter", handleMouseEnter)
    document.addEventListener("mouseleave", handleMouseLeave)

    const hoverableElements = addHoverListeners()

    // Section color detection via IntersectionObserver
    const colorMap = sectionColorMap()
    const sectionIds = Object.keys(colorMap)
    const observers: IntersectionObserver[] = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setAccentColor(colorMap[id as keyof typeof colorMap])
          }
        },
        { threshold: 0.3 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    // Re-add listeners when DOM changes
    const observer = new MutationObserver(() => {
      addHoverListeners()
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseenter", handleMouseEnter)
      document.removeEventListener("mouseleave", handleMouseLeave)
      hoverableElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleElementEnter)
        el.removeEventListener("mouseleave", handleElementLeave)
      })
      observer.disconnect()
      observers.forEach((o) => o.disconnect())
    }
  }, [cursorX, cursorY, sectionColorMap])

  // Fade trail dots over time
  useEffect(() => {
    if (trail.length === 0) return

    const timer = setTimeout(() => {
      setTrail((prev) =>
        prev
          .map((dot) => ({ ...dot, opacity: dot.opacity - 0.06 }))
          .filter((dot) => dot.opacity > 0)
      )
    }, 50)

    return () => clearTimeout(timer)
  }, [trail])

  // Don't render on touch devices
  if (typeof window !== "undefined" && "ontouchstart" in window) {
    return null
  }

  return (
    <>
      {/* Trail dots */}
      {trail.map((dot) => (
        <div
          key={dot.id}
          className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[9998]"
          style={{
            transform: `translate(${dot.x - 3}px, ${dot.y - 3}px)`,
            backgroundColor: accentColor,
            opacity: dot.opacity,
            transition: "opacity 0.1s ease-out",
          }}
        />
      ))}

      {/* Outer ring — color-shifts based on section */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full 
                   pointer-events-none z-[9999]
                   mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: accentColor,
        }}
        animate={{
          scale: isHovered ? 2 : 1,
          opacity: isVisible ? (isHovered ? 0.5 : 1) : 0,
        }}
        transition={{ duration: 0.2 }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full 
                   pointer-events-none z-[9999]
                   mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: accentColor,
        }}
        animate={{
          scale: isHovered ? 0 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  )
}
