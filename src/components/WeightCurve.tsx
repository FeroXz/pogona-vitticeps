"use client"

interface WeightEntry {
  id: string
  date: string
  weight: number | null
}

export function WeightCurve({ entries, lang }: { entries: WeightEntry[], lang: "de" | "en" }) {
  const isDe = lang === "de"
  const chartData = entries
    .filter((e): e is WeightEntry & { weight: number } => e.weight !== null)
    .sort((a, b) => a.date.localeCompare(b.date))

  if (chartData.length < 2) return null

  const weights = chartData.map((d) => d.weight)
  const minW = Math.min(...weights)
  const maxW = Math.max(...weights)
  const span = maxW - minW || 10
  const pad = span * 0.15
  const yMin = Math.max(0, minW - pad)
  const yMax = maxW + pad

  const w = 480
  const h = 120
  const px = 56
  const py = 22

  const points = chartData.map((d, i) => {
    const x = px + (i / (chartData.length - 1)) * (w - px * 2)
    const y = h - py - ((d.weight - yMin) / (yMax - yMin)) * (h - py * 2)
    return { x, y, ...d }
  })
  const polyline = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")
  const latest = chartData[chartData.length - 1]
  const first = chartData[0]
  const delta = latest.weight - first.weight

  const formatDate = (d: string) => {
    const [y, m, day] = d.split("-").map(Number)
    if (!y) return d
    return isDe ? `${String(day).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}` : `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`
  }

  return (
    <figure className="mb-6 rounded-xl border border-border/80 bg-surface-warm/50 p-4 sm:p-6">
      <div className="flex flex-wrap justify-between items-baseline gap-2 mb-3">
        <span className="font-mono text-[11px] text-muted-foreground tabular">
          {isDe ? "Gewichtsverlauf" : "Weight trend"}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground tabular">
          {latest.weight.toLocaleString(isDe ? "de-DE" : "en-US")} g
        </span>
        {delta !== 0 && (
          <span className={`font-mono text-[11px] tabular ${delta > 0 ? "text-forest" : "text-accent"}`}>
            {delta > 0 ? "+" : ""}{delta.toLocaleString(isDe ? "de-DE" : "en-US")} g
          </span>
        )}
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-24 sm:h-28 overflow-visible"
        role="img"
        aria-label={isDe ? "Gewichtsverlauf in Gramm" : "Weight trend in grams"}
      >
        <defs>
          <style>{`
            .wc-axe { fill: none; stroke: rgb(var(--border)); stroke-width: 1; stroke-linecap: round; }
            .wc-line { fill: none; stroke: rgb(var(--accent)); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
            .wc-area { fill: rgb(var(--accent) / 0.10); }
            .wc-point { fill: rgb(var(--surface-warm)); stroke: rgb(var(--accent)); stroke-width: 2; cursor: pointer; transition: r 0.2s; }
            .wc-point:hover { r: 6; fill: rgb(var(--accent)); }
            .wc-label { font: 600 10px "JetBrains Mono", monospace; fill: rgb(var(--fg-muted)); user-select: none; pointer-events: none; }
          `}</style>
        </defs>

        <polyline fill="none" points={polyline} className="wc-area" />
        <polyline fill="none" stroke="rgb(var(--accent))" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={polyline} />

        {points.map((p) => (
          <circle
            key={p.id}
            className="wc-point"
            cx={p.x} cy={p.y} r="4"
          >
            <title>{`${formatDate(p.date)}: ${p.weight} g`}</title>
          </circle>
        ))}

        {/* Min / max reference lines */}
        <line x1={px} y1={y(minW)} x2={w - px} y2={y(minW)} className="wc-axe" stroke-dasharray="3 3" />
        <line x1={px} y1={y(maxW)} x2={w - px} y2={y(maxW)} className="wc-axe" stroke-dasharray="3 3" />

        <text x={w - px + 4} y={y(minW) + 3} className="wc-label">
          {isDe ? "Min" : "Min"} {minW.toLocaleString(isDe ? "de-DE" : "en-US")}
        </text>
        <text x={w - px + 4} y={y(maxW) - 4} className="wc-label">
          {isDe ? "Max" : "Max"} {maxW.toLocaleString(isDe ? "de-DE" : "en-US")}
        </text>

        {/* First / last markers */}
        <text x={points[0].x} y={h - 4} className="wc-label" textAnchor="middle">{formatDate(first.date)}</text>
        <text x={points[points.length - 1].x} y={h - 4} className="wc-label" textAnchor="middle">{formatDate(latest.date)}</text>
      </svg>

      <figcaption className="mt-3 text-caption text-muted-foreground max-w-[64ch]">
        {isDe
          ? `Von ${formatDate(first.date)} bis ${formatDate(latest.date)}. Jeder Punkt ist ein erfasstes Gewicht in Gramm.`
          : `From ${formatDate(first.date)} to ${formatDate(latest.date)}. Each point is a recorded weight in grams.`}
      </figcaption>
    </figure>
  )

  function y(weight: number) {
    return h - py - ((weight - yMin) / (yMax - yMin)) * (h - py * 2)
  }
}
