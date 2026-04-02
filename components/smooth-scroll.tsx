"use client"

import { useEffect, useRef } from "react"

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Handle anchor link smooth scrolling
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const anchor = target.closest('a[href^="#"]')
      
      if (anchor) {
        e.preventDefault()
        const href = anchor.getAttribute("href")
        if (!href) return
        
        const element = document.querySelector(href)
        if (element) {
          const offsetTop = element.getBoundingClientRect().top + window.scrollY - 100
          
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth"
          })
        }
      }
    }

    document.addEventListener("click", handleAnchorClick)

    return () => {
      document.removeEventListener("click", handleAnchorClick)
    }
  }, [])

  return (
    <div ref={wrapperRef} className="scroll-wrapper">
      {children}
    </div>
  )
}
