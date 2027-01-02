import { printSection } from "@/lib/print"
import { useState } from "react"
import { useLanguage } from "@/i18n/language-provider"

const presets = [
  { labelDe: "Planungsbeispiel", labelEn: "Example", l: 150, w: 80, h: 80 },
  { labelDe: "Empfohlen", labelEn: "Recommended", l: 180, w: 80, h: 100 },
] as const

export function EnclosurePlanner() {
  const { isDe } = useLanguage()
  const [length, setLength] = useState(180)
  const [width, setWidth] = useState(80)
  const [height, setHeight] = useState(100)

  const safeL = Math.max(60, Math.min(400, length || 0))
  const safeW = Math.max(40, Math.min(200, width || 0))
  const safeH = Math.max(40, Math.min(200, height || 0))

  const area = (safeL * safeW) / 10000
  const volume = (safeL * safeW * safeH) / 1000

  const meetsExample = safeL >= 150 && safeW >= 80 && safeH >= 80
  const meetsRecommended = safeL >= 180 && safeW >= 80 && safeH >= 100

  const statusText = meetsRecommended
    ? isDe
      ? "Entspricht mindestens dem empfohlenen Richtwert (180 × 80 × 100 cm)."
      : "Meets or exceeds the recommended reference size (180 × 80 × 100 cm)."
    : meetsExample
    ? isDe
      ? "Erreicht das Planungsbeispiel (150 × 80 × 80 cm). Mehr Fläche ist von Vorteil."
      : "Meets the example layout (150 × 80 × 80 cm). Extra space is beneficial."
    : isDe
    ? "Kleiner als das Planungsbeispiel (150 × 80 × 80 cm) – stabiler Temperaturgradient oft schwieriger."
    : "Smaller than the example layout (150 × 80 × 80 cm) – a stable gradient is harder to maintain."

  const svgMaxW = 520
  const svgMaxH = 210
  const scale = Math.min(svgMaxW / safeL, svgMaxH / safeW)
  const drawW = Math.round(safeL * scale)
  const drawH = Math.round(safeW * scale)

  return (
    <div id="floor-plan" className="border border-border rounded-2xl bg-surface p-5 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
        <div>
          <p className="folio-kicker mb-1">{isDe ? "Interaktiver Planer" : "Interactive planner"}</p>
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Terrarien-Größen- & Grundriss-Planer" : "Enclosure size & floor plan"}
          </h3>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <button className="underline text-body-sm" onClick={() => printSection("floor-plan")}>{isDe ? "Grundriss drucken" : "Print layout"}</button>
          {presets.map((p) => (
            <button
              key={p.l}
              type="button"
              onClick={() => {
                setLength(p.l)
                setWidth(p.w)
                setHeight(p.h)
              }}
              className="rounded-full border border-foreground/25 px-3 py-1 text-caption font-mono hover:border-foreground transition-colors"
            >
              {isDe ? p.labelDe : p.labelEn}: {p.l}×{p.w}×{p.h}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            {isDe ? "Länge (cm)" : "Length (cm)"}
          </span>
          <input
            type="number"
            min={60}
            max={400}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-foreground/25 bg-background px-3 py-2 text-base sm:text-body-sm tabular"
          />
        </label>
        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            {isDe ? "Tiefe / Breite (cm)" : "Depth / Width (cm)"}
          </span>
          <input
            type="number"
            min={40}
            max={200}
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-foreground/25 bg-background px-3 py-2 text-base sm:text-body-sm tabular"
          />
        </label>
        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            {isDe ? "Höhe (cm)" : "Height (cm)"}
          </span>
          <input
            type="number"
            min={40}
            max={200}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-foreground/25 bg-background px-3 py-2 text-base sm:text-body-sm tabular"
          />
        </label>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="rounded-xl bg-surface-warm/60 border border-border/70 p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
            {isDe ? "Grundfläche" : "Floor area"}
          </p>
          <p className="font-serif text-[2rem] leading-tight text-foreground tabular mt-1">
            {area.toLocaleString(isDe ? "de-DE" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} m²
          </p>
        </div>
        <div className="rounded-xl bg-surface-warm/60 border border-border/70 p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
            {isDe ? "Volumen" : "Volume"}
          </p>
          <p className="font-serif text-[2rem] leading-tight text-foreground tabular mt-1">
            {Math.round(volume).toLocaleString(isDe ? "de-DE" : "en-US")} l
          </p>
        </div>
      </div>

      <p
        className={`text-body-sm mb-6 pl-3 border-l-2 ${
          meetsRecommended
            ? "border-forest text-forest"
            : meetsExample
            ? "border-ochre text-foreground"
            : "border-accent text-accent"
        }`}
      >
        {statusText}
      </p>

      {/* Schematic 2D Top-Down SVG Floor Plan */}
      <figure className="rounded-xl border border-border/80 bg-surface-warm/40 p-4 sm:p-5">
        <p className="folio-kicker mb-3">
          {isDe ? "Schematische Draufsicht" : "Schematic top-down layout"} ({safeL} × {safeW} cm)
        </p>
        <div className="flex justify-center overflow-x-auto">
          <svg
            width={drawW + 2}
            height={drawH + 2}
            viewBox={`0 0 ${drawW + 2} ${drawH + 2}`}
            className="max-w-full h-auto"
            role="img"
            aria-label={
              isDe
                ? `Schematischer Terrarien-Grundriss ${safeL} mal ${safeW} Zentimeter mit Sonnenplatz links und kühler Zone rechts`
                : `Schematic enclosure floor plan ${safeL} by ${safeW} centimetres with basking spot on the left and cool zone on the right`
            }
          >
            {/* Outer enclosure */}
            <rect
              x="1"
              y="1"
              width={drawW}
              height={drawH}
              rx="6"
              fill="rgb(var(--surface))"
              stroke="rgb(var(--fg))"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
            {/* Warm zone tint */}
            <rect x="2" y="2" width={drawW * 0.4} height={drawH - 2} rx="4" fill="rgb(var(--accent))" fillOpacity="0.10" />
            {/* Cool zone tint */}
            <rect
              x={drawW * 0.6}
              y="2"
              width={drawW * 0.4}
              height={drawH - 2}
              rx="4"
              fill="rgb(var(--forest))"
              fillOpacity="0.10"
            />
            {/* UVB strip */}
            <rect
              x={drawW * 0.08}
              y={drawH * 0.12}
              width={drawW * 0.56}
              height="6"
              rx="3"
              fill="rgb(var(--ochre))"
              fillOpacity="0.7"
            />
            {/* Basking stone */}
            <ellipse
              cx={drawW * 0.22}
              cy={drawH * 0.38}
              rx={Math.max(16, drawW * 0.11)}
              ry={Math.max(12, drawH * 0.17)}
              fill="rgb(var(--accent))"
              fillOpacity="0.45"
              stroke="rgb(var(--accent))"
              strokeWidth="1.2"
            />
            {/* Warm hide */}
            <rect
              x={drawW * 0.06}
              y={drawH * 0.66}
              width={drawW * 0.2}
              height={drawH * 0.22}
              rx="6"
              fill="rgb(var(--ochre))"
              fillOpacity="0.28"
              stroke="rgb(var(--ochre))"
              strokeWidth="1.2"
            />
            {/* Cool hide */}
            <rect
              x={drawW * 0.74}
              y={drawH * 0.62}
              width={drawW * 0.2}
              height={drawH * 0.26}
              rx="6"
              fill="rgb(var(--forest))"
              fillOpacity="0.28"
              stroke="rgb(var(--forest))"
              strokeWidth="1.2"
            />
            {/* Water bowl */}
            <circle
              cx={drawW * 0.8}
              cy={drawH * 0.3}
              r={Math.max(10, Math.min(drawW, drawH) * 0.1)}
              fill="rgb(var(--teal))"
              fillOpacity="0.35"
              stroke="rgb(var(--teal))"
              strokeWidth="1.2"
            />
            {/* Greens dish */}
            <circle
              cx={drawW * 0.52}
              cy={drawH * 0.72}
              r={Math.max(9, Math.min(drawW, drawH) * 0.085)}
              fill="rgb(var(--forest))"
              fillOpacity="0.25"
              stroke="rgb(var(--forest))"
              strokeWidth="1.2"
            />
            {/* Labels */}
            <text x={drawW * 0.22} y={drawH * 0.4} textAnchor="middle" fontSize="10" fill="rgb(var(--fg))" fontFamily="monospace">
              {isDe ? "IR-Messung" : "IR check"}
            </text>
            <text x={drawW * 0.36} y={drawH * 0.09} textAnchor="middle" fontSize="9" fill="rgb(var(--ochre))" fontFamily="monospace">
              UVB T5 HO
            </text>
            <text x={drawW * 0.16} y={drawH * 0.8} textAnchor="middle" fontSize="8.5" fill="rgb(var(--fg))" fontFamily="monospace">
              {isDe ? "Versteck" : "Hide"}
            </text>
            <text x={drawW * 0.84} y={drawH * 0.77} textAnchor="middle" fontSize="8.5" fill="rgb(var(--fg))" fontFamily="monospace">
              {isDe ? "Versteck" : "Hide"}
            </text>
            <text x={drawW * 0.8} y={drawH * 0.32} textAnchor="middle" fontSize="8.5" fill="rgb(var(--fg))" fontFamily="monospace">
              {isDe ? "Wasser" : "Water"}
            </text>
            <text x={drawW * 0.52} y={drawH * 0.74} textAnchor="middle" fontSize="8.5" fill="rgb(var(--fg))" fontFamily="monospace">
              {isDe ? "Grün" : "Greens"}
            </text>
          </svg>
        </div>
        <figcaption className="mt-3 text-caption text-muted-foreground leading-relaxed">
          {isDe
            ? "Unverbindliche Skizze: Plane 10–15 cm grabfähigen Bodengrund, kippsicher verankerte Steine und mindestens zwei Verstecke (warm/kühl) plus Feuchtversteck."
            : "Schematic layout: allow 10–15 cm diggable substrate, securely anchored rocks, and at least two hides (warm/cool) plus a humid hide."}
        </figcaption>
      </figure>
    </div>
  )
}
