"use client"

import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"
import { useState } from "react"

interface ZoneInfo {
  id: string
  de: [title: string, detail: string]
  en: [title: string, detail: string]
}

const zones: ZoneInfo[] = [
  {
    id: "basking",
    de: ["Sonnenplatz (Basking)", "Direkt unter der Wärmelampe. Oberfläche 38–42 °C messen (IR-Thermometer), nicht die Lufttemperatur."],
    en: ["Basking spot", "Directly under the heat lamp. Measure surface temperature 38–42 °C with an IR thermometer, not air temperature."],
  },
  {
    id: "warm",
    de: ["Warme Seite", "Mittlere Zone mit Ästen und Kletterflächen, ca. 30–35 °C für die Aufwärmphase."],
    en: ["Warm side", "Middle zone with branches and climbing areas, about 30–35 °C for warming up."],
  },
  {
    id: "cool",
    de: ["Kühle Seite", "Links, ca. 22–26 °C. Ermöglicht dem wechselwarmen Tier, die Körpertemperatur selbst zu regulieren."],
    en: ["Cool side", "Left side, about 22–26 °C. Lets the ectothermic dragon regulate its own body temperature."],
  },
  {
    id: "uvb",
    de: ["UVB-Zone", "Unter der UVB-Röhre in Herstellerabstand. Wichtig für die körpereigene Vitamin-D₃-Bildung."],
    en: ["UVB zone", "Under the UVB tube at manufacturer-specified distance. Supports endogenous vitamin D₃ production."],
  },
  {
    id: "hide",
    de: ["Versteck", "Mindestens zwei Verstecke (warm und kühl), plus ein Feuchtversteck zur Häutung."],
    en: ["Hides", "At least two hides (warm and cool), plus a humid hide for shedding."],
  },
  {
    id: "water",
    de: ["Wasserschale", "Flache Schale, täglich frisch. Auch zur Erhöhung der Luftfeuchte im Feuchtversteck genutzt."],
    en: ["Water bowl", "Shallow bowl, refreshed daily. Also supports humidity in the humid hide."],
  },
]

export function TerrariumSection() {
  const { lang, isDe } = useLanguage()
  const [selected, setSelected] = useState<string | null>(null)

  const zone = zones.find(z => z.id === selected)
  const [title, detail] = zone ? zone[lang] : ["", ""]
  const [sourceLabel, sourceHref] = sources.housing

  return (
    <figure className="border border-border rounded-xl bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <h3 className="font-serif text-heading-lg text-foreground">
          {isDe ? "Terrarium im Querschnitt · Zonierung" : "Terrarium cross-section · zoning"}
        </h3>
        <p className="font-mono text-[11px] text-muted-foreground tabular">
          {isDe ? "Zone anklicken" : "Tap a zone"}
        </p>
      </div>

      <div className="relative max-w-[520px] mx-auto aspect-[1.75]">
        <svg
          viewBox="0 0 480 300"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block drop-shadow-sm"
          role="img"
          aria-label={isDe ? "Schematischer Querschnitt eines Bartagamenterrariums mit Temperaturzonen" : "Schematic cross-section of a bearded dragon enclosure with temperature zones"}>
          <defs>
            <style>{`
              .terr-outline { fill: none; stroke: rgb(var(--fg)); stroke-width: 2.2; stroke-linejoin: round; }
              .terr-zone { cursor: pointer; transition: opacity 0.2s, fill 0.2s; }
              .terr-zone:hover { opacity: 0.85; }
              .terr-zone.active { filter: drop-shadow(0 0 8px rgb(var(--accent))); stroke: rgb(var(--accent-fg)); stroke-width: 1.5; }
              .terr-deco { fill: rgb(var(--forest)); opacity: 0.85; }
              .terr-deco-wood { fill: rgb(var(--ochre)); opacity: 0.9; }
              .terr-label { font: 600 11px "JetBrains Mono", monospace; fill: rgb(var(--fg-muted)); user-select: none; pointer-events: none; }
              .terr-temp { font: 700 12px "JetBrains Mono", monospace; fill: rgb(var(--fg)); user-select: none; pointer-events: none; }
              .terr-dot { fill: rgb(var(--accent)); cursor: pointer; transition: r 0.2s, fill 0.2s; }
              .terr-dot.active { fill: rgb(var(--accent-fg)); r: 7; stroke: rgb(var(--accent)); stroke-width: 2; }
            `}</style>
          </defs>

          {/* Outer terrarium */}
          <rect x="60" y="45" width="360" height="205" className="terr-outline" fill="rgb(var(--surface-warm))" stroke-width="2.5" rx="6" />
          <rect x="60" y="45" width="360" height="205" className="terr-outline" fill="none" stroke-width="1.2" rx="6" />

          {/* Substrate */}
          <rect x="66" y="228" width="348" height="22" className="terr-deco" rx="3" />

          {/* Vertical temperature zones */}
          <rect x="60" y="50" width="115" height="178" id="zone-cool" data-zone="cool"
            onClick={() => setSelected(selected === "cool" ? null : "cool")}
            className={`terr-zone ${selected === "cool" ? "active" : ""}`} fill="rgb(var(--forest) / 0.18)" />
          <rect x="175" y="50" width="115" height="178" id="zone-warm" data-zone="warm"
            onClick={() => setSelected(selected === "warm" ? null : "warm")}
            className={`terr-zone ${selected === "warm" ? "active" : ""}`} fill="rgb(var(--ochre) / 0.18)" />
          <rect x="290" y="50" width="130" height="120" id="zone-basking" data-zone="basking"
            onClick={() => setSelected(selected === "basking" ? null : "basking")}
            className={`terr-zone ${selected === "basking" ? "active" : ""}`} fill="rgb(var(--accent) / 0.22)" />
          <rect x="290" y="170" width="130" height="58" id="zone-basking-low" data-zone="basking"
            onClick={() => setSelected(selected === "basking" ? null : "basking")}
            className={`terr-zone ${selected === "basking" ? "active" : ""}`} fill="rgb(var(--accent) / 0.22)" />

          {/* UVB tube zone (top) */}
          <rect x="290" y="50" width="130" height="26" id="zone-uvb" data-zone="uvb"
            onClick={() => setSelected(selected === "uvb" ? null : "uvb")}
            className={`terr-zone ${selected === "uvb" ? "active" : ""}`} fill="rgb(var(--teal) / 0.25)" />

          {/* Heat lamp fixture */}
          <rect x="350" y="34" width="34" height="18" className="terr-deco-wood" rx="2" />
          <rect x="352" y="48" width="30" height="6" fill="rgb(var(--fg-muted))" />

          {/* UVB tube */}
          <rect x="295" y="56" width="120" height="10" className="terr-deco" rx="4" />

          {/* Branches */}
          <path d="M 95 150 Q 150 160 210 145 Q 270 130 300 135" className="terr-outline" stroke="rgb(var(--ochre))" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.9" />
          <path d="M 110 200 Q 160 210 200 195 Q 240 190 270 195" className="terr-outline" stroke="rgb(var(--ochre))" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.85" />

          {/* Hide (cave) - left cool side */}
          <path d="M 85 200 Q 85 220 105 222 L 135 222 Q 155 220 155 200 L 120 200 Q 100 200 85 200 Z" className="terr-deco" />
          <path d="M 85 200 Q 100 188 120 200 Q 140 188 155 200" fill="none" stroke="rgb(var(--fg-muted))" stroke-width="1.2" />

          {/* Water bowl - right front */}
          <ellipse cx="380" cy="228" rx="28" ry="14" className="terr-deco" fill="rgb(var(--teal) / 0.35)" />
          <ellipse cx="380" cy="228" rx="28" ry="14" fill="none" stroke="rgb(var(--teal))" stroke-width="1.6" />

          {/* Zone labels + temps */}
          <text x="117" y="115" className="terr-label" textAnchor="middle">{isDe ? "Kühl" : "Cool"}</text>
          <text x="117" y="132" className="terr-temp">{isDe ? "22–26 °C" : "22–26 °C"}</text>
          <circle className={`terr-dot ${selected === "cool" ? "active" : ""}`} cx="117" cy="100" r="5" />

          <text x="232" y="115" className="terr-label" textAnchor="middle">{isDe ? "Warm" : "Warm"}</text>
          <text x="232" y="132" className="terr-temp">{isDe ? "30–35 °C" : "30–35 °C"}</text>
          <circle className={`terr-dot ${selected === "warm" ? "active" : ""}`} cx="232" cy="100" r="5" />

          <text x="355" y="95" className="terr-label" textAnchor="middle">{isDe ? "Sonnenplatz" : "Basking"}</text>
          <text x="355" y="112" className="terr-temp">{isDe ? "38–42 °C" : "38–42 °C"}</text>
          <circle className={`terr-dot ${selected === "basking" ? "active" : ""}`} cx="355" cy="80" r="5" />

          <text x="355" y="62" className="terr-label" textAnchor="middle">{isDe ? "UVB" : "UVB"}</text>
          <circle className={`terr-dot ${selected === "uvb" ? "active" : ""}`} cx="355" cy="52" r="5" />

          <text x="120" y="218" className="terr-label" textAnchor="middle">{isDe ? "Versteck" : "Hide"}</text>
          <circle className={`terr-dot ${selected === "hide" ? "active" : ""}`} cx="120" cy="208" r="5" />

          <text x="380" y="246" className="terr-label" textAnchor="middle">{isDe ? "Wasser" : "Water"}</text>
          <circle className={`terr-dot ${selected === "water" ? "active" : ""}`} cx="380" cy="238" r="5" />

        </svg>

        <p className="absolute bottom-0 left-0 right-0 mt-2 text-[11px] text-muted-foreground text-center font-mono">
          {isDe ? "Zone anklicken · Strg+K für die globale Suche" : "Tap a zone · Ctrl+K opens global search"}
        </p>
      </div>

      {selected && zone && (
        <div className="mt-6 border-t border-border/60 pt-4">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">{isDe ? "Zone" : "Zone"}</span>
            <h4 className="font-serif text-heading-md text-foreground">{title}</h4>
          </div>
          <p className="text-body-sm text-muted-foreground leading-relaxed max-w-[64ch]">{detail}</p>
          <a className="inline-block mt-3 text-body-sm underline underline-offset-4" href={sourceHref} target="_blank" rel="noopener noreferrer">
            {isDe ? "Quelle · VCA (Haltung)" : "Source · VCA (housing)"} · {sourceLabel}
          </a>
        </div>
      )}

      {!selected && (
        <p className="mt-5 text-caption text-muted-foreground text-center max-w-[60ch] mx-auto leading-relaxed">
          {isDe
            ? "Ein Temperaturgradient lässt die Bartagame selbst wählen, wo sie sich aufwärmt oder abkühlt. Wähle eine Zone aus."
            : "A temperature gradient lets the dragon choose where to warm up or cool down. Tap a zone to learn more."}
        </p>
      )}
    </figure>
  )
}
