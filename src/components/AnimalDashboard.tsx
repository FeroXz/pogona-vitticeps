"use client"

import { useMemo, useState } from "react"
import { useLanguage } from "@/i18n/language-provider"
import { type AnimalProfile, keys } from "@/lib/backup"
import { useLocalRecord } from "@/hooks/useLocalRecord"
import { WeightCurve } from "./WeightCurve"

interface DashboardStats {
  ageDays: number | null
  ageText: string
  latestWeight: number | null
  latestDate: string | null
  entryCount: number
  weightTrend: "up" | "down" | "stable" | null
}

function calculateAge(hatchDate: string | undefined, lang: "de" | "en"): { days: number | null; text: string } {
  if (!hatchDate) return { days: null, text: lang === "de" ? "Unbekannt" : "Unknown" }
  const hatched = new Date(hatchDate + "T00:00:00")
  const now = new Date()
  const days = Math.floor((now.getTime() - hatched.getTime()) / (1000 * 60 * 60 * 24))
  if (days < 0) return { days: null, text: lang === "de" ? "Zukunftsdatum" : "Future date" }
  const years = Math.floor(days / 365)
  const months = Math.floor((days % 365) / 30)
  const isDe = lang === "de"
  if (years > 0) {
    const remainder = days % 365
    const m = Math.floor(remainder / 30)
    return { days, text: isDe ? `${years} Jahr${years > 1 ? "e" : ""}, ${m} Monat${m > 1 ? "e" : ""}` : `${years} year${years > 1 ? "s" : ""}, ${m} month${m > 1 ? "s" : ""}` }
  }
  return { days, text: isDe ? `${months} Monat${months > 1 ? "e" : ""}` : `${months} month${months > 1 ? "s" : ""}` }
}

function createDefaultProfile(): AnimalProfile {
  return {
    id: "animal-default",
    name: "Bartagame 1",
    morph: "",
    hatchDate: "",
    entries: [],
  }
}

export function AnimalDashboard() {
  const { lang, isDe } = useLanguage()
  const [profiles] = useLocalRecord(keys.profiles, () => {
    try {
      const saved = localStorage.getItem(keys.profiles)
      if (saved === null) return [createDefaultProfile()]
      const parsed = JSON.parse(saved)
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [createDefaultProfile()]
    } catch {
      return [createDefaultProfile()]
    }
  }, [createDefaultProfile()])

  const [activeId, setActiveId] = useState(profiles[0].id)
  const profile = profiles.find((p) => p.id === activeId) ?? profiles[0]

  const entries = useMemo(() => [...profile.entries].sort((a, b) => b.date.localeCompare(a.date)), [profile.entries])
  const weightEntries = entries.filter(e => e.weight !== null)

  const { days: ageDays, text: ageText } = calculateAge(profile.hatchDate, lang)
  const latestWeight = weightEntries[0]?.weight ?? null
  const latestDate = weightEntries[0]?.date ?? null

  let weightTrend: "up" | "down" | "stable" | null = null
  if (weightEntries.length >= 2) {
    const first = weightEntries[weightEntries.length - 1].weight!
    const last = weightEntries[0].weight!
    const diff = last - first
    if (Math.abs(diff) < 1) weightTrend = "stable"
    else weightTrend = diff > 0 ? "up" : "down"
  }

  const stats: DashboardStats = {
    ageDays,
    ageText,
    latestWeight,
    latestDate,
    entryCount: entries.length,
    weightTrend,
  }

  const formatDate = (d: string) => {
    const [y, m, day] = d.split("-").map(Number)
    if (!y) return d
    return isDe ? `${String(day).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}` : `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`
  }

  const trendLabel = (t: DashboardStats["weightTrend"]): string => {
    if (!t) return isDe ? "–" : "–"
    const labels: Record<"up" | "down" | "stable", string> = {
      up: isDe ? "Zunahme" : "Increase",
      down: isDe ? "Abnahme" : "Decrease",
      stable: isDe ? "Stabil" : "Stable",
    }
    return labels[t]
  }

  return (
    <section className="editorial-container py-8 space-y-8">
      {/* Profile header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-border/70 pb-6">
        <div>
          <p className="folio-kicker mb-1">{isDe ? "Tierprofil" : "Animal profile"}</p>
          <h2 className="font-serif text-heading-lg text-foreground">{profile.name}</h2>
          {profile.morph && (
            <p className="font-mono text-[11px] text-muted-foreground mt-1">
              {isDe ? `Morph: ${profile.morph}` : `Morph: ${profile.morph}`}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {profiles.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === profile.id}
              onClick={() => setActiveId(p.id)}
              className={`rounded-full border px-3 py-1.5 text-body-sm transition-colors ${p.id === profile.id
                ? "border-foreground bg-foreground text-background" : "border-foreground/25 text-muted-foreground hover:border-foreground"}`}
            >
              {p.name}
            </button>
          ))}
          <button type="button" className="inline-flex items-center gap-1.5 rounded-full border border-foreground/25 px-3 py-1.5 text-caption font-mono hover:border-foreground">
            <svg className="h-3.5 w-3.5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
            {isDe ? "Gewicht eintragen" : "Add weight"}
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-full border border-foreground/25 px-3 py-1.5 text-caption font-mono hover:border-foreground">
            <svg className="h-3.5 w-3.5" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            {isDe ? "Protokoll" : "Care log"}
          </button>
        </div>
      </div>

      {/* Key stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-border bg-surface">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-1">{isDe ? "Alter" : "Age"}</p>
          <p className="font-serif text-heading-lg text-foreground">{stats.ageText}</p>
        </div>
        <div className="p-4 rounded-xl border border-border bg-surface">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-1">{isDe ? "Letztes Gewicht" : "Last weight"}</p>
          <p className={`font-serif text-heading-lg ${stats.latestWeight !== null ? "text-foreground" : "text-muted-foreground"}`}>
            {stats.latestWeight !== null ? `${stats.latestWeight} g` : (isDe ? "–" : "–")}
          </p>
        </div>
        <div className="p-4 rounded-xl border border-border bg-surface">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-1">{isDe ? "Gewichtstrend" : "Weight trend"}</p>
          <p className={`font-mono text-data-sm font-medium tabular ${stats.weightTrend === "up" ? "text-forest" : stats.weightTrend === "down" ? "text-accent" : "text-muted-foreground"}`}>
            {trendLabel(stats.weightTrend)}
          </p>
        </div>
        <div className="p-4 rounded-xl border border-border bg-surface">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-1">{isDe ? "Einträge" : "Entries"}</p>
          <p className="font-serif text-heading-lg text-foreground">{stats.entryCount}</p>
        </div>
      </div>

      {/* Weight chart */}
      {weightEntries.length >= 2 && (
        <div className="order-first lg:order-none">
          <WeightCurve entries={profile.entries} lang={lang} />
        </div>
      )}

      {/* Recent entries */}
      <div className="space-y-3">
        <h3 className="font-serif text-heading-md text-foreground">
          {isDe ? "Letzte Protokoll-Einträge" : "Recent care log entries"}
        </h3>
        {entries.length === 0 ? (
          <p className="text-body-sm text-muted-foreground py-4 text-center border-t border-border/60">
            {isDe ? "Noch keine Einträge für dieses Tier." : "No entries yet for this dragon."}
          </p>
        ) : (
          <div className="space-y-2">
            {entries.slice(0, 5).map((entry) => (
              <div key={entry.id} className="flex flex-wrap items-baseline justify-between gap-2 p-2 rounded-lg border border-border/60 bg-surface-warm/40">
                <span className="font-mono text-[11px] tabular text-muted-foreground">{formatDate(entry.date)}</span>
                {entry.weight !== null ? (
                  <span className={`font-mono text-data-sm tabular ${entry.weight > 0 ? "text-foreground" : "text-muted-foreground"}`}>
                    {entry.weight} g
                  </span>
                ) : (
                  <span className="font-mono text-data-sm tabular text-muted-foreground">—</span>
                )}
                <span className="text-body-sm text-foreground/85 truncate max-w-[30ch]">{entry.note || (isDe ? "–" : "–")}</span>
              </div>
            ))}
            {entries.length > 5 && (
              <button type="button" className="text-body-sm underline underline-offset-4 mt-2">
                {isDe ? "Alle Einträge im Protokoll ansehen" : "View all entries in care log"}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Quick info */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 rounded-xl border border-border bg-surface">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-2">{isDe ? "Allgemein" : "General"}</p>
          <dl className="space-y-2 text-body-sm">
            <dt className="font-mono text-[11px] text-muted-foreground">{isDe ? "Name" : "Name"}</dt>
            <dd className="text-foreground">{profile.name}</dd>
            {profile.morph && (
              <>
                <dt className="font-mono text-[11px] text-muted-foreground">{isDe ? "Morph" : "Morph"}</dt>
                <dd className="text-foreground">{profile.morph}</dd>
              </>
            )}
            {profile.hatchDate && (
              <>
                <dt className="font-mono text-[11px] text-muted-foreground">{isDe ? "Geschlüpft" : "Hatched"}</dt>
                <dd className="text-foreground">{formatDate(profile.hatchDate)}</dd>
              </>
            )}
          </dl>
        </div>
        <div className="p-4 rounded-xl border border-border bg-surface">
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-2">{isDe ? "Tipp" : "Tip"}</p>
          <p className="text-body-sm text-muted-foreground leading-relaxed">
            {isDe
              ? "Wäge deine Bartagame regelmäßig zur gleichen Tageszeit – idealerweise vor der ersten Fütterung – um verlässliche Gewichtstrends zu erhalten."
              : "Weigh your dragon regularly at the same time of day – ideally before the first feeding – to get reliable weight trends."}
          </p>
        </div>
      </div>
    </section>
  )
}
