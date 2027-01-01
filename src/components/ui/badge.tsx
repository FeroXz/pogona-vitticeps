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
        {
          "tag-terracotta": variant === "terracotta",
          "tag-forest": variant === "spinifex",
          "tag-ochre": variant === "ochre",
          "tag-neutral": variant === "default",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
