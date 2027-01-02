import { useEffect, useMemo, useState } from "react"
import { Download, Plus, Trash2 } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"

interface LogEntry {
  id: string
  date: string
  weight: number | null
  note: string
}

const STORAGE_KEY = "pogona-care-log-v1"

export function CareLog() {
  const { isDe } = useLanguage()
  const [entries, setEntries] = useState<LogEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [weight, setWeight] = useState("")
  const [note, setNote] = useState("")

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    } catch {
      // Ignore storage errors
    }
  }, [entries])

  const addEntry = (e: React.FormEvent) => {
    e.preventDefault()
    const parsedWeight = weight.trim() ? Number(weight.replace(",", ".")) : null
    if (parsedWeight !== null && (Number.isNaN(parsedWeight) || parsedWeight <= 0 || parsedWeight > 2000)) {
      return
    }
    if (!note.trim() && parsedWeight === null) return

    const next: LogEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date,
      weight: parsedWeight,
      note: note.trim(),
    }
    setEntries((prev) => [next, ...prev].sort((a, b) => b.date.localeCompare(a.date)))
    setWeight("")
    setNote("")
  }

  const removeEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id))
  }

  const exportCsv = () => {
    const header = isDe ? "Datum,Gewicht (g),Notiz" : "Date,Weight (g),Note"
    const rows = [...entries]
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((item) => `${item.date},${item.weight ?? ""},"${item.note.replace(/"/g, '""')}"`)
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "pogona-vitticeps-protokoll.csv"
    link.click()
    URL.revokeObjectURL(url)
  }

  const chartData = useMemo(() => {
    return entries
      .filter((e): e is LogEntry & { weight: number } => e.weight !== null)
      .sort((a, b) => a.date.localeCompare(b.date))
  }, [entries])

  const sparkline = useMemo(() => {
    if (chartData.length < 2) return null
    const weights = chartData.map((d) => d.weight)
    const minW = Math.min(...weights)
    const maxW = Math.max(...weights)
    const span = maxW - minW || 10
    const pad = span * 0.15
    const yMin = Math.max(0, minW - pad)
    const yMax = maxW + pad
    const w = 480
    const h = 110
    const px = 16
    const py = 12
    const points = chartData.map((d, i) => {
      const x = px + (i / (chartData.length - 1)) * (w - px * 2)
      const y = h - py - ((d.weight - yMin) / (yMax - yMin)) * (h - py * 2)
      return { x, y, ...d }
    })
    const polyline = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")
    return { points, polyline, minW, maxW, w, h }
  }, [chartData])

  return (
    <div className="border border-border rounded-2xl bg-surface p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <p className="folio-kicker mb-1">{isDe ? "Lokal im Browser gespeichert" : "Stored locally in browser"}</p>
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Gewichts- & Haltungsprotokoll" : "Weight & care log"}
          </h3>
          <p className="text-body-sm text-muted-foreground mt-1 max-w-[56ch]">
            {isDe
              ? "Alle Einträge bleiben ausschließlich auf deinem Gerät. Nützlich für Winterruhe, Wachstum oder den Tierarzttermin."
              : "All entries stay strictly on your device. Useful for brumation, growth tracking, or vet visits."}
          </p>
        </div>
        {entries.length > 0 && (
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 rounded-full border border-foreground/25 px-3.5 py-1.5 text-body-sm hover:border-foreground print:hidden"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            CSV
          </button>
        )}
      </div>

      <form onSubmit={addEntry} className="grid sm:grid-cols-[150px_130px_1fr_auto] gap-3 mb-6 print:hidden">
        <label className="block">
          <span className="sr-only">{isDe ? "Datum" : "Date"}</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full rounded-lg border border-foreground/25 bg-background px-3 py-2 text-body-sm text-foreground"
          />
        </label>
        <label className="block">
          <span className="sr-only">{isDe ? "Gewicht in Gramm" : "Weight in grams"}</span>
          <input
            type="number"
            min="1"
            max="2000"
            step="0.5"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder={isDe ? "Gewicht (g)" : "Weight (g)"}
            className="w-full rounded-lg border border-foreground/25 bg-background px-3 py-2 text-body-sm text-foreground"
          />
        </label>
        <label className="block">
          <span className="sr-only">{isDe ? "Notiz" : "Note"}</span>
          <input
            type="text"
            maxLength={140}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={isDe ? "z. B. Endivie gefressen, Kot, Häutung …" : "e.g. Ate endive, stool, shedding …"}
            className="w-full rounded-lg border border-foreground/25 bg-background px-3 py-2 text-body-sm text-foreground"
          />
        </label>
        <button type="submit" className="btn btn-primary py-2 px-4">
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{isDe ? "Eintragen" : "Add"}</span>
        </button>
      </form>

      {sparkline && (
        <figure className="mb-6 rounded-xl border border-border/80 bg-surface-warm/50 p-4">
          <div className="flex justify-between font-mono text-[11px] text-muted-foreground mb-2 tabular">
            <span>{isDe ? "Gewichtsverlauf" : "Weight trend"}</span>
            <span>
              {sparkline.minW} g — {sparkline.maxW} g
            </span>
          </div>
          <svg
            viewBox={`0 0 ${sparkline.w} ${sparkline.h}`}
            className="w-full h-28 overflow-visible"
            role="img"
            aria-label={isDe ? "Gewichtsverlauf in Gramm" : "Weight trend in grams"}
          >
            <polyline
              fill="none"
              stroke="rgb(var(--accent))"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={sparkline.polyline}
            />
            {sparkline.points.map((p) => (
              <circle key={p.id} cx={p.x} cy={p.y} r="4" className="fill-surface stroke-accent" strokeWidth="2">
                <title>{`${p.date}: ${p.weight} g`}</title>
              </circle>
            ))}
          </svg>
        </figure>
      )}

      {entries.length === 0 ? (
        <p className="text-body-sm text-muted-foreground py-4 text-center border-t border-border/60">
          {isDe
            ? "Noch keine Einträge vorhanden. Trage ein Gewicht oder eine Beobachtung ein, um das Protokoll zu starten."
            : "No entries yet. Add a weight or observation to start your log."}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-body-sm">
            <thead>
              <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                <th className="py-2 pr-4 font-normal">{isDe ? "Datum" : "Date"}</th>
                <th className="py-2 pr-4 font-normal">{isDe ? "Gewicht" : "Weight"}</th>
                <th className="py-2 pr-4 font-normal">{isDe ? "Notiz" : "Note"}</th>
                <th className="py-2 text-right font-normal print:hidden" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {entries.map((entry) => (
                <tr key={entry.id}>
                  <td className="py-2.5 pr-4 font-mono tabular whitespace-nowrap">{entry.date}</td>
                  <td className="py-2.5 pr-4 font-mono tabular whitespace-nowrap text-accent">
                    {entry.weight !== null ? `${entry.weight} g` : "—"}
                  </td>
                  <td className="py-2.5 pr-4 text-foreground/90">{entry.note || "—"}</td>
                  <td className="py-2.5 text-right print:hidden">
                    <button
                      type="button"
                      onClick={() => removeEntry(entry.id)}
                      aria-label={isDe ? "Eintrag löschen" : "Delete entry"}
                      className="p-1 text-muted-foreground hover:text-accent"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
