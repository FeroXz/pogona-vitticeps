export const loci = [
  { id: "hypo", name: "Hypo", mode: "recessive" },
  { id: "trans", name: "Translucent", mode: "recessive" },
  { id: "zero", name: "Zero", mode: "recessive" },
  { id: "wit", name: "Witblits", mode: "recessive" },
  { id: "rec", name: "Recessive Leatherback", mode: "recessive" },
  { id: "leather", name: "Leatherback", mode: "incomplete" },
  { id: "dunner", name: "Dunner", mode: "dominant" },
  { id: "stripe", name: "Genetic Stripe", mode: "dominant" },
  { id: "lines", name: "Unbroken Lines", mode: "dominant" },
] as const

export type Locus = typeof loci[number]
export type Gene = Locus["id"]
export type State = "clear" | "one" | "two" | "half" | "thirds" | "unknown"
export type Parent = Partial<Record<Gene, State>>
export type Pair = [Parent, Parent]
export type Copies = 0 | 1 | 2
type Outcome = { copies: Copies; chance: number }
type Combination = { genes: Partial<Record<Gene, Copies>>; chance: number }

// One offspring, marginalised over a possible carrier parent's genotype.
const transmission = { clear: 0, one: 0.5, two: 1, half: 0.25, thirds: 1 / 3 }

export function cross(a: State = "clear", b: State = "clear"): Outcome[] | null {
  if (a === "unknown" || b === "unknown") return null
  const x = transmission[a], y = transmission[b]
  const odds: Outcome[] = [
    { copies: 0, chance: (1 - x) * (1 - y) },
    { copies: 1, chance: x * (1 - y) + y * (1 - x) },
    { copies: 2, chance: x * y },
  ]
  return odds.filter(item => item.chance > 0)
}

export function carrierIfUnaffected(odds: Outcome[]) {
  const carrier = odds.find(o => o.copies === 1)?.chance ?? 0
  const clear = odds.find(o => o.copies === 0)?.chance ?? 0
  return carrier + clear ? carrier / (carrier + clear) : null
}

export function calculate([a, b]: Pair) {
  const unknown: string[] = []
  const traits: { locus: Locus; odds: Outcome[] }[] = []
  for (const locus of loci) {
    const { id } = locus
    const odds = cross(a[id], b[id])
    if (!odds) unknown.push(locus.name)
    else if (odds.some(o => o.copies > 0)) traits.push({ locus, odds })
  }
  return { traits, unknown }
}

export function combine(traits: ReturnType<typeof calculate>["traits"], genotype: boolean) {
  let rows: Combination[] = [{ genes: {}, chance: 1 }]
  for (const { locus, odds } of traits) {
    // Merge carriers with clear animals and dominant copy counts only in the phenotype view.
    const groups = new Map<Copies, number>()
    for (const { copies, chance } of odds) {
      let key = copies
      if (!genotype && locus.mode === "recessive" && copies === 1) key = 0
      if (!genotype && locus.mode === "dominant" && copies === 2) key = 1
      groups.set(key, (groups.get(key) ?? 0) + chance)
    }
    const next: Combination[] = []
    for (const row of rows) {
      for (const [copies, chance] of groups) {
        next.push({ genes: { ...row.genes, [locus.id]: copies }, chance: row.chance * chance })
      }
    }
    rows = next
  }
  return rows.sort((a, b) => b.chance - a.chance)
}

export function describe(genes: Combination["genes"], genotype: boolean, de: boolean) {
  const names: string[] = []
  const wero = genes.zero === 2 && genes.wit === 2
  const micro = genes.leather === 1 && genes.rec === 2
  const ht = genes.hypo === 2 && genes.trans === 2
  if (ht) names.push("Hypo Trans")
  if (wero) names.push("Wero")
  if (micro) names.push("Microscale")
  for (const { id, name, mode } of loci) {
    const copies = genes[id]
    if (!copies || (ht && (id === "hypo" || id === "trans")) ||
        (wero && (id === "zero" || id === "wit")) || (micro && (id === "leather" || id === "rec"))) continue
    if (mode === "recessive" && copies === 1) names.push("Het " + name)
    else if (id === "leather" && copies === 2) names.push("Silkback")
    else if (mode === "dominant" && genotype) names.push(name + " (" + copies + "×)")
    else names.push(name)
  }
  if (names.length) return names.join(" · ")
  if (genotype) return de ? "Keine der berechneten Varianten" : "No modelled variant"
  return de ? "Ohne sichtbare Modellmerkmale" : "No visible modelled traits"
}

export const lines = [
  "Paradox", "Red Monster", "Red", "Blood Red", "High Red", "Sandfire", "Citrus",
  "Yellow/Citrus", "Sunburst", "Orange", "Tangerine", "Blue", "Purple/Blue", "Blue Bar",
  "Brown/Tan/Sand", "Tan", "White", "Snow", "Leucistic", "Tiger", "Pied", "Silverback",
  "German Giant", "Coral", "Rainbow", "Lemon", "High Pink", "Albino",
] as const
