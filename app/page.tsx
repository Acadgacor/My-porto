"use client"

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { WorkGrid } from "@/components/work-grid"
import { TechMarquee } from "@/components/tech-marquee"
import { Footer } from "@/components/footer"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Cursor } from "@/components/cursor"

export default function Home() {
  return (
    <>
      {/* Custom cursor - hidden on touch devices */}
      <Cursor />
      
      <SmoothScroll>
        <main className="relative min-h-screen bg-[#030303]">
          {/* Background noise texture overlay */}
          <div 
            className="fixed inset-0 pointer-events-none z-0 opacity-[0.015]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Ambient gradient orbs - animated */}
          <div className="fixed top-1/4 -left-32 w-96 h-96 bg-cyan-500/5 rounded-full blur-[128px] pointer-events-none animate-pulse" />
          <div className="fixed bottom-1/4 -right-32 w-96 h-96 bg-purple-500/5 rounded-full blur-[128px] pointer-events-none animate-pulse" style={{ animationDelay: "2s" }} />
          <div className="fixed top-3/4 left-1/3 w-64 h-64 bg-purple-500/3 rounded-full blur-[100px] pointer-events-none animate-pulse" style={{ animationDelay: "4s" }} />

          {/* Content */}
          <div className="relative z-10">
            <Header />
            <Hero />
            <WorkGrid />
            <TechMarquee />
            <Footer />
          </div>
        </main>
      </SmoothScroll>
    </>
  )
}
