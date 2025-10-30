"use client"

import Link from "next/link"
import { Mail, Github, ArrowLeft } from "lucide-react"
import Navigation from "@/components/navigation"
import { useEffect, useRef } from "react"

export default function About() {
  const pageRef = useRef<HTMLDivElement>(null)
  const binaryRainRef = useRef<HTMLDivElement>(null)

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

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.5) {
        const trail = document.createElement("div")
        trail.className = "cursor-trail"
        trail.style.left = `${e.clientX}px`
        trail.style.top = `${e.clientY}px`
        trail.style.width = "10px"
        trail.style.height = "10px"
        trail.style.background =
          Math.random() > 0.33
            ? "rgba(0, 217, 255, 0.8)"
            : Math.random() > 0.5
              ? "rgba(0, 255, 136, 0.8)"
              : "rgba(255, 0, 110, 0.8)"
        trail.style.setProperty("--depth", `${Math.random() * 50}px`)
        document.body.appendChild(trail)
        setTimeout(() => trail.remove(), 600)
      }

      if (Math.random() > 0.7) {
        for (let i = 0; i < 2; i++) {
          const orbit = document.createElement("div")
          orbit.className = "cursor-orbit"
          orbit.style.left = `${e.clientX}px`
          orbit.style.top = `${e.clientY}px`
          orbit.style.width = "6px"
          orbit.style.height = "6px"
          orbit.style.background = i % 2 === 0 ? "rgba(0, 255, 136, 0.9)" : "rgba(255, 0, 110, 0.9)"
          orbit.style.setProperty("--rotation", `${Math.random() * 360}deg`)
          document.body.appendChild(orbit)
          setTimeout(() => orbit.remove(), 1500)
        }
      }

      if (Math.random() > 0.75) {
        const glow = document.createElement("div")
        glow.className = "cursor-glow-particle"
        glow.style.left = `${e.clientX}px`
        glow.style.top = `${e.clientY}px`
        glow.style.width = "12px"
        glow.style.height = "12px"
        glow.style.background = "rgba(0, 217, 255, 0.6)"
        glow.style.setProperty("--depth", `${Math.random() * 60}px`)
        document.body.appendChild(glow)
        setTimeout(() => glow.remove(), 800)
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div ref={binaryRainRef} className="binary-rain" />

      <Navigation />

      {/* About Section */}
      <section
        ref={pageRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-4"
      >
        <div className="relative z-10 max-w-4xl w-full">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-black mb-4">
              <span className="text-primary">About</span> <span className="text-secondary">Me</span>
            </h1>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </div>

          <div className="cyber-border p-8 md:p-12 rounded-lg bg-card/50 backdrop-blur">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  <span className="text-primary">Krishna</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Hi! I'm Krishna, a simple developer passionate about building useful web applications and learning new
                  technologies. I created TechLearner as a platform to share knowledge and help others learn programming
                  and development skills in a practical way.
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  I believe in making technology education accessible and hands-on. Through TechLearner, I aim to
                  provide quality courses that combine theory with practical projects, helping developers at all levels
                  improve their skills.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Whether you're just starting your coding journey or looking to expand your skillset, I'm here to help
                  you grow as a developer. Let's build something amazing together!
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="mailto:contact@techlearner.com"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover-glow hover:scale-105 transition-transform"
                  >
                    <Mail className="w-5 h-5" />
                    Contact Me
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-secondary text-secondary rounded-lg font-semibold hover:bg-secondary hover:text-secondary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                    GitHub
                  </a>
                </div>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="w-56 h-56 rounded-lg cyber-border bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center hover-glow">
                  <div className="text-center">
                    <div className="text-7xl font-black text-primary mb-2">K</div>
                    <p className="text-secondary font-bold text-xl">Krishna</p>
                    <p className="text-muted-foreground text-sm mt-2">Simple Developer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Back to Home */}
          <div className="text-center mt-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 text-center text-muted-foreground">
        <p>
          &copy; 2025 TechLearner. All rights reserved. | Made with passion by Krishna | Building better developers, one
          course at a time.
        </p>
      </footer>
    </main>
  )
}
