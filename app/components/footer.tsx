"use client"

import { useRef, useLayoutEffect, useState, useEffect } from "react"
import { Github, Linkedin, Instagram, MessageCircle, Mail } from "lucide-react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

import { useLanguage } from "../lib/LanguageContext"

const socialLinks = (t: any) => [
  { icon: <Github className="w-5 h-5" />, href: t.footer.socialLinks.github, label: "GitHub" },
  { icon: <Linkedin className="w-5 h-5" />, href: t.footer.socialLinks.linkedin, label: "LinkedIn" },
  { icon: <MessageCircle className="w-5 h-5" />, getHref: (lang: string, msg: string) => `https://wa.me/6285163636425?text=${encodeURIComponent(msg)}`, label: "WhatsApp" },
  { icon: <Instagram className="w-5 h-5" />, href: t.footer.socialLinks.instagram, label: "Instagram" },
]

function MagneticSocialButton({ href, getHref, icon, label, lang, whatsappMessage }: { href?: string; getHref?: (lang: string, msg: string) => string; icon: React.ReactNode; label: string; lang?: string; whatsappMessage?: string }) {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)

  const finalHref = getHref && lang && whatsappMessage ? getHref(lang, whatsappMessage) : href || "#"

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!buttonRef.current || !iconRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(buttonRef.current, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: "power2.out" })
    gsap.to(iconRef.current, { x: x * 0.1, y: y * 0.1, duration: 0.3, ease: "power2.out" })
  }

  const handleMouseLeave = () => {
    if (!buttonRef.current || !iconRef.current) return
    gsap.to(buttonRef.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" })
    gsap.to(iconRef.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" })
  }

  return (
    <a ref={buttonRef} href={finalHref} target="_blank" rel="noopener noreferrer" aria-label={label} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
      className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all duration-300 hover:shadow-[0_0_12px_rgba(6,182,212,0.15)]">
      <span ref={iconRef}>{icon}</span>
    </a>
  )
}

/* ── Animated year counter ── */
function AnimatedYear({ year }: { year: number }) {
  const yearRef = useRef<HTMLSpanElement>(null)
  const [displayed, setDisplayed] = useState(false)

  useLayoutEffect(() => {
    if (!yearRef.current || displayed) return

    const el = yearRef.current
    const obj = { val: year - 3 }

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: year,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          toggleActions: "play none none none",
        },
        onUpdate: () => {
          el.textContent = Math.round(obj.val).toString()
        },
        onComplete: () => setDisplayed(true),
      })
    })

    return () => ctx.revert()
  }, [year, displayed])

  return <span ref={yearRef}>{year}</span>
}

function MagneticContactButton({ children }: { children: React.ReactNode }) {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const contentRef = useRef<HTMLSpanElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    setIsMobile(checkMobile)
  }, [])

  const email = "rasyadaziz0@gmail.com"
  const href = isMobile ? `mailto:${email}` : `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!buttonRef.current || !contentRef.current) return
    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(buttonRef.current, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: "power2.out" })
    gsap.to(contentRef.current, { x: x * 0.1, y: y * 0.1, duration: 0.3, ease: "power2.out" })
  }

  const handleMouseLeave = () => {
    if (!buttonRef.current || !contentRef.current) return
    gsap.to(buttonRef.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" })
    gsap.to(contentRef.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" })
  }

  return (
    <a ref={buttonRef} href={href} target={isMobile ? "_self" : "_blank"} rel={isMobile ? undefined : "noopener noreferrer"} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
      className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full text-sm font-medium text-white transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] ripple-container">
      <Mail className="w-4 h-4" /><span ref={contentRef}>{children}</span>
    </a>
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()
  const footerRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const buttonRef = useRef<HTMLDivElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const { t, lang } = useLanguage()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Card entrance
      gsap.set(cardRef.current, { opacity: 0, y: 60, scale: 0.95 })
      gsap.to(cardRef.current, {
        opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: cardRef.current, start: "top 85%", toggleActions: "play none none reverse" }
      })

      // Text timeline
      const tl = gsap.timeline({ scrollTrigger: { trigger: cardRef.current, start: "top 80%", toggleActions: "play none none reverse" } })

      gsap.set(line1Ref.current, { y: 60, opacity: 0 })
      gsap.set(line2Ref.current, { y: 60, opacity: 0 })
      gsap.set(descRef.current, { y: 30, opacity: 0 })
      gsap.set(buttonRef.current, { y: 20, opacity: 0 })

      tl.to(line1Ref.current, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" })
        .to(line2Ref.current, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6")
        .to(descRef.current, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.4")
        .to(buttonRef.current, { y: 0, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }, "-=0.3")

      // Social buttons
      if (socialRef.current?.children) {
        gsap.set(Array.from(socialRef.current.children), { scale: 0.5, opacity: 0 })
        gsap.to(Array.from(socialRef.current.children), {
          scale: 1, opacity: 1, duration: 0.5, stagger: 0.1, ease: "back.out(1.7)",
          scrollTrigger: { trigger: socialRef.current, start: "top 85%", toggleActions: "play none none reverse" }
        })
      }

      // Status
      gsap.set(statusRef.current, { scale: 0, opacity: 0 })
      gsap.to(statusRef.current, {
        scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)",
        scrollTrigger: { trigger: statusRef.current, start: "top 90%", toggleActions: "play none none reverse" }
      })

      // Bottom
      gsap.set(bottomRef.current, { y: 20, opacity: 0 })
      gsap.to(bottomRef.current, {
        y: 0, opacity: 1, duration: 0.6, delay: 0.3, ease: "power3.out",
        scrollTrigger: { trigger: bottomRef.current, start: "top 95%", toggleActions: "play none none reverse" }
      })
    }, footerRef)
    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} id="contact" className="relative py-16 sm:py-24 px-6">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-7xl mx-auto">
        <div ref={cardRef} className="glass-panel rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                <span className="text-balance inline-block overflow-hidden">
                  <span ref={line1Ref} className="inline-block">{t.footer.build}</span>
                  <br />
                  <span ref={line2Ref} className="inline-block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent text-glow-cyan">{t.footer.extraordinary}</span>
                </span>
              </h3>
              <p ref={descRef} className="mt-4 text-white/50 max-w-md leading-relaxed">
                {t.footer.desc}
              </p>
              <div ref={buttonRef}><MagneticContactButton>{t.footer.btnText}</MagneticContactButton></div>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-8">
              <div ref={socialRef} className="flex items-center gap-3">
                {socialLinks(t).map((link) => (
                  <MagneticSocialButton 
                    key={link.label} 
                    href={link.href} 
                    getHref={link.getHref} 
                    icon={link.icon} 
                    label={link.label} 
                    lang={lang}
                    whatsappMessage={t.footer.whatsappMessage}
                  />
                ))}
              </div>
              <div ref={statusRef} className="flex items-center gap-3 glass-panel px-4 py-2 rounded-full">
                <div className="relative"><div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse-glow" /></div>
                <span className="text-sm text-white/60 font-mono">{t.footer.available}</span>
              </div>
            </div>
          </div>
        </div>
        <div ref={bottomRef} className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p className="font-mono">&copy; <AnimatedYear year={currentYear} /> {t.cvData.name}</p>
        </div>
      </div>
    </footer>
  )
}
