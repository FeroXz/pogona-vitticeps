"use client"

import { useEffect, useRef } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Sun, Scale, Ruler, Clock, MapPin, Shield } from "lucide-react"

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const particles: Array<{
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      opacity: number
      color: string
    }> = []

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    const initParticles = () => {
      particles.length = 0
      const count = Math.min(60, Math.floor((canvas.width * canvas.height) / 20000))
      const colors = ["#C45A3B", "#D4A574", "#6B8E5C", "#8B3E2B"]
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2.5 + 0.5,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          opacity: Math.random() * 0.4 + 0.05,
          color: colors[Math.floor(Math.random() * colors.length)],
        })
      }
    }

    const animate = () => {
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.speedX
        p.y += p.speedY

        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.opacity
        ctx.fill()
      })

      ctx.globalAlpha = 1

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(196, 90, 59, ${0.08 * (1 - dist / 100)})`
            ctx.lineWidth = 0.4
            ctx.stroke()
          }
        }
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    resize()
    initParticles()
    animate()

    window.addEventListener("resize", () => {
      resize()
      initParticles()
    })

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
      window.removeEventListener("resize", resize)
    }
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
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 bg-gradient-to-br from-terracotta-500/5 via-transparent to-ochre-500/5 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 container-wide py-12">
        <div className="max-w-[70ch]">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgb(var(--background))]/80 backdrop-blur border border-border mb-8 animate-fade-in-up">
            <span className="font-sans text-label-sm text-[rgb(var(--foreground))]">
              <span className="relative">
                <span className="absolute inset-0 bg-gradient-to-r from-terracotta-500 to-ochre-500 bg-clip-text text-transparent">
                  Pogona vitticeps
                </span>
              </span>
            </span>
            <Separator orientation="vertical" className="h-5 bg-border mx-2" />
            <span className="text-caption text-[rgb(var(--muted-foreground))]">Zentralbartagame</span>
          </div>

          <h1 className="txt-display-lg font-display font-medium tracking-tight text-[rgb(var(--foreground))] mb-6 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            <i className="species-name">Pogona vitticeps</i>
            <br />
            <span className="font-normal txt-display-sm">Central Bearded Dragon</span>
          </h1>

          <p className="txt-body-lg text-[rgb(var(--muted-foreground))] max-w-prose mb-10 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            The definitive digital field guide for the most kept lizard in herpetoculture.
            Taxonomy, husbandry, nutrition, behavior, and conservation — authored with scientific rigor.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-start gap-4 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            <Button size="lg" className="gap-2 bg-terracotta-500 hover:bg-terracotta-600 active:bg-terracotta-700 text-terracotta-50 border-0">
              <span>Begin exploration</span>
              <ChevronDown className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="secondary" className="bg-[rgb(var(--muted))] hover:bg-[rgb(var(--muted))]/80 border-border">
              View taxonomy
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
            {quickFacts.map((fact) => (
              <div key={fact.label} className="flex items-center gap-3 p-4 rounded-card bg-[rgb(var(--card))] border border-border">
                <div className="flex-shrink-0 w-9 h-9 rounded-tight bg-terracotta-100 dark:bg-terracotta-900/30 flex items-center justify-center">
                  <fact.icon className="h-4 w-4 text-terracotta-500 dark:text-terracotta-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-caption-sm text-[rgb(var(--muted-foreground))] uppercase tracking-wide">{fact.label}</p>
                  <p className="font-sans text-label font-medium text-[rgb(var(--foreground))] truncate">{fact.value}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => document.getElementById("taxonomy")?.scrollIntoView({ behavior: "smooth" })}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-[rgb(var(--muted-foreground))]/50 hover:text-[rgb(var(--foreground))] transition-colors"
            aria-label="Scroll to taxonomy"
          >
            <ChevronDown className="h-7 w-7" />
          </button>
        </div>
      </div>
    </section>
  )
}