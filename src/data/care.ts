import type { Language } from '@/i18n/language-provider'

export interface EnclosureSpec {
  label: string
  value: string
  note: string
}

export interface LightingSpec {
  component: string
  spec: string
  distance: string
  replacement: string
  control: string
  schedule: string
  purpose: string
  note: string
}

export interface SubstrateOption {
  name: string
  recommended: boolean
  notes: string
}

export interface FurnitureItem {
  item: string
  spec: string
  purpose: string
}

const enclosureSpecsData: Record<Language, EnclosureSpec[]> = {
  de: [
    { label: 'Minimum (1 Tier)', value: '150 × 80 × 80 cm (L×B×H)', note: 'Absolutes Mindestmaß' },
    { label: 'Empfohlen (1 Tier)', value: '180 × 80 × 100 cm', note: 'Ermöglicht stabilen Temperaturgradienten' },
    { label: 'Gruppe (1.2)', value: '≥ 200 × 100 × 100 cm', note: 'Mehrere getrennte Sonnenplätze nötig' },
    { label: 'Substrathöhe', value: '10–15 cm', note: 'Zum Graben und Höhlenbau' },
    { label: 'Belüftung', value: 'Querlüftung (Front + Deckel)', note: 'Beugt Atemwegsinfekten vor' },
    { label: 'Grundfläche', value: 'Minimum 1,2 m² für 1 Tier', note: 'Längs- und Quermaße beachten' },
  ],
  en: [
    { label: 'Minimum (1 adult)', value: '150 × 80 × 80 cm (L×W×H)', note: 'Absolute minimum' },
    { label: 'Recommended (1 adult)', value: '180 × 80 × 100 cm', note: 'Allows proper gradient' },
    { label: 'Pair / Trio (1.2)', value: '≥ 200 × 100 × 100 cm', note: 'Multiple basking zones' },
    { label: 'Substrate depth', value: '10–15 cm', note: 'For digging/burrowing' },
    { label: 'Ventilation', value: 'Cross-flow (mesh front + top)', note: 'Prevents respiratory issues' },
    { label: 'Floor area', value: 'Minimum 1.2 m² for 1 adult', note: 'Consider both dimensions' },
  ],
}

const lightingSpecsData: Record<Language, LightingSpec[]> = {
  de: [
    {
      component: 'UVB (T5 HO)',
      spec: 'Arcadia ProT5 12 % Desert oder ZooMed 10.0',
      distance: '30–40 cm zum Sonnenplatz',
      replacement: 'Alle 12 Monate (UVB lässt unsichtbar nach)',
      control: '',
      schedule: '',
      purpose: '',
      note: '',
    },
    {
      component: 'Wärmespot',
      spec: 'Halogen-Fluter 50–75 W (PAR38)',
      distance: 'Oberfläche 40–45 °C (IR-Thermometer)',
      replacement: '',
      control: 'Dimm-Thermostat',
      schedule: '',
      purpose: '',
      note: '',
    },
    {
      component: 'Tageslicht-LED',
      spec: '6500 K, ≥ 2500 lm',
      distance: '',
      replacement: '',
      control: '',
      schedule: 'Sommer 14 h / Winter 10 h',
      purpose: 'Hohe Grundhelligkeit für natürliches Verhalten',
      note: '',
    },
    {
      component: 'Nachtheizung',
      spec: 'Keramik-Heizstrahler (nur wenn < 18 °C)',
      distance: '',
      replacement: '',
      control: '',
      schedule: '',
      purpose: '',
      note: 'Kein sichtbares Licht — stört den Biorhythmus',
    },
  ],
  en: [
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
      spec: 'Halogen flood 50–75 W (PAR38)',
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
  ],
}

const substrateOptionsData: Record<Language, SubstrateOption[]> = {
  de: [
    { name: 'Sand-Lehm-Gemisch (70/30)', recommended: true, notes: 'Naturnah, grabfähig, sehr geringes Verstopfungsrisiko' },
    { name: 'Excavator Clay (ZooMed)', recommended: true, notes: 'Härtet zu stabilen Tunneln aus, ideal zum Graben' },
    { name: 'Stone Desert (Exo Terra)', recommended: true, notes: 'Ton-Sand-Mischung, gut modellierbar und naturnah' },
    { name: 'Bioaktiv (ABG-Mix + Bodenpolizei)', recommended: true, notes: 'Selbstreinigend, benötigt eine Einlaufphase' },
    { name: 'Kalziumsand / Vita-Sand', recommended: false, notes: 'Hohes Risiko für Verstopfung, verklumpt bei Feuchtigkeit' },
    { name: 'Reptilienteppich / Fliesen', recommended: false, notes: 'Kein Graben möglich, Bakterienfalle, unnatürlich' },
    { name: 'Küchenpapier / Zeitung', recommended: false, notes: 'Nur für Quarantäne — keine Verhaltensanreicherung' },
  ],
  en: [
    { name: 'Sand–loam mix (70/30)', recommended: true, notes: 'Natural, holds burrows, low impaction risk when deep' },
    { name: 'Excavator clay (ZooMed)', recommended: true, notes: 'Hardens into diggable tunnels, zero impaction' },
    { name: 'Stone Desert (Exo Terra)', recommended: true, notes: 'Clay-sand blend, naturalistic, molds well' },
    { name: 'Bioactive (ABG mix + cleanup crew)', recommended: true, notes: 'Self-cleaning, requires establishment period' },
    { name: 'Calcium sand / Vita-Sand', recommended: false, notes: 'High impaction risk, clumps when wet' },
    { name: 'Reptile carpet / tile', recommended: false, notes: 'No digging, bacterial harbor, unnatural' },
    { name: 'Paper towel / newspaper', recommended: false, notes: 'Quarantine only — no enrichment' },
  ],
}

const furnitureData: Record<Language, FurnitureItem[]> = {
  de: [
    { item: 'Sonnenplatz-Platte', spec: 'Flacher Schiefer/Sandstein unterm Spot', purpose: 'Wärmespeicherung für den Bauch' },
    { item: 'UVB-Ast / Plattform', spec: 'Korkröhre im passenden UVB-Abstand', purpose: 'Kontrollierte UV-Exposition' },
    { item: 'Warmes Versteck', spec: 'Korkhöhle auf der warmen Seite', purpose: 'Sicherheit & Thermoregulation' },
    { item: 'Kühles Versteck', spec: 'Korkhöhle auf der kühlen Seite', purpose: 'Thermische Wahlfreiheit' },
    { item: 'Feuchtbox (Wetbox)', spec: 'Box mit leicht feuchtem Sphagnum-Moos', purpose: 'Häutungshilfe & Hydration' },
    { item: 'Kletteräste', spec: 'Rebholz, Manzanita, Korkäste', purpose: 'Bewegung & Enrichment' },
    { item: 'Wasserschale', spec: 'Flache, schwere Keramikschale', purpose: 'Trinken und kurzes Baden' },
    { item: 'Futterschale', spec: 'Flacher Rand für Grünfutter', purpose: 'Vermeidet Substrataufnahme' },
    { item: 'Rückwand', spec: 'Korkrinde oder Felsstruktur', purpose: 'Naturnaher Hintergrund & Klettern' },
    { item: 'Wasserstelle', spec: 'Flache Schale mit Ausstiegshilfe', purpose: 'Hydration & Baden' },
  ],
  en: [
    { item: 'Basking platform', spec: 'Flat stone (slate/flagstone) under heat', purpose: 'Belly heat absorption' },
    { item: 'UVB perch', spec: 'Branch/cork tube at UVB distance', purpose: 'Controlled UV exposure' },
    { item: 'Warm hide', spec: 'Cork tube on warm side', purpose: 'Security + thermoregulation' },
    { item: 'Cool hide', spec: 'Cork tube on cool side', purpose: 'Thermal choice' },
    { item: 'Humid hide', spec: 'Plastic box + sphagnum, entrance hole', purpose: 'Shed support, hydration' },
    { item: 'Climbing branches', spec: 'Grapevine, manzanita, cork', purpose: 'Exercise, enrichment' },
    { item: 'Water bowl', spec: 'Shallow, heavy ceramic', purpose: 'Drinking, soaking' },
    { item: 'Feeding dish', spec: 'Low-profile for greens', purpose: 'Prevents substrate ingestion' },
    { item: 'Backboard', spec: 'Cork bark or rock texture', purpose: 'Naturalistic backdrop + climbing' },
    { item: 'Water station', spec: 'Shallow bowl with exit ramp', purpose: 'Hydration + soaking' },
  ],
}

const dosAndDontsData: Record<Language, { do: string[]; dont: string[] }> = {
  de: {
    do: [
      '12-%-T5-HO-UVB-Röhre einsetzen und jährlich wechseln',
      'Sonnenplatz auf 40–45 °C Oberflächentemperatur einregeln',
      'Kühle Zone bei 24–28 °C sicherstellen',
      'Adulte Tiere mit 70–80 % abwechslungsreichem Grünfutter füttern',
      'Futterinsekten 24 h vorher hochwertig anfüttern',
      'Kalzium zu jeder Fütterung, D3 1–2× pro Woche geben',
      'Feuchtbox anbieten und regelmäßig kontrollieren',
      'Neuzugänge mindestens 60 Tage unter Quarantäne stellen',
      'Jährliche Kotprobe / Tierarzt-Check durchführen',
      'UVB-Abstand regelmäßig prüfen und einhalten',
      'Sonnenterrasse mit auslauframpe anbieten',
    ],
    dont: [
      'Kompakt-/Spiral-UVB-Lampen nutzen (zu geringe Leistung)',
      'Temperaturen schätzen statt mit IR-Thermometer messen',
      'Ausschließlich Grillen oder Mehlwürmer füttern',
      'Kalziumsand oder gemahlene Nussschalen verwenden',
      'Zwei Männchen zusammen halten (schwere Revierkämpfe)',
      'Auf UVB verzichten (MBD ist irreversibel)',
      'Während der Häutung Haut abziehen oder unnötig stören',
      'Wildfänge kaufen (illegal, stark parasitiert)',
      'Nachtabsenkung vernachlässigen (stört Biorhythmus)',
      'Kein Morgenlicht sofort auf volle Leistung schalten',
      'Nicht während der Ruhephase füttern',
    ],
  },
  en: {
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
      'Check and maintain UVB distance regularly',
      'Offer basking terrace with exit ramp',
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
      'Full-power lights immediately at dawn',
      'Feed during rest phase',
    ],
  },
}

const legalDEData: Record<Language, string[]> = {
  de: [
    'Meldevorschrift: Haltung beim zuständigen Landesamt anzeigen (je nach Bundesland)',
    'Herkunftsnachweis: Kaufbeleg mit Züchterangaben dauerhaft aufbewahren (CB)',
    'Sachkunde: In manchen Bundesländern erforderlich (z. B. NRW, Bayern prüfen)',
    'Tierarzt: Reptilienkundigen Fachtierarzt VOR der Anschaffung suchen',
    'Urlaubsvertretung: Tägliche Versorgung sicherstellen (kein „Wochenende allein“)',
    'Artenschutz: Nicht unter Artenschutz (Anhang D EU), aber lokale Regeln beachten',
    'Verkauf/Kauf: Nur von registrierten Züchtern (CB), keine Wildfänge',
    'Transport: Sicherer Behälter mit Belüftung & Temperaturpuffer',
  ],
  en: [
    'Registration: Report keeping to the local authority (check state rules in Germany)',
    'Proof of origin: Keep captive-bred (CB) breeder receipt permanently',
    'Competence certificate: Required in certain German federal states',
    'Veterinarian: Locate a reptile specialist BEFORE acquiring the animal',
    'Holiday care: Arrange daily supervision (never leave unattended over a weekend)',
    'Species protection: Not under EU Appendix D, but follow local rules',
    'Sales/Buying: Only from registered breeders (CB), no wild-caught',
    'Transport: Secure container with ventilation & temperature buffering',
  ],
}

export function getCareData(lang: Language) {
  return {
    enclosureSpecs: enclosureSpecsData[lang],
    lightingSpecs: lightingSpecsData[lang],
    substrateOptions: substrateOptionsData[lang],
    furniture: furnitureData[lang],
    dosAndDonts: dosAndDontsData[lang],
    legalDE: legalDEData[lang],
  }
}

export const enclosureSpecs = enclosureSpecsData.de
export const lightingSpecs = lightingSpecsData.de
export const substrateOptions = substrateOptionsData.de
export const furniture = furnitureData.de
export const dosAndDonts = dosAndDontsData.de
export const legalDE = legalDEData.de
