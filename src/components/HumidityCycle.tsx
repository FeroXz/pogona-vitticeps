"use client"

import { useLanguage } from "@/i18n/language-provider"

// 24 humidity readings (every hour), matched to Day RH 30–40% / Night RH 50–60%
const values = [52, 53, 54, 55, 55, 54, 50, 44, 38, 34, 32, 30, 30, 31, 33, 36, 41, 47, 51, 53, 54, 55, 54, 52]

export function HumidityCycle() {
  const { isDe } = useLanguage()
  const width = 420
  const height = 150
  const pad = 44
  const minVal = 20
  const maxVal = 60

  const x = (i: number) => pad + (i / (values.length - 1)) * (width - 2 * pad)
  const y = (v: number) => height - pad - ((v - minVal) / (maxVal - minVal)) * (height - 2 * pad)
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(" ")

  const dayStart = x(6)
  const dayEnd = x(20)

  return (
    <section className="mt-10 border border-border rounded-xl bg-surface p-6 sm:p-8">
      <h3 className="font-serif text-heading-md text-foreground mb-3">
        {isDe ? "Luftfeuchte über 24 Stunden" : "Humidity over 24 hours"}
      </h3>
      <p className="text-body-sm text-muted-foreground mb-6 max-w-[46ch]">
        {isDe
          ? "Nachts steigt die relative Luftfeuchte, tagsüber sinkt sie wieder. Das Feuchtversteck hält die Nachthöhle feucht."
          : "Relative humidity rises at night and falls during the day. The humid hide keeps the night retreat moist."}
      </p>
      <div className="w-full">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={isDe ? "Luftfeuchte über den Tag" : "Humidity over the day"}
        >
          {/* Day zone shading */}
          <rect
            x={dayStart}
            y={pad}
            width={dayEnd - dayStart}
            height={height - 2 * pad}
            fill="rgb(var(--accent))"
            fillOpacity={0.07}
          />
          {/* Grid lines */}
          {[30, 40, 50, 60].map((v) => (
            <line
              key={v}
              x1={pad}
              x2={width - pad}
              y1={y(v)}
              y2={y(v)}
              stroke="rgb(var(--border))"
              strokeWidth="1"
            />
          ))}
          <text x={pad - 8} y={y(30) + 3} fontSize="9" fill="rgb(var(--fg-muted))" textAnchor="end">
            30%
          </text>
          <text x={pad - 8} y={y(50) + 3} fontSize="9" fill="rgb(var(--fg-muted))" textAnchor="end">
            50%
          </text>
          {/* Line */}
          <polyline
            points={points}
            fill="none"
            stroke="rgb(var(--forest))"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Dots every 4h */}
          {values.map((v, i) => (
            <circle
              key={i}
              cx={x(i)}
              cy={y(v)}
              r={3}
              fill="rgb(var(--foreground))"
              opacity={i % 4 === 0 ? 1 : 0.45}
            />
          ))}
          {/* X axis labels */}
          {[0, 6, 12, 18, 24].map((h) => (
            <text
              key={h}
              x={x(h)}
              y={height - 4}
              fontSize="9"
              fill="rgb(var(--fg-muted))"
              textAnchor="middle"
            >
              {h}:00
            </text>
          ))}
        </svg>
      </div>
    </section>
  )
}
