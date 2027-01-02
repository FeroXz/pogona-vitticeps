"use client"

import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"
import { useState } from "react"

interface StateInfo {
  id: string
  de: [name: string, note: string]
  en: [name: string, note: string]
  range: boolean
}

const states: StateInfo[] = [
  { id: "wa", de: ["West-Australien", "Südliches Binnenland grenzt ans Verbreitungsgebiet"], en: ["Western Australia", "Southern inland borders the range"], range: false },
  { id: "nt", de: ["Northern Territory", "Kerngebiet im trockenen Binnenland Zentralaustraliens"], en: ["Northern Territory", "Core range in the dry interior of central Australia"], range: true },
  { id: "sa", de: ["South Australia", "Weite Verbreitung in den trockenen Ebenen und Buschländern"], en: ["South Australia", "Widespread across the dry plains and scrublands"], range: true },
  { id: "qld", de: ["Queensland", "Westliche und südwestliche Bereiche"], en: ["Queensland", "Western and south-western areas"], range: true },
  { id: "nsw", de: ["New South Wales", "Nördliche Binnenlandbezirke"], en: ["New South Wales", "Northern inland districts"], range: true },
  { id: "vic", de: ["Victoria", "Nicht Teil des natürlichen Verbreitungsgebiets"], en: ["Victoria", "Not part of the natural range"], range: false },
  { id: "tas", de: ["Tasmanien", "Nicht Teil des natürlichen Verbreitungsgebiets"], en: ["Tasmania", "Not part of the natural range"], range: false },
]

export function DistributionMap() {
  const { lang, isDe } = useLanguage()
  const [selected, setSelected] = useState<string | null>(null)

  const state = states.find(s => s.id === selected)
  const [name, note] = state ? state[lang] : ["", ""]
  const [sourceLabel, sourceHref] = sources.museum

  return (
    <figure className="border border-border rounded-xl bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <h3 className="font-serif text-heading-lg text-foreground">
          {isDe ? "Verbreitungsgebiet · Zentralaustralien" : "Distribution · central Australia"}
        </h3>
        <p className="font-mono text-[11px] text-muted-foreground tabular">
          {isDe ? "Bundesstaat anklicken" : "Tap a state"}
        </p>
      </div>

      <div className="relative max-w-[520px] mx-auto aspect-[1.05]">
        <svg
          viewBox="0 0 480 460"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block drop-shadow-sm"
          role="img"
          aria-label={isDe ? "Schematische Karte Australiens mit dem Verbreitungsgebiet der Zentralbartagame" : "Schematic map of Australia with the central bearded dragon's distribution"}>
          <defs>
            <style>{`
              .map-state { cursor: pointer; transition: fill 0.2s, stroke 0.2s; }
              .map-state:hover { filter: brightness(1.12); }
              .map-state.range { fill: rgb(var(--accent) / 0.35); stroke: rgb(var(--accent)); stroke-width: 1.6; }
              .map-state.range.active { fill: rgb(var(--accent)); stroke: rgb(var(--accent-fg)); stroke-width: 2; }
              .map-state.other { fill: rgb(var(--border)); stroke: rgb(var(--fg)); stroke-width: 1; opacity: 0.55; }
              .map-state.other:hover { opacity: 0.75; }
              .map-label { font: 600 11px "JetBrains Mono", monospace; fill: rgb(var(--fg-muted)); user-select: none; }
              .map-dot { fill: rgb(var(--accent)); cursor: pointer; transition: r 0.2s, fill 0.2s; }
              .map-dot.active { fill: rgb(var(--accent-fg)); r: 6; stroke: rgb(var(--accent)); stroke-width: 2; }
              .anat-outline { fill: none; stroke: rgb(var(--fg)); stroke-width: 1.8; stroke-linejoin: round; }
            `}</style>
          </defs>

          {/* Australia outline (schematic) */}
          <path d="M 120 260 Q 150 290 200 310 Q 260 330 300 320 Q 340 310 360 270 Q 380 230 390 190 Q 395 150 380 110 Q 360 70 320 50 Q 280 35 220 40 Q 160 45 120 80 Q 90 115 85 160 Q 80 200 95 230 Q 105 250 120 260 Z" className="anat-outline" fill="none" stroke="rgb(var(--fg))" stroke-width="1.8" />

          {/* State divider lines (schematic) */}
          <g stroke="rgb(var(--fg))" stroke-width="1" stroke-dasharray="3 3" opacity="0.35">
            <path d="M 120 80 L 320 50" />
            <path d="M 220 40 L 230 320" />
            <path d="M 300 320 L 390 190" />
            <path d="M 200 310 L 360 270" />
          </g>

          {/* Western Australia */}
          <path
            id="map-wa"
            data-state="wa"
            className={`map-state other ${selected === "wa" ? "active" : ""}`}
            onClick={() => setSelected(selected === "wa" ? null : "wa")}
            d="M 120 260 Q 150 290 200 310 Q 220 315 230 320 L 230 40 Q 160 45 120 80 Q 90 115 85 160 Q 80 200 95 230 Q 105 250 120 260 Z"
          />
          <text id="map-label-wa" className="map-label" x="115" y="175" textAnchor="middle">WA</text>

          {/* Northern Territory */}
          <path
            id="map-nt"
            data-state="nt"
            className={`map-state range ${selected === "nt" ? "active" : ""}`}
            onClick={() => setSelected(selected === "nt" ? null : "nt")}
            d="M 230 320 Q 260 330 300 320 Q 330 315 340 305 L 320 50 Q 280 35 220 40 L 230 320 Z"
          />
          <text id="map-label-nt" className="map-label" x="285" y="150" textAnchor="middle">NT</text>
          <circle className={`map-dot ${selected === "nt" ? "active" : ""}`} cx="250" cy="210" r="4" />

          {/* South Australia */}
          <path
            id="map-sa"
            data-state="sa"
            className={`map-state range ${selected === "sa" ? "active" : ""}`}
            onClick={() => setSelected(selected === "sa" ? null : "sa")}
            d="M 300 320 Q 340 310 360 270 Q 375 250 340 305 L 320 50 Q 280 35 220 40 L 230 320 Q 260 330 300 320 Z"
          />
          <text id="map-label-sa" className="map-label" x="315" y="200" textAnchor="middle">SA</text>
          <circle className={`map-dot ${selected === "sa" ? "active" : ""}`} cx="325" cy="250" r="4" />

          {/* Queensland */}
          <path
            id="map-qld"
            data-state="qld"
            className={`map-state range ${selected === "qld" ? "active" : ""}`}
            onClick={() => setSelected(selected === "qld" ? null : "qld")}
            d="M 340 305 Q 360 270 380 230 Q 395 190 395 150 Q 395 110 380 70 Q 360 50 320 50 L 340 305 Z"
          />
          <text id="map-label-qld" className="map-label" x="370" y="140" textAnchor="middle">QLD</text>
          <circle className={`map-dot ${selected === "qld" ? "active" : ""}`} cx="350" cy="205" r="4" />

          {/* New South Wales */}
          <path
            id="map-nsw"
            data-state="nsw"
            className={`map-state range ${selected === "nsw" ? "active" : ""}`}
            onClick={() => setSelected(selected === "nsw" ? null : "nsw")}
            d="M 300 320 Q 340 310 360 270 Q 380 230 390 190 Q 395 150 380 70 Q 360 50 320 50 L 230 40 L 230 320 Z"
          />
          <text id="map-label-nsw" className="map-label" x="300" y="355" textAnchor="middle">NSW</text>
          <circle className={`map-dot ${selected === "nsw" ? "active" : ""}`} cx="275" cy="345" r="4" />

          {/* Victoria */}
          <path
            id="map-vic"
            data-state="vic"
            className={`map-state other ${selected === "vic" ? "active" : ""}`}
            onClick={() => setSelected(selected === "vic" ? null : "vic")}
            d="M 275 345 Q 300 355 320 360 Q 340 360 355 345 L 355 320 Q 340 310 300 320 Q 260 330 220 315 L 230 320 Q 270 340 275 345 Z"
          />
          <text id="map-label-vic" className="map-label" x="305" y="385" textAnchor="middle">VIC</text>

          {/* Tasmania */}
          <circle
            id="map-tas"
            data-state="tas"
            className={`map-state other ${selected === "tas" ? "active" : ""}`}
            onClick={() => setSelected(selected === "tas" ? null : "tas")}
            cx="190" cy="425" r="14"
          />
          <text id="map-label-tas" className="map-label" x="190" y="448" textAnchor="middle">TAS</text>

        </svg>

        <p className="absolute bottom-0 left-0 right-0 mt-2 text-[11px] text-muted-foreground text-center font-mono">
          {isDe ? "Bundesstaat anklicken · Strg+K für die globale Suche" : "Tap a state · Ctrl+K opens global search"}
        </p>
      </div>

      {selected && state && (
        <div className="mt-6 border-t border-border/60 pt-4">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">{isDe ? "Bundesstaat" : "State / territory"}</span>
            <h4 className="font-serif text-heading-md text-foreground">{name}</h4>
          </div>
          <p className="text-body-sm text-muted-foreground leading-relaxed max-w-[64ch]">
            {state.range
              ? (isDe ? "Teil des natürlichen Verbreitungsgebiets der Zentralbartagame. " : "Part of the natural range of the central bearded dragon. ") + note
              : (isDe ? "Außerhalb des natürlichen Verbreitungsgebiets. " : "Outside the natural range. ") + note}
          </p>
          <a className="inline-block mt-3 text-body-sm underline underline-offset-4" href={sourceHref} target="_blank" rel="noopener noreferrer">
            {isDe ? "Quelle · Australian Museum" : "Source · Australian Museum"} · {sourceLabel}
          </a>
        </div>
      )}

      {!selected && (
        <p className="mt-5 text-caption text-muted-foreground text-center max-w-[60ch] mx-auto leading-relaxed">
          {isDe
            ? "Das warme, trockene Binnenland Zentralaustraliens ist das natürliche Verbreitungsgebiet. Wähle einen Bundesstaat aus."
            : "The warm, dry interior of central Australia is the natural range. Tap a state to learn more."}
        </p>
      )}
    </figure>
  )
}
