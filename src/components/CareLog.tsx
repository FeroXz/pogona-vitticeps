import { printSection } from "@/lib/print"
import { useMemo, useRef, useState } from "react"
import { Download, Plus, Trash2, Upload, UserPlus } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"

import { keys, parseBackup, recoveryKey, replaceBackup, snapshot, validProfiles, type AnimalProfile, type Backup, type LogEntry } from "@/lib/backup"
import { useLocalRecord } from "@/hooks/useLocalRecord"

function today() {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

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
  const saved = localStorage.getItem(keys.profiles)
  const profiles = saved === null
    ? [createDefaultProfile(JSON.parse(localStorage.getItem("pogona-care-log-v1") ?? "[]"))]
    : JSON.parse(saved)
  if (!validProfiles(profiles)) throw Error("Invalid profiles")
  return profiles
}

function hasRecovery() {
  if (typeof window === "undefined") return false
  try { return !!localStorage.getItem(recoveryKey) } catch { return false }
}

export function CareLog() {
  const { isDe } = useLanguage()
  const [profiles, setProfiles, failed] = useLocalRecord(keys.profiles, loadProfiles, [createDefaultProfile()])
  const [activeId, setActiveId] = useState(profiles[0].id)
  const [pending, setPending] = useState<Backup | null>(null)
  const [canRestore, setCanRestore] = useState(hasRecovery)
  const [showAddProfile, setShowAddProfile] = useState(false)
  const [newName, setNewName] = useState("")
  const [newMorph, setNewMorph] = useState("")
  const [newHatch, setNewHatch] = useState("")
  const [statusMsg, setStatusMsg] = useState("")

  const [date, setDate] = useState(today)
  const [weight, setWeight] = useState("")
  const [note, setNote] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  function switchProfile(id: string) {
    setActiveId(id)
    setWeight("")
    setNote("")
    setDate(today())
  }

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
    switchProfile(id)
    setNewName("")
    setNewMorph("")
    setNewHatch("")
    setShowAddProfile(false)
  }

  const removeActiveProfile = () => {
    if (profiles.length <= 1) return
    if (!window.confirm(isDe ? `„${activeProfile.name}“ mit allen ${entries.length} Einträgen löschen?` : `Delete ${activeProfile.name} and all ${entries.length} entries?`)) return
    if (failed || !saveRecovery()) return
    const remaining = profiles.filter((p) => p.id !== activeProfile.id)
    setProfiles(remaining)
    switchProfile(remaining[0].id)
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
    if (failed || !window.confirm(isDe ? "Diesen Eintrag löschen?" : "Delete this entry?") || !saveRecovery()) return
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === activeProfile.id ? { ...p, entries: p.entries.filter((item) => item.id !== entryId) } : p
      )
    )
  }

  const exportCsv = () => {
    const header = isDe ? "Tier,Datum,Gewicht (g),Notiz" : "Animal,Date,Weight (g),Note"
    const asText = (value: string) => /^[\s]*[=+@-]/.test(value) ? "'" + value : value
    const safeName = asText(activeProfile.name).replace(/"/g, '""')
    const rows = [...entries]
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((item) => `"${safeName}",${item.date},${item.weight ?? ""},"${asText(item.note).replace(/"/g, '""')}"`)
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `pogona-${activeProfile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "protokoll"}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  const exportJsonBackup = () => {
    let payload: Backup
    try { payload = snapshot(localStorage, profiles) }
    catch {
      setStatusMsg(isDe ? "Backup unvollständig. Lokale Daten prüfen." : "Incomplete backup. Check local data.")
      return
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

  function saveRecovery() {
    try {
      localStorage.setItem(recoveryKey, JSON.stringify(snapshot(localStorage, profiles)))
      setCanRestore(true)
      return true
    } catch {
      setStatusMsg(isDe ? "Sicherung fehlgeschlagen. Nichts gelöscht." : "Backup failed. Nothing deleted.")
      return false
    }
  }

  async function importJsonBackup(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ""
    if (!file) return
    setPending(null)
    setStatusMsg("")
    try {
      if (file.size > 10 * 1024 * 1024) throw Error()
      setPending(parseBackup(await file.text()))
    } catch {
      setStatusMsg(isDe ? "Ungültiges Backup. Erwartet wird Version 2 bis 10 MB." : "Invalid backup. Expected version 2 up to 10 MB.")
    }
  }

  function previewRecovery() {
    try {
      setPending(parseBackup(localStorage.getItem(recoveryKey) ?? ""))
      setStatusMsg("")
    } catch {
      setStatusMsg(isDe ? "Sicherung nicht lesbar." : "Cannot read recovery copy.")
    }
  }

  function applyImport(next: Backup) {
    try {
      replaceBackup(localStorage, next, snapshot(localStorage, profiles))
      window.dispatchEvent(new Event("pogona-restored"))
      switchProfile(next.profiles[0].id)
      setShowAddProfile(false)
      setPending(null)
      setCanRestore(true)
      setStatusMsg(isDe ? "Import abgeschlossen. Der vorherige Stand ist gesichert." : "Imported. The previous data is backed up.")
    } catch {
      setStatusMsg(isDe ? "Import abgebrochen. Lokale Daten und Speicherplatz prüfen." : "Import stopped. Check local data and free storage.")
    }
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
    <div id="care-log" className="min-w-0 border border-border rounded-2xl bg-surface p-5 sm:p-8">
      <h2 className="hidden print:block">{isDe ? "Tierarztbericht" : "Veterinary report"} · {activeProfile.name}</h2>
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5 print:hidden">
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
          <button type="button" className="rounded-full border border-foreground/25 px-3 py-1.5 text-caption" onClick={() => printSection("care-log")}>{isDe ? "Tierarztbericht drucken" : "Print vet report"}</button>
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

      {failed && <p role="alert" className="print:hidden mb-4">{isDe ? "Lokale Profile nicht lesbar oder nicht gespeichert. Änderungen können verloren gehen." : "Local profiles unavailable or unsaved. Changes may be lost."}</p>}
      {canRestore && <button className="underline text-body-sm mb-4 print:hidden" onClick={previewRecovery}>
        {isDe ? "Letzten gesicherten Stand ansehen" : "Preview recovery copy"}
      </button>}
      {pending && <section className="mb-4 p-4 bg-surface-warm rounded-xl space-y-3 print:hidden" aria-live="polite">
        <h4 className="font-serif text-heading-md">{isDe ? "Sicherung prüfen" : "Review backup"}</h4>
        <p className="break-words">{new Date(pending.exportedAt).toLocaleString(isDe ? "de-DE" : "en-GB")} · {pending.profiles.map(p => p.name).join(", ")}</p>
        <p>{pending.profiles.length} {isDe ? "Profile" : "profiles"} · {pending.profiles.reduce((n, p) => n + p.entries.length, 0)} {isDe ? "Einträge" : "entries"}</p>
        <p>{isDe ? "Ersetzt alle Profile, Checklisten und das Urlaubsblatt. Der aktuelle Stand ersetzt die bisherige lokale Sicherung." : "Replaces all profiles, checklists and sitter details. Current data replaces the previous local recovery copy."}</p>
        <div className="flex flex-wrap gap-4">
          <button className="underline" onClick={() => setPending(null)}>{isDe ? "Abbrechen" : "Cancel"}</button>
          <button disabled={failed} className="btn btn-primary" onClick={() => applyImport(pending)}>{isDe ? "Daten ersetzen" : "Replace data"}</button>
        </div>
      </section>}
      {statusMsg && (
        <p role="status" className="print:hidden mb-4 text-body-sm font-medium">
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
            onClick={() => switchProfile(p.id)}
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
            disabled={failed} onClick={removeActiveProfile}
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
            aria-label={isDe ? "Tiername" : "Animal name"}
            placeholder={isDe ? "Name (Pflichtfeld)" : "Name (required)"}
            className="rounded-lg border border-foreground/25 bg-background px-3 py-2 text-body-sm"
          />
          <input
            type="text"
            maxLength={40}
            value={newMorph}
            onChange={(e) => setNewMorph(e.target.value)}
            aria-label="Morph"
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

      <form onSubmit={addEntry} className="grid sm:grid-cols-[1fr_1fr] [&_label]:min-w-0 gap-3 mb-6 print:hidden">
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
          <table className="mobile-rows w-full text-left border-collapse text-body-sm">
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
                  <td data-label={isDe ? "Datum" : "Date"} className="py-2.5 pr-4 font-mono tabular whitespace-nowrap">{entry.date}</td>
                  <td data-label={isDe ? "Gewicht" : "Weight"} className="py-2.5 pr-4 font-mono tabular whitespace-nowrap text-accent">
                    {entry.weight !== null ? `${entry.weight} g` : "—"}
                  </td>
                  <td data-label={isDe ? "Notiz" : "Note"} className="py-2.5 pr-4 text-foreground/90">{entry.note || "—"}</td>
                  <td className="py-2.5 text-right print:hidden">
                    <button
                      type="button"
                      disabled={failed} onClick={() => removeEntry(entry.id)}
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
