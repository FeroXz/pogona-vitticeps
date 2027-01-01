"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sun, Scale, Ruler, Clock, MapPin, Shield, Sparkles } from "lucide-react"

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  color: string
  hue: number
  baseOpacity: number
}

interface MousePosition {
  x: number
  y: number
}

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | undefined>(undefined)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [mousePos, setMousePos] = useState<MousePosition>({ x: 0, y: 0 })
  const [mouseInHero, setMouseInHero] = useState(false)

  // Particle system with mouse interaction
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const particles: Particle[] = []
    const colors = [
      { base: 18, sat: 85, light: 55 },   // terracotta
      { base: 35, sat: 75, light: 55 },   // ochre
      { base: 95, sat: 45, light: 45 },   // spinifex
      { base: 18, sat: 70, light: 35 },   // deep terracotta
    ]

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.scale(dpr, dpr)
    }

    const initParticles = () => {
      particles.length = 0
      const count = Math.min(100, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 12000))
      for (let i = 0; i < count; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)]
        const baseOpacity = Math.random() * 0.4 + 0.05
        particles.push({
          x: Math.random() * canvas.offsetWidth,
          y: Math.random() * canvas.offsetHeight,
          size: Math.random() * 4 + 0.5,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          opacity: baseOpacity,
          baseOpacity,
          color: `hsl(${color.base}, ${color.sat}%, ${color.light}%)`,
          hue: color.base,
        })
      }
    }

    const animate = () => {
      if (!ctx) return
      const width = canvas.offsetWidth
      const height = canvas.offsetHeight
      
      ctx.clearRect(0, 0, width, height)

      // Draw aurora-like gradient background
      const gradient = ctx.createRadialGradient(
        width * 0.3, height * 0.2, 0,
        width * 0.3, height * 0.2, Math.max(width, height) * 0.9
      )
      gradient.addColorStop(0, "rgba(196, 90, 59, 0.04)")
      gradient.addColorStop(0.3, "rgba(212, 165, 116, 0.02)")
      gradient.addColorStop(0.6, "rgba(100, 140, 100, 0.015)")
      gradient.addColorStop(1, "transparent")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      // Mouse attraction/repulsion
      particles.forEach((p) => {
        let dx = mousePos.x - p.x
        let dy = mousePos.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const maxInfluence = 200

        if (mouseInHero && dist < maxInfluence) {
          const force = (1 - dist / maxInfluence) * 0.5
          dx *= force
          dy *= force
          p.x += dx * 0.02
          p.y += dy * 0.02
          p.opacity = Math.min(p.baseOpacity * 2, 0.8)
        } else {
          p.opacity = p.baseOpacity
        }

        // Natural drift
        p.x += p.speedX
        p.y += p.speedY

        // Subtle scroll parallax
        const parallaxX = scrollProgress * 15 * (Math.random() - 0.5)
        const parallaxY = scrollProgress * 10 * (Math.random() - 0.5)
        p.x += parallaxX * 0.005
        p.y += parallaxY * 0.005

        // Wrap around
        if (p.x < -50) p.x = width + 50
        if (p.x > width + 50) p.x = -50
        if (p.y < -50) p.y = height + 50
        if (p.y > height + 50) p.y = -50

        // Subtle size pulse
        const pulseSize = p.size * (1 + Math.sin(Date.now() * 0.0008 + p.hue) * 0.15)

        ctx.beginPath()
        ctx.arc(p.x, p.y, pulseSize, 0, Math.PI * 2)
        
        // Gradient fill for particles
        const particleGradient = ctx.createRadialGradient(
          p.x, p.y, 0,
          p.x, p.y, pulseSize
        )
        particleGradient.addColorStop(0, p.color.replace(/[\d.]+\)$/, `${p.opacity})`))
        particleGradient.addColorStop(1, p.color.replace(/[\d.]+\)$/, `0)`))
        ctx.fillStyle = particleGradient
        ctx.fill()
      })

      // Connection lines with mouse influence
      ctx.globalAlpha = 0.25
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxDist = 140 + scrollProgress * 60

          // Highlight connections near mouse
          let opacityMultiplier = 1
          if (mouseInHero) {
            const mouseDist1 = Math.sqrt((particles[i].x - mousePos.x) ** 2 + (particles[i].y - mousePos.y) ** 2)
            const mouseDist2 = Math.sqrt((particles[j].x - mousePos.x) ** 2 + (particles[j].y - mousePos.y) ** 2)
            if (mouseDist1 < 150 || mouseDist2 < 150) {
              opacityMultiplier = 2.5
            }
          }

          if (dist < maxDist) {
            const opacity = 0.1 * (1 - dist / maxDist) * (1 - scrollProgress * 0.2) * opacityMultiplier
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(196, 90, 59, ${opacity})`
            ctx.lineWidth = dist < 60 ? 1 : 0.5
            ctx.stroke()
          }
        }
      }
      ctx.globalAlpha = 1

      animationRef.current = requestAnimationFrame(animate)
    }

    resize()
    initParticles()
    animate()

    // Track scroll for parallax
    const handleScroll = () => {
      const hero = document.querySelector('#hero') as HTMLElement
      if (hero) {
        const rect = hero.getBoundingClientRect()
        const progress = Math.max(0, Math.min(1, 1 - rect.bottom / window.innerHeight))
        setScrollProgress(progress)
      }
    }

    // Track mouse position
    const handleMouseMove = (e: MouseEvent) => {
      const canvas = canvasRef.current
      if (canvas) {
        const rect = canvas.getBoundingClientRect()
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
        setMouseInHero(true)
      }
    }

    const handleMouseLeave = () => {
      setMouseInHero(false)
    }

    window.addEventListener("resize", () => {
      resize()
      initParticles()
    })
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
      window.removeEventListener("resize", resize)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  // Intersection observer for entrance animations
  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const quickFacts = [
    { icon: MapPin, label: "Distribution", value: "Central Australia" },
    { icon: Ruler, label: "Adult size", value: "40–60 cm" },
    { icon: Scale, label: "Weight", value: "350–600 g" },
    { icon: Clock, label: "Lifespan", value: "10–15 years" },
    { icon: Sun, label: "Activity", value: "Diurnal" },
    { icon: Shield, label: "Status", value: "IUCN LC" },
  ]

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated canvas background with particle system */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Aurora gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none bg-aurora animate-float"
        aria-hidden="true"
        style={{ animationDuration: "20s" }}
      />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.12) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Scanline overlay for texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 container-wide py-20">
        <div className="max-w-[70ch]">
          {/* Badge with shiny text */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in-up" style={{ animationDelay: isVisible ? "0ms" : "200ms" }}>
            <Sparkles className="h-4 w-4 text-terracotta-500 animate-pulse-glow" />
            <span className="font-sans text-label-sm shiny-text">
              Pogona vitticeps
            </span>
            <Separator orientation="vertical" className="h-5 bg-border/50 mx-2" />
            <span className="text-caption text-[rgb(var(--muted-foreground))]">Zentralbartagame</span>
          </div>

          {/* Main headline with masked heading effect */}
          <h1 className="txt-display-xl font-display font-medium tracking-tight mb-6 animate-fade-in-up" style={{ animationDelay: isVisible ? "100ms" : "300ms" }}>
            <i className="species-name masked-heading">{'Pogona vitticeps'}</i>
            <br />
            <span className="font-normal txt-display-lg text-[rgb(var(--foreground))]/90 shiny-text">Central Bearded Dragon</span>
          </h1>

          {/* Subtitle */}
          <p className="txt-body-lg text-[rgb(var(--muted-foreground))] max-w-prose mb-12 animate-fade-in-up" style={{ animationDelay: isVisible ? "200ms" : "400ms" }}>
            The definitive digital field guide for the most kept lizard in herpetoculture.
            <br className="hidden sm:block" />
            Taxonomy, husbandry, nutrition, behavior, and conservation — authored with scientific rigor.
          </p>

          {/* CTA Buttons with magnet effect */}
          <div className="flex flex-col sm:flex-row items-center justify-start gap-4 animate-fade-in-up" style={{ animationDelay: isVisible ? "300ms" : "500ms" }}>
            <Button size="lg" className="btn-magnet gap-3 group relative overflow-hidden">
              <span className="relative z-10">Begin exploration</span>
              <ChevronDown className="h-5 w-5 transition-transform group-hover:translate-y-1 relative z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-terracotta-500/20 to-ochre-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent btn-magnet">
              View taxonomy
            </Button>
          </div>

          {/* Quick facts grid with stagger animation */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 stagger-children animate-fade-in-up" style={{ animationDelay: isVisible ? "400ms" : "600ms" }}>
            {quickFacts.map((fact, index) => (
              <div
                key={fact.label}
                className="group relative flex items-center gap-3 p-4 rounded-xl liquid-glass-card card-hover transition-all duration-500 hover:scale-102 hover:border-terracotta-500/40"
                style={{ transitionDelay: `${50 + index * 50}ms` }}
              >
                <div className="relative flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-terracotta-500/20 to-ochre-500/20 flex items-center justify-center group-hover:from-terracotta-500/40 group-hover:to-ochre-500/40 transition-colors duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-terracotta-500/10 to-ochre-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <fact.icon className="h-6 w-6 text-terracotta-500 group-hover:text-terracotta-400 transition-colors relative z-10" />
                </div>
                <div className="min-w-0">
                  <p className="text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">{fact.label}</p>
                  <p className="font-sans text-label font-medium text-[rgb(var(--foreground))] truncate shiny-text">{fact.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll indicator with enhanced animation */}
          <button
            onClick={() => document.getElementById('taxonomy')?.scrollIntoView({ behavior: 'smooth' })}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[rgb(var(--muted-foreground))]/60 hover:text-[rgb(var(--foreground))] transition-colors animate-bounce group"
            aria-label="Scroll to taxonomy"
          >
            <ChevronDown className="h-8 w-8 group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-1 h-6 bg-gradient-to-t from-terracotta-500 to-transparent opacity-30 animate-pulse" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-px h-4 bg-gradient-to-b from-terracotta-500 to-transparent opacity-50" />
          </button>
        </div>
      </div>
    </section>
  )
}