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
    { label: 'Planungsbeispiel (1 Tier)', value: '150 × 80 × 80 cm (L×B×H)', note: 'Mehr nutzbare Fläche einplanen, wo möglich' },
    { label: 'Empfohlen (1 Tier)', value: '180 × 80 × 100 cm', note: 'Ermöglicht stabilen Temperaturgradienten' },
    { label: 'Sozialverhalten', value: 'Einzelhaltung', note: 'Verhindert Konkurrenz um Wärme, Futter und Rückzugsorte' },
    { label: 'Substrathöhe', value: '10–15 cm', note: 'Zum Graben und Höhlenbau' },
    { label: 'Belüftung', value: 'Querlüftung (Front + Deckel)', note: 'Beugt Atemwegsinfekten vor' },
    { label: 'Grundfläche', value: '1,2 m² bei 150 × 80 cm', note: 'Längs- und Quermaße beachten' },
  ],
  en: [
    { label: 'Example (1 adult)', value: '150 × 80 × 80 cm (L×W×H)', note: 'Allow more usable space where possible' },
    { label: 'Recommended (1 adult)', value: '180 × 80 × 100 cm', note: 'Allows proper gradient' },
    { label: 'Social needs', value: 'House individually', note: 'Avoid competition for heat, food and hides' },
    { label: 'Substrate depth', value: '10–15 cm', note: 'For digging/burrowing' },
    { label: 'Ventilation', value: 'Cross-flow (mesh front + top)', note: 'Prevents respiratory issues' },
    { label: 'Floor area', value: '1.2 m² at 150 × 80 cm', note: 'Consider both dimensions' },
  ],
}

const lightingSpecsData: Record<Language, LightingSpec[]> = {
  de: [
    {
      component: 'UVB (T5 HO)',
      spec: 'Arcadia ProT5 12 % Desert oder ZooMed 10.0',
      distance: 'Abstand zum Rücken nach Herstellerangabe',
      replacement: 'Nach Messung und Herstellerangaben',
      control: '',
      schedule: '',
      purpose: '',
      note: '',
    },
    {
      component: 'Wärmespot',
      spec: 'Halogen-Fluter 50–75 W (PAR38)',
      distance: 'Heißes Ende 38–42 °C (RSPCA), Oberfläche separat prüfen',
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
      schedule: 'Beispiel nach RSPCA · 12 h Licht',
      purpose: 'Hohe Grundhelligkeit für natürliches Verhalten',
      note: '',
    },
    {
      component: 'Nachtheizung',
      spec: 'Keramik-Heizstrahler (bei Bedarf, Nachtminimum laut RSPCA 20–22 °C)',
      distance: '',
      replacement: '',
      control: '',
      schedule: '',
      purpose: '',
      note: 'Ohne sichtbares Licht, denn Licht in der Nacht stört den Biorhythmus',
    },
  ],
  en: [
    {
      component: 'UVB (T5 HO)',
      spec: 'Arcadia 12% Desert or ZooMed 10.0 T5 HO',
      distance: 'Follow lamp guidance at back height',
      replacement: 'Follow measurements and lamp instructions',
      control: '',
      schedule: '',
      purpose: '',
      note: '',
    },
    {
      component: 'Basking lamp',
      spec: 'Halogen flood 50–75 W (PAR38)',
      distance: 'Hot end 38–42 °C (RSPCA), check surface separately',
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
      schedule: 'RSPCA example · 12 h of light',
      purpose: 'High ambient brightness for natural behaviour',
      note: '',
    },
    {
      component: 'Night heat',
      spec: 'Ceramic heat emitter (if needed, RSPCA night minimum 20–22 °C)',
      distance: '',
      replacement: '',
      control: '',
      schedule: '',
      purpose: '',
      note: 'Emits no light, as light at night disrupts the circadian rhythm',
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
    { name: 'Excavator clay (ZooMed)', recommended: true, notes: 'Hardens into stable tunnels, ideal for digging' },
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
    { item: 'Wasserschale', spec: 'Flache, schwere Keramikschale mit Ausstiegshilfe', purpose: 'Trinken und kurzes Baden' },
    { item: 'Futterschale', spec: 'Flacher Rand für Grünfutter', purpose: 'Vermeidet Substrataufnahme' },
    { item: 'Rückwand', spec: 'Korkrinde oder Felsstruktur', purpose: 'Naturnaher Hintergrund & Klettern' },
  ],
  en: [
    { item: 'Basking platform', spec: 'Flat stone (slate/flagstone) under heat', purpose: 'Belly heat absorption' },
    { item: 'UVB perch', spec: 'Branch/cork tube at UVB distance', purpose: 'Controlled UV exposure' },
    { item: 'Warm hide', spec: 'Cork tube on warm side', purpose: 'Security + thermoregulation' },
    { item: 'Cool hide', spec: 'Cork tube on cool side', purpose: 'Thermal choice' },
    { item: 'Humid hide', spec: 'Plastic box + sphagnum, entrance hole', purpose: 'Shed support, hydration' },
    { item: 'Climbing branches', spec: 'Grapevine, manzanita, cork', purpose: 'Exercise, enrichment' },
    { item: 'Water bowl', spec: 'Shallow, heavy ceramic with exit ramp', purpose: 'Drinking, soaking' },
    { item: 'Feeding dish', spec: 'Low-profile for greens', purpose: 'Prevents substrate ingestion' },
    { item: 'Backboard', spec: 'Cork bark or rock texture', purpose: 'Naturalistic backdrop + climbing' },
  ],
}

const dosAndDontsData: Record<Language, { do: string[]; dont: string[] }> = {
  de: {
    do: [
      'UVB-Leistung auf Höhe des Tieres kontrollieren',
      'Temperatur am heißen Ende und Oberfläche separat prüfen',
      'Kühle Zone bei 22–26 °C sicherstellen',
      'Adulte Tiere mit überwiegend abwechslungsreichem Grünfutter füttern',
      'Futterinsekten 24 h vorher hochwertig anfüttern',
      'Kalzium und Vitamin D₃ auf Futter und UVB abstimmen',
      'Feuchtbox anbieten und regelmäßig kontrollieren',
      'Quarantäne und Untersuchung von Neuzugängen vorab planen',
      'Jährliche Kotprobe / Tierarzt-Check durchführen',
      'UVB-Abstand regelmäßig prüfen und einhalten',
      'Sonnenterrasse mit Abstiegsrampe anbieten',
    ],
    dont: [
      'Kompakt-/Spiral-UVB-Lampen nutzen (zu geringe Leistung)',
      'Temperaturen schätzen statt mit IR-Thermometer messen',
      'Ausschließlich Grillen oder Mehlwürmer füttern',
      'Kalziumsand oder gemahlene Nussschalen verwenden',
      'Zwei Männchen zusammen halten (schwere Revierkämpfe)',
      'Auf UVB verzichten (Risiko für Knochenstoffwechselstörungen)',
      'Während der Häutung Haut abziehen oder unnötig stören',
      'Wildfänge kaufen (illegal, stark parasitiert)',
      'Nachtabsenkung vernachlässigen (stört Biorhythmus)',
      'Morgenlicht sofort auf volle Leistung schalten',
      'Während der Ruhephase füttern',
    ],
  },
  en: {
    do: [
      'Check UVB output at animal height',
      'Check hot end and surface temperatures separately',
      'Maintain 22–26 °C cool-side gradient',
      'Offer varied greens as the adult staple',
      'Gut-load insects 24h before feeding',
      'Match calcium and vitamin D₃ to diet and UVB',
      'Check the humid hide regularly',
      'Plan quarantine and a health check before arrival',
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
      'Skip UVB — risk of metabolic bone disease',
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
    '§ 2 TierSchG beachten und die nötigen Kenntnisse vor der Anschaffung erwerben.',
    'Herkunft dokumentieren und Übergabebeleg aufbewahren. Bei Unklarheiten die zuständige Behörde fragen.',
    'Eine reptilienkundige Praxis und eine erreichbare Notfallklinik heraussuchen.',
    'Urlaubsvertretung einweisen und den Ausfall von Licht oder Heizung durchspielen.',
    'Für den Transport eine ausbruchsichere, belüftete Box vorbereiten.',
  ],
  en: [
    'Review section 2 of the German Animal Welfare Act and acquire the necessary knowledge before purchase.',
    'Document origin and keep transfer records. Check uncertainties with the relevant authority.',
    'Identify a reptile vet and a reachable emergency clinic.',
    'Brief a holiday carer and plan for lighting or heating failures.',
    'Prepare an escape-proof, ventilated carrier for transport.',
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
