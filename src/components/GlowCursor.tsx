"use client"

import { useEffect, useRef, useState } from "react"

export function GlowCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  useEffect(() => {
    if (glowRef.current) {
      glowRef.current.style.transform = `translate(${mousePos.x}px, ${mousePos.y}px)`
    }
  }, [mousePos])

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] transition-transform duration-150 ease-out"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
      }}
      aria-hidden="true"
    >
      <div
        className="w-40 h-40 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(196,90,59,0.15) 0%, rgba(196,90,59,0.08) 30%, rgba(212,165,116,0.05) 60%, transparent 100%)",
          filter: "blur(20px)",
          mixBlendMode: "screen",
        }}
      />
    </div>
  )
}