"use client"

import type React from "react"

import Link from "next/link"
import { Lock, BookOpen, Zap } from "lucide-react"
import Navigation from "@/components/navigation"
import { useEffect, useRef } from "react"

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const binaryRainRef = useRef<HTMLDivElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const featureCardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("scroll-animate-in")
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    const elements = document.querySelectorAll(".scroll-animate")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const background = backgroundRef.current
    if (!background) return

    const createFloatingParticle = () => {
      const particle = document.createElement("div")
      const size = 4 + Math.random() * 12
      const duration = 8 + Math.random() * 12
      const delay = Math.random() * 5
      const left = Math.random() * 100
      const top = Math.random() * 100
      const colors = ["rgba(0, 217, 255, 0.6)", "rgba(0, 255, 136, 0.6)", "rgba(255, 0, 110, 0.6)"]
      const color = colors[Math.floor(Math.random() * colors.length)]

      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        top: ${top}%;
        background: ${color};
        border-radius: 50%;
        box-shadow: 0 0 ${size * 2}px ${color};
        animation: float3D ${duration}s ease-in-out infinite;
        animation-delay: ${delay}s;
        will-change: transform;
        pointer-events: none;
      `

      background.appendChild(particle)
    }

    for (let i = 0; i < 20; i++) {
      createFloatingParticle()
    }

    const interval = setInterval(createFloatingParticle, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const background = backgroundRef.current
    if (!background) return

    for (let i = 0; i < 5; i++) {
      const cube = document.createElement("div")
      const size = 40 + Math.random() * 80
      const left = Math.random() * 100
      const top = Math.random() * 100
      const duration = 15 + Math.random() * 10
      const colors = ["rgba(0, 217, 255, 0.15)", "rgba(0, 255, 136, 0.15)", "rgba(255, 0, 110, 0.15)"]
      const color = colors[Math.floor(Math.random() * colors.length)]

      cube.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        top: ${top}%;
        border: 2px solid ${color};
        background: linear-gradient(135deg, ${color} 0%, transparent 100%);
        animation: rotateCube ${duration}s linear infinite;
        will-change: transform;
        pointer-events: none;
        transform-style: preserve-3d;
      `

      background.appendChild(cube)
    }
  }, [])

  useEffect(() => {
    const binaryRain = binaryRainRef.current
    if (!binaryRain) return

    const createBinaryChar = () => {
      const char = document.createElement("div")
      const binaryChars = ["0", "1", "0", "1", "1", "0", "1", "0"]
      const randomChar = binaryChars[Math.floor(Math.random() * binaryChars.length)]
      const randomLeft = Math.random() * 100
      const randomDelay = Math.random() * 2
      const randomDuration = 4 + Math.random() * 2

      char.className = "binary-char"
      char.textContent = randomChar
      char.style.left = `${randomLeft}%`
      char.style.animationDelay = `${randomDelay}s`
      char.style.animationDuration = `${randomDuration}s`
      char.style.opacity = `${0.4 + Math.random() * 0.6}`

      binaryRain.appendChild(char)

      setTimeout(() => char.remove(), (randomDelay + randomDuration) * 1000)
    }

    const interval = setInterval(createBinaryChar, 30)

    return () => clearInterval(interval)
  }, [])

  const handleBackgroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return

    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const animationType = Math.floor(Math.random() * 4)

    if (animationType === 0) {
      for (let ring = 0; ring < 3; ring++) {
        setTimeout(() => {
          const shockwave = document.createElement("div")
          shockwave.className = "shockwave"
          shockwave.style.left = `${x}px`
          shockwave.style.top = `${y}px`
          shockwave.style.transform = "translate(-50%, -50%)"
          shockwave.style.borderColor = ring % 2 === 0 ? "rgba(0, 217, 255, 0.8)" : "rgba(0, 255, 136, 0.8)"
          heroRef.current?.appendChild(shockwave)
          setTimeout(() => shockwave.remove(), 800)
        }, ring * 150)
      }
    } else if (animationType === 1) {
      for (let i = 0; i < 16; i++) {
        const particle = document.createElement("div")
        const angle = (i / 16) * Math.PI * 2
        const distance = 150
        const tx = Math.cos(angle) * distance
        const ty = Math.sin(angle) * distance

        particle.className = "spiral-particle"
        particle.style.left = `${e.clientX}px`
        particle.style.top = `${e.clientY}px`
        particle.style.width = "8px"
        particle.style.height = "8px"
        particle.style.background =
          i % 3 === 0 ? "rgba(0, 217, 255, 0.9)" : i % 3 === 1 ? "rgba(0, 255, 136, 0.9)" : "rgba(255, 0, 110, 0.9)"
        particle.style.setProperty("--tx", `${tx}px`)
        particle.style.setProperty("--ty", `${ty}px`)

        document.body.appendChild(particle)
        setTimeout(() => particle.remove(), 1200)
      }
    } else if (animationType === 2) {
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          const pulse = document.createElement("div")
          pulse.className = "magnetic-pulse"
          pulse.style.left = `${x}px`
          pulse.style.top = `${y}px`
          pulse.style.width = `${20 + i * 25}px`
          pulse.style.height = `${20 + i * 25}px`
          pulse.style.borderColor =
            i % 3 === 0 ? "rgba(0, 255, 136, 0.8)" : i % 3 === 1 ? "rgba(0, 217, 255, 0.8)" : "rgba(255, 0, 110, 0.8)"
          pulse.style.transform = "translate(-50%, -50%)"
          heroRef.current?.appendChild(pulse)
          setTimeout(() => pulse.remove(), 600)
        }, i * 80)
      }
    } else {
      for (let i = 0; i < 12; i++) {
        const burst = document.createElement("div")
        const angle = (i / 12) * Math.PI * 2
        const distance = 80
        const tx = Math.cos(angle) * distance
        const ty = Math.sin(angle) * distance

        burst.className = "radial-burst"
        burst.style.left = `${x}px`
        burst.style.top = `${y}px`
        burst.style.width = "4px"
        burst.style.height = "20px"
        burst.style.background = "rgba(0, 217, 255, 0.8)"
        burst.style.setProperty("--tx", `${tx}px`)
        burst.style.setProperty("--ty", `${ty}px`)
        burst.style.setProperty("--angle", `${(i / 12) * 360}deg`)

        heroRef.current?.appendChild(burst)
        setTimeout(() => burst.remove(), 1000)
      }
    }
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const animationType = Math.floor(Math.random() * 5)

      if (animationType === 0 && Math.random() > 0.6) {
        // Magnetic attraction effect
        const magnetic = document.createElement("div")
        const angle = Math.random() * Math.PI * 2
        const distance = 40 + Math.random() * 60
        const mx = Math.cos(angle) * distance
        const my = Math.sin(angle) * distance

        magnetic.style.cssText = `
          position: fixed;
          left: ${e.clientX}px;
          top: ${e.clientY}px;
          width: 6px;
          height: 6px;
          background: rgba(0, 217, 255, 0.9);
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(0, 217, 255, 0.8);
          animation: magneticAttraction 0.8s ease-in forwards;
          pointer-events: none;
          will-change: transform;
        `
        magnetic.style.setProperty("--mx", `${mx}px`)
        magnetic.style.setProperty("--my", `${my}px`)
        document.body.appendChild(magnetic)
        setTimeout(() => magnetic.remove(), 800)
      } else if (animationType === 1 && Math.random() > 0.65) {
        // Wave trail effect
        const wave = document.createElement("div")
        wave.style.cssText = `
          position: fixed;
          left: ${e.clientX}px;
          top: ${e.clientY}px;
          width: 8px;
          height: 8px;
          background: rgba(0, 255, 136, 0.8);
          border-radius: 50%;
          animation: waveTrail 0.6s ease-out forwards;
          pointer-events: none;
          will-change: transform;
        `
        document.body.appendChild(wave)
        setTimeout(() => wave.remove(), 600)
      } else if (animationType === 2 && Math.random() > 0.7) {
        // Pulse ring effect
        const ring = document.createElement("div")
        ring.style.cssText = `
          position: fixed;
          left: ${e.clientX}px;
          top: ${e.clientY}px;
          width: 12px;
          height: 12px;
          border: 2px solid rgba(255, 0, 110, 0.8);
          border-radius: 50%;
          animation: pulseRing 0.7s ease-out forwards;
          pointer-events: none;
          will-change: transform;
        `
        document.body.appendChild(ring)
        setTimeout(() => ring.remove(), 700)
      } else if (animationType === 3 && Math.random() > 0.75) {
        // Spiral trail effect
        const spiral = document.createElement("div")
        spiral.style.cssText = `
          position: fixed;
          left: ${e.clientX}px;
          top: ${e.clientY}px;
          width: 4px;
          height: 4px;
          background: rgba(0, 217, 255, 0.7);
          border-radius: 50%;
          animation: spiralTrail 0.8s ease-out forwards;
          pointer-events: none;
          will-change: transform;
        `
        document.body.appendChild(spiral)
        setTimeout(() => spiral.remove(), 800)
      } else if (animationType === 4 && Math.random() > 0.8) {
        // Lightning bolt effect
        const lightning = document.createElement("div")
        const randomX = (Math.random() - 0.5) * 30
        lightning.style.cssText = `
          position: fixed;
          left: ${e.clientX + randomX}px;
          top: ${e.clientY}px;
          width: 2px;
          height: 30px;
          background: linear-gradient(to bottom, rgba(0, 255, 136, 0.9), transparent);
          animation: lightningBolt 0.5s ease-out forwards;
          pointer-events: none;
          will-change: transform;
        `
        document.body.appendChild(lightning)
        setTimeout(() => lightning.remove(), 500)
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div
        ref={backgroundRef}
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(0, 217, 255, 0.05) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />

      <div ref={binaryRainRef} className="binary-rain" />

      <Navigation />

      {/* Hero Section */}
      <section
        ref={heroRef}
        onClick={handleBackgroundClick}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 cursor-pointer"
      >
        <div className="absolute inset-0 opacity-0" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6 inline-block">
            <span className="text-primary text-sm font-bold tracking-widest">WELCOME TO THE FUTURE</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
            <span className="text-primary">Tech</span>
            <span className="text-secondary">Learner</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Master cybersecurity and advanced tech skills with industry-leading courses designed for the modern tech 
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/courses"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover-glow hover:scale-105 transition-transform"
            >
              Explore Courses
            </Link>
            <Link
              href="/admin"
              className="px-8 py-4 border-2 border-secondary text-secondary rounded-lg font-bold text-lg hover:bg-secondary hover:text-secondary-foreground transition-all"
            >
              Admin Panel
            </Link>
          </div>

          {/* Feature cards */}
          <div ref={featureCardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="scroll-animate cyber-border p-6 rounded-lg bg-card/50 backdrop-blur hover-glow">
              <Zap className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Expert Instructors</h3>
              <p className="text-sm text-muted-foreground">Learn from industry professionals</p>
            </div>
            <div className="scroll-animate cyber-border p-6 rounded-lg bg-card/50 backdrop-blur hover-glow">
              <BookOpen className="w-8 h-8 text-secondary mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Comprehensive Content</h3>
              <p className="text-sm text-muted-foreground">From basics to advanced techniques</p>
            </div>
            <div className="scroll-animate cyber-border p-6 rounded-lg bg-card/50 backdrop-blur hover-glow">
              <Lock className="w-8 h-8 text-accent mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Secure Learning</h3>
              <p className="text-sm text-muted-foreground">Protected and encrypted platform</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 text-center text-muted-foreground">
        <p>
          &copy; 2025 TechLearner. All rights reserved. | Made with passion by Krishna | Securing the future, one course
          at a time.
        </p>
      </footer>
    </main>
  )
}
