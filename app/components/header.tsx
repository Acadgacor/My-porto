"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useMotionValueEvent } from "motion/react"
import { useLanguage } from "../lib/LanguageContext"

const navLinks = [
  { label: "About", href: "#about-me" },
  { label: "Work", href: "#work" },
  { label: "Tech", href: "#tech" },
  { label: "Projects", href: "#web-projects" },
  { label: "Contact", href: "#contact" },
]

export function Header() {
  const [hidden, setHidden] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { scrollY } = useScroll()
  const { lang, setLang } = useLanguage()

  useEffect(() => {
    setMounted(true)
  }, [])

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0
    if (latest > previous && latest > 150) {
      setHidden(true)
    } else {
      setHidden(false)
    }
  })

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: hidden ? -100 : 0,
        opacity: hidden ? 0 : 1
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[max-content] max-w-[calc(100vw-2rem)]"
    >
      <nav className="glass-panel rounded-full px-1.5 sm:px-2 py-1.5 sm:py-2 w-full flex justify-center">
        <ul className="flex items-center gap-0 sm:gap-1">
          {navLinks.map((link, index) => (
            <motion.li
              key={link.label}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 * index + 0.5, duration: 0.4 }}
            >
              <motion.a
                href={link.href}
                className="relative px-2.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-white/70 
                         transition-all duration-300 hover:text-white
                         rounded-full hover:bg-white/5
                         tracking-wide inline-block whitespace-nowrap"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.label}
                <motion.span
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.a>
            </motion.li>
          ))}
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
                  className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-medium rounded-full transition-all duration-300 ${lang === "en" ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70"
                    }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLang("id")}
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
