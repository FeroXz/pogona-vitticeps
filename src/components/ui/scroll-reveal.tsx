"use client"

import React, { useEffect, useRef, useState, type ReactNode, type ReactElement } from "react"

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  threshold?: number
  rootMargin?: string
  once?: boolean
  direction?: "up" | "down" | "left" | "right" | "scale"
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  threshold = 0,
  rootMargin = "0px 0px -24px 0px",
  once = true,
  direction = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (element.getBoundingClientRect().top < window.innerHeight * 1.05 || typeof IntersectionObserver === "undefined") {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          setTimeout(() => setIsVisible(true), delay)
          if (once) observer.unobserve(element)
        } else if (!once) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [delay, threshold, rootMargin, once])

  const directionClasses = {
    up: "translate-y-8",
    down: "-translate-y-8",
    left: "translate-x-8",
    right: "-translate-x-8",
    scale: "scale-95",
  }

  return (
    <div
      ref={ref}
      className={`
        transition-all duration-700 ease-out
        ${isVisible ? "opacity-100 translate-y-0 scale-100" : `opacity-0 ${directionClasses[direction]}`}
        ${className}
      `}
    >
      {children}
    </div>
  )
}

interface StaggerContainerProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: "up" | "down" | "left" | "right" | "scale"
}

export function StaggerContainer({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (element.getBoundingClientRect().top < window.innerHeight * 1.05 || typeof IntersectionObserver === "undefined") {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          setTimeout(() => setIsVisible(true), delay)
          observer.unobserve(element)
        }
      },
      { threshold: 0, rootMargin: "0px 0px -24px 0px" }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [delay])

  const directionClasses = {
    up: "translate-y-6",
    down: "-translate-y-6",
    left: "translate-x-6",
    right: "-translate-x-6",
    scale: "scale-95",
  }

  return (
    <div ref={ref} className={className}>
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child
        const childElement = child as ReactElement<any>
        return React.cloneElement(childElement, {
          className: `
            transition-all duration-700 ease-out
            ${isVisible ? "opacity-100 translate-y-0 scale-100" : `opacity-0 ${directionClasses[direction]}`}
            ${childElement.props.className || ""}
          `,
          style: {
            ...childElement.props.style,
            transitionDelay: `${delay + index * 100}ms`,
          },
        })
      })}
    </div>
  )
}