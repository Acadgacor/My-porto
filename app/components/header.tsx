"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "motion/react"
import { useLanguage } from "../lib/LanguageContext"

const navLinks = [
  { label: "About", href: "#about-me", sectionId: "about-me" },
  { label: "Work", href: "#work", sectionId: "work" },
  { label: "Tech", href: "#tech", sectionId: "tech" },
  { label: "Projects", href: "#web-projects", sectionId: "web-projects" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
]

export function Header() {
  const [hidden, setHidden] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("")
  const [blurIntensity, setBlurIntensity] = useState(20)
  const { scrollY } = useScroll()
  const { lang, setLang } = useLanguage()
  const navRefs = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  // Active section detection via ordered IntersectionObserver
  useEffect(() => {
    if (!mounted) return

    const sectionIds = ["about", ...navLinks.map((link) => link.sectionId)]
    const activeSections = new Set<string>()

    const observer = new IntersectionObserver(
      (entries) => {
        let hasChanges = false
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeSections.add(entry.target.id)
            hasChanges = true
          } else {
            if (activeSections.has(entry.target.id)) {
              activeSections.delete(entry.target.id)
              hasChanges = true
            }
          }
        })

        if (hasChanges && activeSections.size > 0) {
          // Find the topmost visible section based on declared order
          let found = false
          for (const id of sectionIds) {
            if (activeSections.has(id)) {
              setActiveSection(id === "about" ? "" : id)
              found = true
              break
            }
          }
          if (!found) {
            setActiveSection("")
          }
        } else if (hasChanges && activeSections.size === 0) {
          setActiveSection("")
        }
      },
      { threshold: 0.1, rootMargin: "-10% 0px -40% 0px" }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [mounted])

  // Dynamic blur based on scroll
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0
    if (latest > previous && latest > 150) {
      setHidden(true)
    } else {
      setHidden(false)
    }
    // Increase blur as user scrolls deeper
    const newBlur = Math.min(20 + latest * 0.01, 30)
    setBlurIntensity(newBlur)
  })

  // Calculate active indicator position
  const getActiveIndex = () => navLinks.findIndex((l) => l.sectionId === activeSection)

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: hidden ? -100 : 0,
        opacity: hidden ? 0 : 1
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-1.5rem)]"
    >
      <nav
        className="glass-panel rounded-full px-1 sm:px-2 py-1.5 sm:py-2 flex justify-center overflow-hidden"
        style={{
          backdropFilter: `blur(${blurIntensity}px)`,
          WebkitBackdropFilter: `blur(${blurIntensity}px)`,
        }}
      >
        <ul className="flex items-center gap-0 relative">
          {navLinks.map((link, index) => {
            const isActive = activeSection === link.sectionId
            return (
              <motion.li
                key={link.label}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 * index + 0.5, duration: 0.4 }}
              >
                <motion.a
                  ref={(el) => {
                    navRefs.current[index] = el
                  }}
                  href={link.href}
                  className={`relative px-2 sm:px-4 py-2 sm:py-2.5 text-[11px] sm:text-sm font-medium
                           transition-all duration-300
                           rounded-full inline-block whitespace-nowrap
                           ${isActive
                      ? "text-white bg-white/10"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                    }
                           tracking-wide`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.label}

                  {/* Active dot indicator */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.span
                        className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "backOut" }}
                        layoutId="active-nav-dot"
                      />
                    )}
                  </AnimatePresence>

                  {/* Hover dot (only when not active) */}
                  {!isActive && (
                    <motion.span
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </motion.a>
              </motion.li>
            )
          })}
          {mounted && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="w-px h-5 sm:h-6 bg-white/10 mx-1 sm:mx-2 shrink-0"
              />
              <motion.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="flex items-center rounded-full bg-white/5 p-1"
              >
                <button
                  onClick={() => setLang("en")}
                  aria-label="Switch to English"
                  className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-medium rounded-full transition-all duration-300 ${lang === "en" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70"
                    }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLang("id")}
                  aria-label="Switch to Bahasa Indonesia"
                  className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-medium rounded-full transition-all duration-300 ${lang === "id" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70"
                    }`}
                >
                  ID
                </button>
              </motion.li>
            </>
          )}
        </ul>
      </nav>
    </motion.header>
  )
}
