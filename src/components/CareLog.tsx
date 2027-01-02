import { useEffect, useMemo, useRef, useState } from "react"
import { Download, Plus, Trash2, Upload, UserPlus } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"

interface LogEntry {
  id: string
  date: string
  weight: number | null
  note: string
}

interface AnimalProfile {
  id: string
  name: string
  morph: string
  hatchDate: string
  entries: LogEntry[]
}

const LEGACY_KEY = "pogona-care-log-v1"
const STORAGE_KEY = "pogona-care-profiles-v2"
const CHECKLISTS_KEY = "pogona-checklists-v1"
const SITTER_KEY = "pogona-sitter-sheet-v1"

function createDefaultProfile(entries: LogEntry[] = []): AnimalProfile {
  return {
    id: "default",
    name: "Bartagame 1",
    morph: "",
    hatchDate: "",
    entries,
  }
}

function loadProfiles(): AnimalProfile[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
    const legacy = localStorage.getItem(LEGACY_KEY)
    if (legacy) {
      const legacyEntries = JSON.parse(legacy)
      if (Array.isArray(legacyEntries)) {
        return [createDefaultProfile(legacyEntries)]
      }
    }
  } catch {
    // Ignore invalid storage
  }
  return [createDefaultProfile()]
}

export function CareLog() {
  const { isDe } = useLanguage()
  const [profiles, setProfiles] = useState<AnimalProfile[]>(loadProfiles)
  const [activeId, setActiveId] = useState<string>(() => loadProfiles()[0]?.id ?? "default")
  const [showAddProfile, setShowAddProfile] = useState(false)
  const [newName, setNewName] = useState("")
  const [newMorph, setNewMorph] = useState("")
  const [newHatch, setNewHatch] = useState("")
  const [statusMsg, setStatusMsg] = useState("")

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [weight, setWeight] = useState("")
  const [note, setNote] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles))
    } catch {
      // Ignore storage errors
    }
  }, [profiles])

  const activeProfile = profiles.find((p) => p.id === activeId) ?? profiles[0]
  const entries = useMemo(() => activeProfile?.entries ?? [], [activeProfile])

  const addProfile = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = newName.trim()
    if (!trimmed) return
    const id = `animal-${Date.now()}`
    const created: AnimalProfile = {
      id,
      name: trimmed,
      morph: newMorph.trim(),
      hatchDate: newHatch,
      entries: [],
    }
    setProfiles((prev) => [...prev, created])
    setActiveId(id)
    setNewName("")
    setNewMorph("")
    setNewHatch("")
    setShowAddProfile(false)
  }

  const removeActiveProfile = () => {
    if (profiles.length <= 1) return
    const remaining = profiles.filter((p) => p.id !== activeProfile.id)
    setProfiles(remaining)
    setActiveId(remaining[0].id)
  }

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
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfile.id
          ? { ...p, entries: [next, ...p.entries].sort((a, b) => b.date.localeCompare(a.date)) }
          : p
      )
    )
    setWeight("")
    setNote("")
  }

  const removeEntry = (entryId: string) => {
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfile.id ? { ...p, entries: p.entries.filter((item) => item.id !== entryId) } : p
      )
    )
  }

  const exportCsv = () => {
    const header = isDe ? "Tier,Datum,Gewicht (g),Notiz" : "Animal,Date,Weight (g),Note"
    const safeName = activeProfile.name.replace(/"/g, '""')
    const rows = [...entries]
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((item) => `"${safeName}",${item.date},${item.weight ?? ""},"${item.note.replace(/"/g, '""')}"`)
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `pogona-${activeProfile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "protokoll"}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const exportJsonBackup = () => {
    let checklists = {}
    let sitter = {}
    try {
      checklists = JSON.parse(localStorage.getItem(CHECKLISTS_KEY) || "{}")
      sitter = JSON.parse(localStorage.getItem(SITTER_KEY) || "{}")
    } catch {
      // Ignore parse errors
    }
    const payload = {
      version: 2,
      exportedAt: new Date().toISOString(),
      profiles,
      checklists,
      sitter,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `pogona-backup-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)
    setStatusMsg(isDe ? "JSON-Backup heruntergeladen." : "JSON backup downloaded.")
  }

  const importJsonBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result))
        if (Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
          setProfiles(parsed.profiles)
          setActiveId(parsed.profiles[0].id)
        }
        if (parsed.checklists && typeof parsed.checklists === "object") {
          localStorage.setItem(CHECKLISTS_KEY, JSON.stringify(parsed.checklists))
        }
        if (parsed.sitter && typeof parsed.sitter === "object") {
          localStorage.setItem(SITTER_KEY, JSON.stringify(parsed.sitter))
        }
        setStatusMsg(isDe ? "Backup erfolgreich importiert." : "Backup imported successfully.")
      } catch {
        setStatusMsg(isDe ? "Ungültige Backup-Datei." : "Invalid backup file.")
      }
    }
    reader.readAsText(file)
    e.target.value = ""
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
          <p className="folio-kicker mb-1">{isDe ? "Lokal · mehrere Profile" : "Local · multi-profile"}</p>
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Gewichts- & Haltungsprotokoll" : "Weight & care log"}
          </h3>
          <p className="text-body-sm text-muted-foreground mt-1 max-w-[56ch]">
            {isDe
              ? "Verwalte mehrere Bartagamen getrennt auf deinem Gerät – mit CSV-Export und komplettem JSON-Backup."
              : "Track multiple dragons separately on your device – with CSV export and full JSON backup."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          {entries.length > 0 && (
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-full border border-foreground/25 px-3 py-1.5 text-caption font-mono hover:border-foreground"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              CSV
            </button>
          )}
          <button
            type="button"
            onClick={exportJsonBackup}
            className="inline-flex items-center gap-1.5 rounded-full border border-foreground/25 px-3 py-1.5 text-caption font-mono hover:border-foreground"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {isDe ? "Backup" : "Backup"}
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-full border border-foreground/25 px-3 py-1.5 text-caption font-mono hover:border-foreground"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            {isDe ? "Import" : "Import"}
          </button>
          <input ref={fileInputRef} type="file" accept="application/json" onChange={importJsonBackup} className="hidden" />
        </div>
      </div>

      {statusMsg && (
        <p role="status" className="mb-4 text-caption text-forest font-medium">
          {statusMsg}
        </p>
      )}

      {/* Profile switcher */}
      <div className="flex flex-wrap items-center gap-2 mb-5 pb-4 border-b border-border/70 print:hidden">
        {profiles.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={p.id === activeProfile.id}
            onClick={() => setActiveId(p.id)}
            className="rounded-full border border-foreground/25 px-3.5 py-1.5 text-body-sm hover:border-foreground aria-pressed:bg-foreground aria-pressed:text-background transition-colors"
          >
            {p.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowAddProfile((v) => !v)}
          className="inline-flex items-center gap-1 rounded-full border border-dashed border-foreground/35 px-3 py-1.5 text-body-sm text-muted-foreground hover:text-foreground hover:border-foreground"
        >
          <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{isDe ? "Tier hinzufügen" : "Add dragon"}</span>
        </button>
        {profiles.length > 1 && (
          <button
            type="button"
            onClick={removeActiveProfile}
            className="ml-auto text-caption text-muted-foreground hover:text-accent underline underline-offset-4"
          >
            {isDe ? "Profil löschen" : "Delete profile"}
          </button>
        )}
      </div>

      {showAddProfile && (
        <form onSubmit={addProfile} className="grid sm:grid-cols-3 gap-3 mb-5 p-4 rounded-xl bg-surface-warm/60 border border-border/70 print:hidden">
          <input
            type="text"
            required
            maxLength={40}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder={isDe ? "Name (Pflichtfeld)" : "Name (required)"}
            className="rounded-lg border border-foreground/25 bg-background px-3 py-2 text-body-sm"
          />
          <input
            type="text"
            maxLength={40}
            value={newMorph}
            onChange={(e) => setNewMorph(e.target.value)}
            placeholder={isDe ? "Morph (optional)" : "Morph (optional)"}
            className="rounded-lg border border-foreground/25 bg-background px-3 py-2 text-body-sm"
          />
          <div className="flex gap-2">
            <input
              type="date"
              value={newHatch}
              onChange={(e) => setNewHatch(e.target.value)}
              aria-label={isDe ? "Schlupfdatum" : "Hatch date"}
              className="flex-1 min-w-0 rounded-lg border border-foreground/25 bg-background px-2 py-2 text-body-sm"
            />
            <button type="submit" className="btn btn-primary py-2 px-3 shrink-0">
              {isDe ? "OK" : "Add"}
            </button>
          </div>
        </form>
      )}

      {(activeProfile.morph || activeProfile.hatchDate) && (
        <p className="mb-4 font-mono text-[11px] text-muted-foreground">
          {activeProfile.name}
          {activeProfile.morph ? ` · ${activeProfile.morph}` : ""}
          {activeProfile.hatchDate ? ` · ${isDe ? "Schlupf" : "Hatched"}: ${activeProfile.hatchDate}` : ""}
        </p>
      )}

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
            <span>
              {isDe ? "Gewichtsverlauf" : "Weight trend"} · {activeProfile.name}
            </span>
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
            ? "Noch keine Einträge für dieses Tier vorhanden."
            : "No entries yet for this dragon."}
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
