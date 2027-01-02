"use client"

import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"
import { useState } from "react"

interface AnatomyRegion {
  id: string
  de: [title: string, detail: string]
  en: [title: string, detail: string]
}

const regions: AnatomyRegion[] = [
  {
    id: "head",
    de: ["Kopf", "Keilförmiger Schädel mit beweglichem Unterkiefer. Der dunkle, aufgestellte Bart signalisiert Revieranspruch oder Abwehr."],
    en: ["Head", "Wedge-shaped skull with a movable lower jaw. A dark, flared beard signals territorial claim or defence."],
  },
  {
    id: "beard",
    de: ["Bart (Kehlsack)", "Dehnbare Kehlhaut mit kegelförmigen Stachelschuppen. Aufstellen und Dunkelfärben lässt den Kopf größer wirken."],
    en: ["Beard (gular pouch)", "Expandable throat flap with conical spines. Flaring and darkening makes the head appear larger."],
  },
  {
    id: "eye",
    de: ["Auge", "Mit beweglichem Lid geschützt. Bleibt ein Auge tagsüber geschlossen oder schwillt es an, sollte eine Praxis die Ursache klären."],
    en: ["Eye", "Protected by movable eyelids. Persistent closure during the day or swelling warrants veterinary assessment."],
  },
  {
    id: "ear",
    de: ["Trommelfell", "Hinter jedem Auge liegt eine seitliche Öffnung, in der das Trommelfell sichtbar ist. Äußere Ohrmuscheln fehlen."],
    en: ["Eardrum", "An opening behind each eye reveals the tympanic membrane. Dragons lack external ear flaps."],
  },
  {
    id: "parietal",
    de: ["Parietalorgan („Scheitelauge“)", "Lichtempfindliches Organ mittig auf dem Schädeldach. Steuert Tag-Nacht-Rhythmus, Sonnenbaden und saisonale Zyklen."],
    en: ["Parietal eye", "Photosensitive organ on the dorsal midline of the skull. Regulates circadian rhythm, basking and seasonal cycles."],
  },
  {
    id: "body",
    de: ["Körper & Schuppen", "Acrodont bezahnte Kiefer, stachelschuppige Rückenlinie und ein kräftiger Rumpf als Fettspeicher."],
    en: ["Body & scales", "Acrodont teeth, a spiny dorsal crest and a sturdy body serving as a fat reserve."],
  },
  {
    id: "limb",
    de: ["Gliedmaßen", "Vier kräftige Beine mit greifenden Zehen. Wichtig für Klettern, Graben und die Flucht vor Hitze."],
    en: ["Limbs", "Four sturdy legs with grasping toes. Used for climbing, digging and escaping heat."],
  },
  {
    id: "femoral",
    de: ["Femoralporen", "Reihe aus 12–20 Poren an der Oberschenkelunterseite. Sondern wachsartige Pheromone zur Reviermarkierung ab."],
    en: ["Femoral pores", "Row of 12–20 pores on the underside of the thigh. Secrete waxy pheromones for territorial marking."],
  },
  {
    id: "vent",
    de: ["Kloake (Vent)", "Austrittsstelle für Kot, Harnsäure und Eier. Auf haftende Hautreste oder Entzündungen achten."],
    en: ["Vent / cloaca", "Exit for faeces, urates and eggs. Check for retained skin rings or inflammation."],
  },
  {
    id: "tail",
    de: ["Schwanz", "Nicht abwerfbar (keine Autotomie). Wichtiger Fettspeicher und entscheidend für Gleichgewicht, Klettern und Signale."],
    en: ["Tail", "Non-autotomous. Fat storage organ, critical for balance, climbing and social signals. Injury is permanent."],
  },
]

export function AnatomyDiagram() {
  const { lang, isDe } = useLanguage()
  const [selected, setSelected] = useState<string | null>(null)

  const region = regions.find(r => r.id === selected)
  const [title, detail] = region ? region[lang] : ["", ""]
  const [sourceLabel, sourceHref] = sources.teeth

  return (
    <figure className="border border-border rounded-xl bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <h3 className="font-serif text-heading-lg text-foreground">
          {isDe ? "Anatomie im Überblick · interaktiv" : "Anatomy overview · interactive"}
        </h3>
        <p className="font-mono text-[11px] text-muted-foreground tabular">
          {isDe ? "Bereich anklicken" : "Tap a region"}
        </p>
      </div>

      <div className="relative max-w-[520px] mx-auto aspect-[2.15]">
        <svg
          viewBox="0 0 480 250"
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block drop-shadow-sm"
          role="img"
          aria-label={isDe ? "Schematische Seitenansicht einer Zentralbartagame mit anklickbaren Körperregionen" : "Schematic side profile of a central bearded dragon with clickable body regions"}>
          <defs>
            <style>{`
              .anat-outline { fill: none; stroke: rgb(var(--fg)); stroke-width: 2.2; stroke-linejoin: round; }
              .anat-region { cursor: pointer; fill: rgb(var(--fg-muted)); opacity: 0.55; transition: fill 0.2s, opacity 0.2s, stroke 0.2s; }
              .anat-region:hover { opacity: 0.85; }
              .anat-region.active { fill: rgb(var(--accent)); opacity: 0.9; stroke: rgb(var(--accent-fg)); stroke-width: 1.5; }
              .anat-dot { fill: rgb(var(--fg)); cursor: pointer; transition: r 0.2s, fill 0.2s; }
              .anat-dot.active { fill: rgb(var(--accent)); r: 7; }
              .anat-label { font: 600 11px "JetBrains Mono", monospace; fill: rgb(var(--fg-muted)); user-select: none; }
            `}</style>
          </defs>

          {/* Ground line */}
          <path d="M 20 190 Q 250 195 460 190" className="anat-outline" stroke-dasharray="5 5" />

          {/* Tail */}
          <path
            id="anat-tail"
            data-region="tail"
            className={`anat-region ${selected === "tail" ? "active" : ""}`}
            onClick={() => setSelected(selected === "tail" ? null : "tail")}
            d="M 45 165 Q 80 152 118 162 Q 150 172 180 155 L 195 140 Z"
          />
          <circle id="anat-dot-tail" className={`anat-dot ${selected === "tail" ? "active" : ""}`} cx="78" cy="158" r="5" />

          {/* Hind leg */}
          <path
            id="anat-hindleg"
            data-region="limb"
            className={`anat-region ${selected === "limb" ? "active" : ""}`}
            onClick={() => setSelected(selected === "limb" ? null : "limb")}
            d="M 150 155 Q 165 175 178 162 L 188 148 Q 172 142 155 148 Z"
          />

          {/* Body */}
          <path
            id="anat-body"
            data-region="body"
            className={`anat-region ${selected === "body" ? "active" : ""}`}
            onClick={() => setSelected(selected === "body" ? null : "body")}
            d="M 195 140 Q 225 155 265 145 Q 300 155 330 135 L 340 105 Q 355 90 380 98 Q 405 98 425 118 L 385 132 Q 350 148 300 152 Q 255 155 210 150 Q 195 148 195 140 Z"
          />
          <circle id="anat-dot-body" className={`anat-dot ${selected === "body" ? "active" : ""}`} cx="255" cy="148" r="5" />

          {/* Front leg */}
          <path
            id="anat-frontleg"
            data-region="limb"
            className={`anat-region ${selected === "limb" ? "active" : ""}`}
            onClick={() => setSelected(selected === "limb" ? null : "limb")}
            d="M 295 135 Q 312 150 322 142 L 332 128 Q 318 122 305 128 Z"
          />

          {/* Head */}
          <path
            id="anat-head"
            data-region="head"
            className={`anat-region ${selected === "head" ? "active" : ""}`}
            onClick={() => setSelected(selected === "head" ? null : "head")}
            d="M 425 118 Q 440 112 462 128 Q 458 148 428 152 L 390 152 Q 368 138 350 128 Q 332 122 330 112 Q 330 102 348 98 Q 372 92 398 98 L 412 108 Z"
          />
          <circle id="anat-dot-head" className={`anat-dot ${selected === "head" ? "active" : ""}`} cx="395" cy="115" r="5" />

          {/* Beard */}
          <path
            id="anat-beard"
            data-region="beard"
            className={`anat-region ${selected === "beard" ? "active" : ""}`}
            onClick={() => setSelected(selected === "beard" ? null : "beard")}
            d="M 428 152 Q 395 168 365 158 Q 340 148 330 138 L 330 128 Q 340 122 350 128 Q 370 138 390 152 Z"
          />
          <circle id="anat-dot-beard" className={`anat-dot ${selected === "beard" ? "active" : ""}`} cx="375" cy="142" r="5" />

          {/* Parietal eye */}
          <circle
            id="anat-parietal"
            data-region="parietal"
            className={`anat-region ${selected === "parietal" ? "active" : ""}`}
            onClick={() => setSelected(selected === "parietal" ? null : "parietal")}
            cx="388" cy="98" r="4"
          />

          {/* Eye */}
          <circle
            id="anat-eye"
            data-region="eye"
            className={`anat-region ${selected === "eye" ? "active" : ""}`}
            onClick={() => setSelected(selected === "eye" ? null : "eye")}
            cx="412" cy="108" r="5"
          />

          {/* Ear */}
          <circle
            id="anat-ear"
            data-region="ear"
            className={`anat-region ${selected === "ear" ? "active" : ""}`}
            onClick={() => setSelected(selected === "ear" ? null : "ear")}
            cx="368" cy="122" r="4"
          />

          {/* Femoral pores */}
          <path
            id="anat-femoral"
            data-region="femoral"
            className={`anat-region ${selected === "femoral" ? "active" : ""}`}
            onClick={() => setSelected(selected === "femoral" ? null : "femoral")}
            d="M 160 158 Q 182 168 192 156 L 180 148 Q 165 150 160 158 Z"
          />
          <circle id="anat-dot-femoral" className={`anat-dot ${selected === "femoral" ? "active" : ""}`} cx="172" cy="160" r="5" />

          {/* Vent */}
          <path
            id="anat-vent"
            data-region="vent"
            className={`anat-region ${selected === "vent" ? "active" : ""}`}
            onClick={() => setSelected(selected === "vent" ? null : "vent")}
            d="M 232 150 Q 248 158 258 148 Q 244 142 232 150 Z"
          />
          <circle id="anat-dot-vent" className={`anat-dot ${selected === "vent" ? "active" : ""}`} cx="245" cy="152" r="5" />

        </svg>

        {/* Keyboard hint */}
        <p className="absolute bottom-0 left-0 right-0 mt-2 text-[11px] text-muted-foreground text-center font-mono">
          {isDe ? "Regionen anklicken · Strg+K für die globale Suche" : "Tap regions · Ctrl+K opens global search"}
        </p>
      </div>

      {selected && region && (
        <div className="mt-6 border-t border-border/60 pt-4">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">{isDe ? "Körperteil" : "Body part"}</span>
            <h4 className="font-serif text-heading-md text-foreground">{title}</h4>
          </div>
          <p className="text-body-sm text-muted-foreground leading-relaxed max-w-[64ch]">{detail}</p>
          <a className="inline-block mt-3 text-body-sm underline underline-offset-4" href={sourceHref} target="_blank" rel="noopener noreferrer">
            {isDe ? "Quelle · PeerJ (Zähne & Kiefer)" : "Source · PeerJ (teeth & jaws)"} · {sourceLabel}
          </a>
        </div>
      )}

      {!selected && (
        <p className="mt-5 text-caption text-muted-foreground text-center max-w-[60ch] mx-auto leading-relaxed">
          {isDe
            ? "Wähle eine Körperregion aus, um ihren Namen, ihre Funktion und ihren Bezug zur Haltung zu lesen."
            : "Select a body region to read its name, function and care relevance."}
        </p>
      )}
    </figure>
  )
}
