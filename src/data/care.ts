export const enclosureSpecs = [
  { label: 'Minimum (1 adult)', value: '150 × 80 × 80 cm (L×W×H)', note: 'Absolute minimum' },
  { label: 'Recommended (1 adult)', value: '180 × 80 × 100 cm', note: 'Allows proper gradient' },
  { label: 'Pair / Trio (1.2)', value: '≥ 200 × 100 × 100 cm', note: 'Multiple basking zones' },
  { label: 'Substrate depth', value: '10–15 cm', note: 'For digging/burrowing' },
  { label: 'Ventilation', value: 'Cross-flow (mesh front + top)', note: 'Prevents respiratory issues' },
] as const

export const lightingSpecs = [
  {
    component: 'UVB (T5 HO)',
    spec: 'Arcadia 12% Desert or ZooMed 10.0 T5 HO',
    distance: '30–40 cm to basking',
    replacement: '12 months (UVB drops invisibly)',
    control: '',
    schedule: '',
    purpose: '',
    note: '',
  },
  {
    component: 'Basking lamp',
    spec: 'Halogen flood 50–75 W (par38)',
    distance: 'Surface 40–45 °C (IR gun)',
    replacement: '',
    control: 'Dimming thermostat',
    schedule: '',
    purpose: '',
    note: '',
  },
  {
    component: 'Daylight LED',
    spec: '6500 K, ≥ 2500 lm',
    distance: '',
    replacement: '',
    control: '',
    schedule: 'Summer 14h / Winter 10h',
    purpose: 'Visual spectrum, plant growth',
    note: '',
  },
  {
    component: 'Night heat',
    spec: 'Ceramic heat emitter (only if < 18 °C)',
    distance: '',
    replacement: '',
    control: '',
    schedule: '',
    purpose: '',
    note: 'No light — disrupts circadian',
  },
] as const

export const substrateOptions = [
  { name: 'Sand–loam mix (70/30)', recommended: true, notes: 'Natural, holds burrows, low impaction risk when deep' },
  { name: 'Excavator clay (ZooMed)', recommended: true, notes: 'Hardens into diggable tunnels, zero impaction' },
  { name: 'Stone Desert (Exo Terra)', recommended: true, notes: 'Clay-sand blend, naturalistic, molds well' },
  { name: 'Bioactive (ABG mix + cleanup crew)', recommended: true, notes: 'Self-cleaning, requires establishment period' },
  { name: 'Calcium sand / Vita-Sand', recommended: false, notes: 'High impaction risk, clumps when wet' },
  { name: 'Reptile carpet / tile', recommended: false, notes: 'No digging, bacterial harbor, unnatural' },
  { name: 'Paper towel / newspaper', recommended: false, notes: 'Quarantine only — no enrichment' },
] as const

export const furniture = [
  { item: 'Basking platform', spec: 'Flat stone (slate/flagstone) under heat', purpose: 'Belly heat absorption' },
  { item: 'UVB perch', spec: 'Branch/cork tube at UVB distance', purpose: 'Controlled UV exposure' },
  { item: 'Warm hide', spec: 'Cork tube on warm side', purpose: 'Security + thermoregulation' },
  { item: 'Cool hide', spec: 'Cork tube on cool side', purpose: 'Thermal choice' },
  { item: 'Humid hide', spec: 'Plastic box + sphagnum, entrance hole', purpose: 'Shed support, hydration' },
  { item: 'Climbing branches', spec: 'Grapevine, manzanita, cork', purpose: 'Exercise, enrichment' },
  { item: 'Water bowl', spec: 'Shallow, heavy ceramic', purpose: 'Drinking, soaking' },
  { item: 'Feeding dish', spec: 'Low-profile for greens', purpose: 'Prevents substrate ingestion' },
] as const

export const dosAndDonts = {
  do: [
    'Provide 12% T5 HO UVB — replace annually',
    'Create 40–45 °C basking surface (IR gun)',
    'Maintain 24–28 °C cool-side gradient',
    'Feed 70–80% varied greens (adult)',
    'Gut-load insects 24h before feeding',
    'Dust calcium every feed, D3 1–2×/wk',
    'Offer humid hide + weekly soaks',
    'Quarantine new arrivals 60 days',
    'Annual fecal PCR + vet check',
  ],
  dont: [
    'Use compact/coil UVB — insufficient output',
    'Guess temperatures — use IR thermometer',
    'Feed only crickets + mealworms',
    'Use calcium sand or crushed walnut',
    'Cohabit males — severe aggression',
    'Skip UVB — MBD is irreversible',
    'Handle during shed — damages new skin',
    'Buy wild-caught — illegal, parasitized',
    'Neglect night drop — circadian disruption',
  ],
} as const

export const legalDE = [
  'Meldevorschrift: Haltung anzeigen (Landesamt)',
  'Herkunftsnachweis: Kaufbeleg aufbewahren (CB, nicht WC)',
  'Sachkunde: In manchen BL nötig (z. B. NRW, Bayern)',
  'Tierarzt: Reptilienkundigen VOR Anschaffung suchen',
  'Urlaub: Tägliche Pflege sicherstellen (kein "Wochenende allein")',
] as const