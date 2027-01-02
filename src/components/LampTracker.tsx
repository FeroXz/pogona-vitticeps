"use client"

import { useCallback, useState } from "react"
import { useLanguage } from "@/i18n/language-provider"

const LAMPS_KEY = "pogona-lamps-v1"

interface LampRecord {
  id: string
  type: "uvb" | "heat" | "fecal"
  label: string
  installed: string       // ISO date
  replaceAfterDays: number // 0 = no reminder (fecal)
  notes: string
}

const DEFAULT_LAMPS: LampRecord[] = [
  { id: "lamp-uvb", type: "uvb", label: "UVB-Röhre / UVB tube", installed: "", replaceAfterDays: 180, notes: "Herstellerangaben beachten, UVB-Messung empfohlen." },
  { id: "lamp-heat", type: "heat", label: "Wärmespot / Heat lamp", installed: "", replaceAfterDays: 365, notes: "Bei sichtbarer Schwäche oder verminderter Wärmeabgabe früher tauschen." },
  { id: "exam-fecal", type: "fecal", label: "Letzte Kotprobe / Last fecal exam", installed: "", replaceAfterDays: 180, notes: "Regelmäßige Kotuntersuchung durch eine reptilienkundige Praxis empfohlen." },
]

function parseDate(v: unknown): string | null {
  if (typeof v !== "string") return null
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return null
  if (!Number.isFinite(Date.parse(v))) return null
  if (new Date(v).toISOString().slice(0, 10) !== v) return null
  return v
}

function validate(v: unknown): v is LampRecord[] {
  if (!Array.isArray(v)) return false
  return v.every((r): r is LampRecord =>
    typeof r === "object" && r !== null &&
    typeof r.id === "string" && !!r.id &&
    (r.type === "uvb" || r.type === "heat" || r.type === "fecal") &&
    typeof r.label === "string" && !!r.label &&
    (r.installed === "" || parseDate(r.installed) !== null) &&
    typeof r.replaceAfterDays === "number" && r.replaceAfterDays >= 0 &&
    typeof r.notes === "string")
}

function loadLamps(): LampRecord[] {
  if (typeof localStorage === "undefined") return DEFAULT_LAMPS
  try {
    const raw = localStorage.getItem(LAMPS_KEY)
    const parsed = raw === null ? DEFAULT_LAMPS : JSON.parse(raw)
    if (!validate(parsed)) return DEFAULT_LAMPS
    return parsed
  } catch {
    return DEFAULT_LAMPS
  }
}

function saveLamps(lamps: LampRecord[]) {
  if (typeof localStorage === "undefined") return
  try { localStorage.setItem(LAMPS_KEY, JSON.stringify(lamps)) } catch { /* ignore */ }
}

function daysSince(dateStr: string): number | null {
  const d = new Date(dateStr + "T00:00:00")
  const now = new Date()
  return Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))
}

function dueIn(daysSinceInstall: number | null, replaceAfterDays: number): number | null {
  if (daysSinceInstall === null || replaceAfterDays <= 0) return null
  return replaceAfterDays - daysSinceInstall
}

function statusLabel(due: number | null, isDe: boolean): { label: string; kind: "ok" | "soon" | "overdue" | "none" } {
  if (due === null) return { label: isDe ? "Nicht gesetzt" : "Not set", kind: "none" }
  if (due <= 0) return { label: isDe ? "Überfällig" : "Overdue", kind: "overdue" }
  if (due <= 30) return { label: isDe ? "Demnächst fällig" : "Due soon", kind: "soon" }
  return { label: isDe ? "In Ordnung" : "OK", kind: "ok" }
}

export function LampTracker() {
  const { isDe } = useLanguage()
  const [lamps, setLamps] = useState<LampRecord[]>(() => loadLamps())

  const updateInstalled = useCallback((id: string, date: string) => {
    setLamps(prev => {
      const next = prev.map(r => r.id === id ? { ...r, installed: date } : r)
      saveLamps(next)
      return next
    })
  }, [])

  const updateNotes = useCallback((id: string, notes: string) => {
    setLamps(prev => {
      const next = prev.map(r => r.id === id ? { ...r, notes } : r)
      saveLamps(next)
      return next
    })
  }, [])

  const rows = lamps.map(lamp => {
    const days = lamp.installed ? daysSince(lamp.installed) : null
    const due = dueIn(days, lamp.replaceAfterDays)
    const status = statusLabel(due, isDe)
    return { lamp, days, due, status }
  })

  return (
    <section className="editorial-container py-8 space-y-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
        <h3 className="font-serif text-heading-lg text-foreground">
          {isDe ? "Lampen & Wartung" : "Lamps & maintenance"}
        </h3>
        <p className="font-mono text-[11px] text-muted-foreground tabular">
          {isDe ? "Einbau, Wechsel und Kontrollen" : "Installation, replacement and checks"}
        </p>
      </div>
      <p className="text-body text-muted-foreground leading-relaxed max-w-[70ch]">
        {isDe
          ? "Trage das Einbaudatum von UVB-Röhre, Wärmespot und die letzte Kotprobe ein. Die Seite zeigt an, wann ein Wechsel oder eine Untersuchung erneut empfohlen wird. Alle Daten bleiben nur auf deinem Gerät."
          : "Record the installation dates for the UVB tube, heat lamp and last fecal exam. The page shows when a replacement or checkup is recommended. All data stays on your device only."}
      </p>

      <div className="overflow-x-auto border border-border rounded-xl bg-surface">
        <table className="w-full text-left border-collapse text-body-sm">
          <thead>
            <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
              <th className="py-3 pr-4 font-normal">{isDe ? "Gerät" : "Device"}</th>
              <th className="py-3 pr-4 font-normal">{isDe ? "Eingebaut" : "Installed"}</th>
              <th className="py-3 font-normal">{isDe ? "Tage seit Einbau" : "Days since install"}</th>
              <th className="py-3 pr-4 font-normal text-right">{isDe ? "Wechsel / Kontrolle" : "Replace / check"}</th>
              <th className="py-3 text-right font-normal print:hidden" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {rows.map(({ lamp, days, due, status }) => {
              const isDueSoon = status.kind === "soon" || status.kind === "overdue"
              return (
                <tr key={lamp.id} className={`group ${isDueSoon ? "bg-accent/10" : ""}`}>
                  <td data-label={isDe ? "Gerät" : "Device"} className="py-3.5 pr-4 font-serif text-[1.05rem] text-foreground">
                    {lamp.label}
                  </td>
                  <td data-label={isDe ? "Eingebaut" : "Installed"} className="py-3.5 pr-4 font-mono tabular">
                    <input
                      type="date"
                      value={lamp.installed}
                      onChange={e => updateInstalled(lamp.id, e.target.value)}
                      className="rounded-lg border border-foreground/25 bg-background px-2 py-1 text-[11px] text-foreground focus:border-accent"
                    />
                  </td>
                  <td data-label={isDe ? "Tage seit Einbau" : "Days since install"} className="py-3.5 font-mono tabular text-muted-foreground">
                    {days === null ? (isDe ? "–" : "–") : days}
                  </td>
                  <td data-label={isDe ? "Wechsel / Kontrolle" : "Replace / check"} className="py-3.5 pr-4 text-right">
                    <div className="flex items-end gap-1">
                      <span className={`font-mono tabular ${status.kind === "overdue" ? "text-accent font-medium" : status.kind === "soon" ? "text-ochre font-medium" : "text-forest text-sm"}`}>
                        {due === null ? (isDe ? "–" : "–") : due <= 0 ? (isDe ? "überfällig" : "overdue") : `in ${due} ${isDe ? "Tagen" : "days"}`}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">{status.label}</span>
                    </div>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {lamp.replaceAfterDays > 0
                        ? (isDe ? `Empfohlener Wechsel nach ${lamp.replaceAfterDays} Tagen` : `Recommended replacement after ${lamp.replaceAfterDays} days`)
                        : (isDe ? "Kein fester Wechselintervall" : "No fixed replacement interval")}
                    </p>
                  </td>
                  <td className="py-3.5 text-right print:hidden">
                    <button
                      type="button"
                      onClick={() => updateNotes(lamp.id, window.prompt(isDe ? "Notiz hinzufügen" : "Add note", lamp.notes) ?? lamp.notes)}
                      className="p-1 text-muted-foreground hover:text-accent"
                      title={isDe ? "Notiz bearbeiten" : "Edit note"}
                    >
                      <svg className="h-3.5 w-3.5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 pt-4 border-t border-border/60 space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">{isDe ? "Hinweise" : "Notes"}</p>
        <ul className="list-disc list-inside text-body-sm text-muted-foreground space-y-1 max-w-[64ch]">
          <li>{isDe ? "UVB-Röhren verlieren auch bei weiterhin sichtbarem Licht an Leistung. Ein Wechsel nach Herstellerangaben oder UVB-Messung ist ratsam." : "UVB tubes lose output even while still emitting visible light. Replace per manufacturer guidance or after UVB measurement."}</li>
          <li>{isDe ? "Wärmespots sollten bei sichtbarer Schwäche oder verminderter Wärmeabgabe getauscht werden." : "Heat lamps should be replaced when visibly weak or giving off less heat."}</li>
          <li>{isDe ? "Kotproben werden regelmäßig durch eine reptilienkundige Praxis untersucht, um Parasiten früh zu erkennen." : "Fecal exams by a reptile vet help detect parasites early."}</li>
        </ul>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="inline-flex items-center gap-1.5 rounded-full border border-foreground/25 px-3 py-1.5 text-caption font-mono hover:border-foreground">
          <svg className="h-3.5 w-3.5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          {isDe ? "Alle zurücksetzen" : "Reset all"}
        </button>
      </div>
    </section>
  )
}
