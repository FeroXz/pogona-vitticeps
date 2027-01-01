import { useRef, useState } from "react"
import { Expand, X } from "lucide-react"
import { morphImages, photoLinks } from "@/data/morphImages"
import { useLanguage } from "@/i18n/language-provider"

const names = Object.keys(morphImages).sort()
const suggestions: Record<string, string> = {
  Normal: "Hypo", Zero: "Witblits", Witblits: "Zero", Wero: "Zero",
  "Hypo Trans": "Translucent", Silkback: "Leatherback", Microscale: "Leatherback",
  "Recessive Leatherback": "Leatherback", "Unbroken Lines": "Genetic Stripe",
  "Blue Bar": "Tiger", "Red Monster": "Red", "Blood Red": "Red", "High Red": "Red",
  Tangerine: "Orange", Lemon: "Citrus", "Yellow/Citrus": "Citrus", Sunburst: "Citrus",
  "Purple/Blue": "Blue", Snow: "White", Leucistic: "White", Silverback: "Zero", Albino: "White",
}

const views = [
  { de: "Ganzes Tier", en: "Full body", origin: "center", zoom: 1 },
  { de: "Kopf", en: "Head", origin: "0% 12%", zoom: 2 },
  { de: "Rücken", en: "Back", origin: "69% 19%", zoom: 2.15 },
]

function Specimen({ name, view }: { name: string, view: number }) {
  const { isDe: de, lang } = useLanguage()
  const { plate, cell, caption } = morphImages[name]
  const detail = views[view]
  return (
    <figure className="min-w-0">
      <div className="overflow-hidden rounded-xl border border-foreground/10 bg-white p-1 sm:p-2">
        <div className="aspect-[3/2] overflow-hidden">
          <div className="relative h-full" style={{ transformOrigin: detail.origin, transform: `scale(${detail.zoom})` }}>
            <img key={plate} src={`${import.meta.env.BASE_URL}images/morphs/${plate}.webp`}
              alt={`${name} · ${detail[lang]} · ${de ? "KI-Illustration" : "AI illustration"}`}
              loading="lazy" decoding="async" className="absolute w-[200%] h-[300%] max-w-none"
              style={{ left: (cell % 2) * -100 + "%", top: Math.floor(cell / 2) * -100 + "%" }} />
          </div>
        </div>
      </div>
      <figcaption className="mt-2 text-body-sm leading-snug break-words">
        <strong className="block mb-1">{name}</strong>
        <span className="text-muted-foreground">{caption[de ? 0 : 1]}</span>
      </figcaption>
    </figure>
  )
}

export function MorphComparison({ name }: { name: string }) {
  const { isDe: de, lang } = useLanguage()
  const [reference, setReference] = useState("")
  const [view, setView] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const other = reference && reference !== name ? reference : suggestions[name] ?? "Normal"
  const title = de ? "Bildvergleich" : "Visual comparison"
  const caveat = de
    ? "KI-Illustrationen zeigen mögliche Ausprägungen. Sie sind nicht maßstabsgetreu und belegen weder Genotyp noch Abstammung."
    : "AI illustrations show possible appearances. They are not to scale and cannot establish genotype or lineage."

  function comparison(expanded: boolean) {
    return <>
      <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
        <div role="group" aria-label={de ? "Bildausschnitt" : "Image detail"} className="flex flex-wrap gap-1">
          {views.map((v, i) => <button key={v.en} type="button" aria-pressed={i === view}
            className="rounded-full px-3 py-2 text-body-sm hover:bg-forest/10 aria-pressed:bg-forest aria-pressed:text-forest-foreground"
            onClick={() => setView(i)}>{v[lang]}</button>)}
        </div>
        {!expanded && <button type="button" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog"
          className="flex items-center gap-1.5 py-2 text-body-sm hover:underline">
          <Expand size={16} aria-hidden />{de ? "Vergrößern" : "Enlarge"}
        </button>}
      </div>
      <div className={expanded ? "grid gap-5 sm:grid-cols-2" : "grid grid-cols-2 gap-3 sm:gap-5"} aria-live="polite">
        <Specimen name={name} view={view} />
        <Specimen name={other} view={view} />
      </div>
      <label className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-body-sm">
        {de ? "Vergleichen mit" : "Compare with"}
        <select value={other} onChange={e => setReference(e.target.value)}
          className="min-w-0 max-w-full flex-1 rounded-lg border border-foreground/25 bg-surface px-2 py-2 text-base sm:text-body-sm">
          {names.filter(option => option !== name).map(option => <option key={option}>{option}</option>)}
        </select>
      </label>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{caveat}</p>
    </>
  }

  return (
    <div className="my-5 border-y border-foreground/15 py-4">
      {comparison(false)}
      {[name, other].filter(key => photoLinks[key]).map(key => {
        const [file, credit] = photoLinks[key]
        return <a key={key} className="mt-2 block text-body-sm underline underline-offset-4"
          href={`https://commons.wikimedia.org/wiki/File:${file}`} target="_blank" rel="noopener noreferrer">
          {de ? "Foto auf Wikimedia Commons" : "Photo on Wikimedia Commons"} · {key} ({credit}) ↗
        </a>
      })}
      <dialog ref={dialog} aria-label={title}
        className="m-auto max-h-[92dvh] w-[94vw] max-w-6xl rounded-2xl bg-surface-warm px-4 pb-5 text-foreground backdrop:bg-black/65 sm:px-7 sm:pb-7">
        <div className="sticky top-0 z-10 mb-2 flex items-center justify-between bg-surface-warm py-3">
          <h4 className="font-serif text-heading-lg">{title}</h4>
          <button type="button" className="rounded-full border border-foreground/25 p-2" aria-label={de ? "Schließen" : "Close"}
            onClick={() => dialog.current?.close()}><X size={20} aria-hidden /></button>
        </div>
        {comparison(true)}
      </dialog>
    </div>
  )
}
