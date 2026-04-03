"use client"

import { useState } from "react"
import { motion, useScroll, useMotionValueEvent } from "motion/react"

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Tech", href: "#tech" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export function Header() {
  const [hidden, setHidden] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY
    if (latest > previous && latest > 150) {
      setHidden(true)
    } else {
      setHidden(false)
    }
    setLastScrollY(latest)
  })

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ 
        y: hidden ? -100 : 0, 
        opacity: hidden ? 0 : 1 
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
    >
      <nav className="glass-panel rounded-full px-2 py-2">
        <ul className="flex items-center gap-1">
          {navLinks.map((link, index) => (
            <motion.li 
              key={link.label}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 * index + 0.5, duration: 0.4 }}
            >
              <motion.a
                href={link.href}
                className="relative px-5 py-2.5 text-sm font-medium text-white/70 
                         transition-all duration-300 hover:text-white
                         rounded-full hover:bg-white/5
                         tracking-wide inline-block"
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
        </ul>
      </nav>
    </motion.header>
  )
}
