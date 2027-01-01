"use client"

import { getConservationData } from "@/data/conservation"
import { useLanguage } from "@/i18n/language-provider"

function isMedium(severity: string) {
  return severity === "Medium" || severity === "Mittel" || severity === "Gering–Mittel"
}

function barScore(severity: string) {
  if (isMedium(severity)) return 100
  return 50
}

export function ThreatSeverityChart() {
  const { lang, isDe } = useLanguage()
  const { threats } = getConservationData(lang)

  const width = 420
  const height = 210
  const padLeft = 130
  const padRight = 20
  const padTop = 30
  const padBottom = 30
  const maxScore = 100

  return (
    <section className="mt-10 border border-border rounded-xl bg-surface p-6 sm:p-8">
      <h3 className="font-serif text-heading-md text-foreground mb-4">
        {isDe ? "Bedrohungen nach Schweregrad" : "Threats by severity"}
      </h3>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={isDe ? "Bedrohungen nach Schweregrad" : "Threats by severity"}
      >
        {/* Grid lines */}
        {[25, 50, 75, 100].map((s) => (
          <line
            key={s}
            x1={padLeft}
            x2={width - padRight}
            y1={height - padBottom - (s / maxScore) * (height - padTop - padBottom)}
            y2={height - padBottom - (s / maxScore) * (height - padTop - padBottom)}
            stroke="rgb(var(--border))"
            strokeWidth="1"
          />
        ))}
        <text x={padLeft - 8} y={height - padBottom - 3} fontSize="9" fill="rgb(var(--fg-muted))" textAnchor="end">
          0
        </text>
        <text x={padLeft - 8} y={height - padBottom - (50 / maxScore) * (height - padTop - padBottom) + 3}
          fontSize="9"
          fill="rgb(var(--fg-muted))"
          textAnchor="end"
        >
          50
        </text>
        <text x={padLeft - 8} y={padTop + 3} fontSize="9" fill="rgb(var(--fg-muted))" textAnchor="end">
          100
        </text>

        {threats.map((t, i) => {
          const score = barScore(t.severity)
          const barX = padLeft
          const barY = height - padBottom - (score / maxScore) * (height - padTop - padBottom)
          const barW = (score / maxScore) * (width - padLeft - padRight)
          const cy = height - padBottom - (score / maxScore) * (height - padTop - padBottom) - 14 - i * 34
          const label = lang === "de" ? t.threat : t.threat
          const sevLabel = isDe
            ? t.severity === "Gering–Mittel"
              ? "Gering–Mittel"
              : t.severity === "Mittel"
                ? "Mittel"
                : "Gering"
            : t.severity
          const color = isMedium(t.severity) ? "rgb(var(--forest))" : "rgb(var(--muted))"

          return (
            <g key={i}>
              <rect
                x={barX}
                y={barY}
                width={barW}
                height={10}
                fill={color}
                rx={2}
              />
              <text x={padLeft - 10} y={cy + 3.5} fontSize="10" fill="rgb(var(--foreground))" textAnchor="end">
                {label}
              </text>
              <text x={padLeft + barW + 8} y={cy + 3.5} fontSize="9" fill={color}>
                {sevLabel}
              </text>
            </g>
          )
        })}
      </svg>
      <p className="mt-3 text-caption text-muted-foreground max-w-[46ch]">
        {isDe
          ? "Balkenlänge entspricht der eingeschätzten Schwere der Bedrohung."
          : "Bar length reflects the estimated severity of each threat."}
      </p>
    </section>
  )
}
