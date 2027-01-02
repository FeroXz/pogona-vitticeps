"use client"

import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"
import { useState } from "react"

interface UvbPoint {
  distance: number
  uv: number
  de: [label: string, note: string]
  en: [label: string, note: string]
}

const points: UvbPoint[] = [
  { distance: 15, uv: 5.2, de: ["Nahbereich", "Im Herstellerabstand liegt der UV-Index im wirksamen Bereich."], en: ["Close range", "At manufacturer distance the UV index is in the effective range."] },
  { distance: 25, uv: 3.8, de: ["Mittlerer Bereich", "Noch für den Sonnenplatz geeignet, wenn der Abstand eingehalten wird."], en: ["Mid range", "Still suitable for the basking spot if the distance is kept."] },
  { distance: 35, uv: 2.4, de: ["Grenzbereich", "Unterhalb von UVI 3 sinkt die D₃-Unterstützung spürbar ab."], en: ["Borderline", "Below UVI 3 the D₃ support drops noticeably."] },
  { distance: 45, uv: 1.5, de: ["Zu gering", "Reicht allein nicht für eine zuverlässige D₃-Versorgung aus."], en: ["Too low", "Not sufficient on its own for reliable D₃ provision."] },
  { distance: 55, uv: 0.9, de: ["Unwirksam", "Keine messbare D₃-unterstützende UVB-Strahlung mehr."], en: ["Ineffective", "No measurable D₃-supporting UVB radiation left."] },
]

export function UvbDistribution() {
  const { lang, isDe } = useLanguage()
  const [selected, setSelected] = useState<number | null>(null)

  const point = points.find(p => p.distance === selected)
  const [label, note] = point ? point[lang] : ["", ""]
  const [sourceLabel, sourceHref] = sources.uvbD3

  // Chart geometry
  const width = 440
  const height = 200
  const px = 55
  const py = 40
  const maxD = 60
  const maxUv = 6

  const x = (d: number) => px + (d / maxD) * (width - px * 2)
  const y = (u: number) => height - py - (u / maxUv) * (height - py * 2)

  const polyline = points.map(p => `${x(p.distance).toFixed(1)},${y(p.uv).toFixed(1)}`).join(" ")

  return (
    <figure className="border border-border rounded-xl bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <h3 className="font-serif text-heading-lg text-foreground">
          {isDe ? "UVB-Verteilung im Terrarium" : "UVB distribution in the enclosure"}
        </h3>
        <p className="font-mono text-[11px] text-muted-foreground tabular">
          {isDe ? "Abstand wählen" : "Tap a distance"}
        </p>
      </div>

      <div className="relative max-w-[520px] mx-auto aspect-[1.9]">
        <svg
          viewBox={`0 0 ${width + 60} ${height + 80}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block drop-shadow-sm"
          role="img"
          aria-label={isDe ? "UVB-Verteilung: UV-Index sinkt mit dem Abstand zur Röhre" : "UVB distribution: UV index falls with distance from the tube"}>
          <defs>
            <style>{`
              .uvb-axe { fill: none; stroke: rgb(var(--fg)); stroke-width: 1.4; stroke-linecap: round; }
              .uvb-grid { fill: none; stroke: rgb(var(--border)); stroke-width: 0.8; }
              .uvb-area { fill: rgb(var(--teal) / 0.12); }
              .uvb-line { fill: none; stroke: rgb(var(--teal)); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
              .uvb-band { fill: rgb(var(--accent) / 0.10); }
              .uvb-point { cursor: pointer; fill: rgb(var(--teal)); stroke: rgb(var(--surface)); stroke-width: 1.5; transition: r 0.2s, fill 0.2s; }
              .uvb-point.active { fill: rgb(var(--accent)); r: 7; stroke: rgb(var(--accent-fg)); stroke-width: 2; }
              .uvb-label { font: 600 11px "JetBrains Mono", monospace; fill: rgb(var(--fg-muted)); user-select: none; pointer-events: none; }
              .uvb-tick { font: 600 10px "JetBrains Mono", monospace; fill: rgb(var(--fg-muted)); user-select: none; pointer-events: none; }
              .uvb-tube { fill: none; stroke: rgb(var(--fg)); stroke-width: 2.2; stroke-linejoin: round; }
              .uvb-tube-fill { fill: rgb(var(--teal)); opacity: 0.85; }
            `}</style>
          </defs>

          {/* UVB tube icon */}
          <rect x={x(0) - 12} y={height - py + 24} width="70" height="10" className="uvb-tube" rx="4" />
          <rect x={x(0) - 10} y={height - py + 26} width="66" height="6" className="uvb-tube-fill" rx="3" />
          <text x={x(0) + 25} y={height - py + 42} className="uvb-label" textAnchor="start">{isDe ? "UVB-Röhre" : "UVB tube"}</text>

          {/* Effective band UVI 3-5 */}
          <rect x={x(0)} y={y(3)} width={x(60) - x(0)} height={y(5) - y(3)} className="uvb-band" />

          {/* UVB curve area + line */}
          <path d={`M ${x(0)} ${height - py} L ${polyline} L ${x(maxD)} ${height - py} Z`} className="uvb-area" />
          <path d={`M ${points.map(p => `${x(p.distance)} ${y(p.uv)}`).join(" L ")}`} className="uvb-line" />

          {/* Axes */}
          <line x1={x(0)} y1={height - py} x2={x(maxD)} y2={height - py} className="uvb-axe" />
          <line x1={x(0)} y1={height - py} x2={x(0)} y2={y(maxUv)} className="uvb-axe" />

          {/* Grid / distance ticks */}
          {[0, 15, 30, 45, 60].map(d => {
            const xx = x(d)
            return (
              <line key={d} x1={xx} y1={height - py} x2={xx} y2={height - py + 6} className="uvb-axe" />
            )
          })}

          {/* UV index ticks (left) */}
          {[0, 2, 4, 6].map(u => {
            const yy = y(u)
            return (
              <line key={u} x1={x(0) - 6} y1={yy} x2={x(0)} y2={yy} className="uvb-axe" />
            )
          })}

          {/* Distance axis labels */}
          {[0, 15, 30, 45, 60].map(d => (
            <text key={d} x={x(d)} y={height - py + 20} className="uvb-tick" textAnchor="middle">{d} cm</text>
          ))}
          {[0, 2, 4, 6].map(u => (
            <text key={`u${u}`} x={x(0) - 10} y={y(u) + 3} className="uvb-tick" textAnchor="end">{u}</text>
          ))}

          {/* Measurement points */}
          {points.map((p) => (
            <circle
              key={p.distance}
              className={`uvb-point ${selected === p.distance ? "active" : ""}`}
              cx={x(p.distance)} cy={y(p.uv)} r="5"
              onClick={() => setSelected(selected === p.distance ? null : p.distance)}
            />
          ))}

          {/* Axis titles */}
          <text x={x(maxD / 2)} y={height - py + 38} className="uvb-label" textAnchor="middle">{isDe ? "Abstand zur Röhre (cm)" : "Distance from tube (cm)"}</text>
          <text x={x(0) - 22} y={height - py - (height - py * 2) / 2} className="uvb-label" textAnchor="middle" transform={`rotate(-90 ${x(0) - 22} ${height - py - (height - py * 2) / 2})`}>UVI</text>

        </svg>

        <p className="absolute bottom-0 left-0 right-0 mt-2 text-[11px] text-muted-foreground text-center font-mono">
          {isDe ? "Messpunkt anklicken · Strg+K für die globale Suche" : "Tap a measurement · Ctrl+K opens global search"}
        </p>
      </div>

      {selected !== null && point && (
        <div className="mt-6 border-t border-border/60 pt-4">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">{isDe ? "Abstand" : "Distance"}</span>
            <h4 className="font-serif text-heading-md text-foreground">{point.distance} cm</h4>
          </div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">{isDe ? "UV-Index" : "UVI"}</span>
            <span className="font-serif text-heading-lg text-foreground tabular">{point.uv}</span>
          </div>
          <p className="text-body-sm text-muted-foreground leading-relaxed max-w-[64ch]">{label} {note}</p>
          <p className="mt-2 text-caption text-muted-foreground max-w-[64ch]">
            {isDe ? "Der wirksame Bereich für die D₃-Bildung liegt bei etwa UVI 3–5 direkt unter der Röhre." : "The effective range for D₃ production is roughly UVI 3–5 directly under the tube."}
          </p>
          <a className="inline-block mt-3 text-body-sm underline underline-offset-4" href={sourceHref} target="_blank" rel="noopener noreferrer">
            {isDe ? "Quelle · Oonincx et al. (2010)" : "Source · Oonincx et al. (2010)"} · {sourceLabel}
          </a>
        </div>
      )}

      {!selected && (
        <p className="mt-5 text-caption text-muted-foreground text-center max-w-[60ch] mx-auto leading-relaxed">
          {isDe
            ? "Der UV-Index nimmt mit dem Abstand zur UVB-Röhre ab. Wähle einen Messpunkt aus."
            : "The UV index falls with distance from the UVB tube. Tap a measurement to learn more."}
        </p>
      )}
    </figure>
  )
}
