export interface LogEntry {
  id: string
  date: string
  weight: number | null
  note: string
}

export interface AnimalProfile {
  id: string
  name: string
  morph: string
  hatchDate: string
  entries: LogEntry[]
}

export const keys = {
  profiles: "pogona-care-profiles-v2",
  checklists: "pogona-checklists-v1",
  sitter: "pogona-sitter-sheet-v1",
} as const
export const recoveryKey = "pogona-recovery-v2"
export type Backup = {
  version: 2
  exportedAt: string
  profiles: AnimalProfile[]
  checklists: Record<string, boolean>
  sitter: Partial<Record<"name" | "vet" | "emergency" | "lights" | "note", string>>
}

function record(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === "object" && !Array.isArray(v)
}
function date(v: unknown) {
  return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) &&
    Number.isFinite(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v
}
function uniqueRows(v: unknown, valid: (row: Record<string, unknown>) => boolean) {
  const ids = new Set<string>()
  return Array.isArray(v) && v.every(row => {
    if (!record(row) || typeof row.id !== "string" || !row.id.trim() || ids.has(row.id)) return false
    ids.add(row.id)
    return valid(row)
  })
}
export function validProfiles(v: unknown): v is AnimalProfile[] {
  return Array.isArray(v) && v.length > 0 && uniqueRows(v, p =>
    typeof p.name === "string" && !!p.name.trim() && typeof p.morph === "string" &&
    (p.hatchDate === "" || date(p.hatchDate)) &&
    uniqueRows(p.entries, e => date(e.date) && typeof e.note === "string" &&
      (e.weight === null ? !!e.note.trim() : typeof e.weight === "number" && e.weight > 0 && e.weight <= 2000)))
}
export function validChecks(v: unknown): v is Backup["checklists"] {
  return record(v) && Object.entries(v).every(([k, value]) =>
    /^(purchase|arrival|hygiene)-\d+$/.test(k) && typeof value === "boolean")
}
export function validSitter(v: unknown): v is Backup["sitter"] {
  return record(v) && Object.entries(v).every(([k, value]) =>
    ["name", "vet", "emergency", "lights", "note"].includes(k) && typeof value === "string")
}
export function parseBackup(raw: string): Backup {
  const v: unknown = JSON.parse(raw)
  if (!record(v) || v.version !== 2 || typeof v.exportedAt !== "string" ||
      !Number.isFinite(Date.parse(v.exportedAt)) || !validProfiles(v.profiles) ||
      !validChecks(v.checklists) || !validSitter(v.sitter)) throw Error("Invalid backup")
  return { version: 2, exportedAt: v.exportedAt, profiles: v.profiles, checklists: v.checklists, sitter: v.sitter }
}
export function snapshot(store: Storage, profiles: AnimalProfile[]): Backup {
  return parseBackup(JSON.stringify({
    version: 2, exportedAt: new Date().toISOString(), profiles,
    checklists: JSON.parse(store.getItem(keys.checklists) ?? "{}"),
    sitter: JSON.parse(store.getItem(keys.sitter) ?? "{}"),
  }))
}

// Keep a single reversible snapshot. If a write fails, restore the original strings.
export function replaceBackup(store: Storage, next: Backup, previous: Backup) {
  const writes = [
    [recoveryKey, JSON.stringify(previous)],
    ...Object.entries(keys).map(([field, key]) => [key, JSON.stringify(next[field as keyof typeof keys])]),
  ]
  const old = writes.map(([key]) => store.getItem(key))
  const done: number[] = []
  try {
    for (const [i, [key, value]] of writes.entries()) {
      store.setItem(key, value)
      done.push(i)
    }
  } catch (error) {
    for (const i of done.reverse()) store.removeItem(writes[i][0])
    for (const i of done) {
      const value = old[i]
      if (value !== null) store.setItem(writes[i][0], value)
    }
    throw error
  }
}
