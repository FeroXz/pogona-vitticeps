"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "terracotta" | "spinifex" | "ochre" | "default"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "badge",
        {
          "badge-terracotta": variant === "terracotta",
          "badge-spinifex": variant === "spinifex",
          "badge-ochre": variant === "ochre",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }