import type { Language } from '@/i18n/language-provider'

export interface AnimalFood {
  name: string
  staple: boolean
  notes: string
}

export interface Supplement {
  name: string
  frequency: string
  notes: string
}

export interface FeedingRow {
  age: string
  frequency: string
  ratio: string
  preySize: string
}

const plantFoodsData: Record<Language, string[]> = {
  de: [
    'Löwenzahn (Blatt & Blüte)',
    'Klee (Weiß- & Rotklee)',
    'Wegerich (Breit- & Spitzwegerich)',
    'Endivie / Frisée',
    'Chicorée / Radicchio',
    'Rucola',
    'Senfkohlblätter',
    'Rübenblätter (Turnip Greens)',
    'Blattkohl (Collard Greens)',
    'Grünkohl (in Maßen)',
    'Butternusskürbis',
    'Eichelkürbis',
    'Paprika (rot, gelb)',
    'Karotte (gerieben, selten)',
    'Grüne Bohnen',
    'Zuckerschoten',
    'Hibiskusblüten',
    'Rosenblüten (ungespritzt)',
    'Kapuzinerkresse (Blatt & Blüte)',
    'Maulbeerblätter',
    'Weinblätter',
    'Opuntienblätter (stachellos)',
    'Kaktusfeige',
    'Kohlrabi',
    'Pastinake',
  ],
  en: [
    'Dandelion (leaf & flower)',
    'Clover (white & red)',
    'Plantain (broad & narrow leaf)',
    'Endive / Frisée',
    'Chicory / Radicchio',
    'Arugula / Rocket',
    'Mustard greens',
    'Turnip greens',
    'Collard greens',
    'Kale (moderate)',
    'Butternut squash',
    'Acorn squash',
    'Bell pepper (red, yellow)',
    'Carrot (grated, occasional)',
    'Green beans',
    'Snap peas',
    'Hibiscus flowers',
    'Rose petals (unsprayed)',
    'Nasturtium (leaf & flower)',
    'Mulberry leaves',
    'Grape vine leaves',
    'Opuntia pads (spineless)',
    'Prickly pear fruit',
    'Kohlrabi',
    'Pastinake',
  ],
}

const animalFoodsData: Record<Language, AnimalFood[]> = {
  de: [
    { name: 'Argentinische Waldschabe (Dubia)', staple: true, notes: 'Ideales Grundfutter, leicht anzufüttern' },
    { name: 'Diskusschabe (Blaberus discoidalis)', staple: true, notes: 'Sehr gute Alternative zur Dubia' },
    { name: 'Grillen / Heimchen', staple: true, notes: '24 h vor Fütterung gut anfüttern (Gut-Loading)' },
    { name: 'Heuschrecken', staple: true, notes: 'Proteinreich, gutes Ca:P-Verhältnis bei Anfütterung' },
    { name: 'Schwarze Soldatenfliegenlarven', staple: true, notes: 'Exzellentes Ca:P-Verhältnis, ohne Bestäubung' },
    { name: 'Seidenraupen', staple: true, notes: 'Weicher Körper, hoher Feuchtigkeitsgehalt' },
    { name: 'Tabakschwärmerraupen (Hornworms)', staple: false, notes: 'Nur als Leckerli — wasserreich, kaum Chitin' },
    { name: 'Zophobas (Schwarzkäferlarven)', staple: false, notes: 'Stark begrenzen — fettreich, hartes Chitin' },
    { name: 'Mehlwürmer', staple: false, notes: 'Für Jungtiere meiden — Verstopfungsrisiko' },
    { name: 'Wachsmaden', staple: false, notes: 'Seltenes Leckerli — sehr hoher Fettgehalt' },
    { name: 'Butterwürmer', staple: false, notes: 'Gelegentlich — viel Kalzium, aber fettreich' },
    { name: 'Kalziumwürmer', staple: false, notes: 'Seltenes Leckerli' },
  ],
  en: [
    { name: 'Dubia roaches', staple: true, notes: 'Ideal staple, easy to gut-load' },
    { name: 'Discoid roaches', staple: true, notes: 'Good alternative to Dubia' },
    { name: 'Crickets (banded/brown)', staple: true, notes: 'Gut-load 24h before feeding' },
    { name: 'Locusts / Grasshoppers', staple: true, notes: 'High protein, good Ca:P when gut-loaded' },
    { name: 'Black soldier fly larvae', staple: true, notes: 'Excellent Ca:P ratio, no dusting needed' },
    { name: 'Silkworms', staple: true, notes: 'Soft-bodied, high moisture' },
    { name: 'Hornworms', staple: false, notes: 'Treat only — high moisture, low chitin' },
    { name: 'Superworms (Zophobas)', staple: false, notes: 'Limit — high fat, tough chitin' },
    { name: 'Mealworms', staple: false, notes: 'Avoid for juveniles — impaction risk' },
    { name: 'Waxworms', staple: false, notes: 'Treat only — very high fat' },
    { name: 'Butterworms', staple: false, notes: 'Treat — good Ca but high fat' },
    { name: 'Calcium worms', staple: false, notes: 'Rare treat' },
  ],
}

const supplementsData: Record<Language, Supplement[]> = {
  de: [
    { name: 'Kalzium (ohne D3)', frequency: 'Jede Fütterung', notes: 'Alle Futterinsekten leicht bestäuben' },
    { name: 'Kalzium + D3', frequency: '1–2× pro Woche', notes: 'Bei intakter UVB-Röhre (< 12 Monate alt)' },
    { name: 'Multivitamin', frequency: '1× pro Woche', notes: 'Z. B. Repashy Supervite oder Arcadia EarthPro-A' },
    { name: 'Blütenpollen', frequency: '2–3× pro Woche', notes: 'Natürliche Ergänzung, auch fürs Gut-Loading' },
  ],
  en: [
    { name: 'Calcium (no D3)', frequency: 'Every feeding', notes: 'Dust all insects' },
    { name: 'Calcium + D3', frequency: '1–2× weekly', notes: 'If UVB < 12 months old' },
    { name: 'Multivitamin', frequency: '1× weekly', notes: 'Repashy Supervite or Arcadia EarthPro-A' },
    { name: 'Bee pollen', frequency: '2–3× weekly', notes: 'Natural multivitamin, gut-load insects' },
  ],
}

const feedingScheduleData: Record<Language, FeedingRow[]> = {
  de: [
    { age: '0–3 Monate', frequency: '2–3× täglich', ratio: '80 % Insekten / 20 % Pflanzen', preySize: 'Mikro – 3 mm' },
    { age: '3–6 Monate', frequency: '2× täglich', ratio: '60 % Insekten / 40 % Pflanzen', preySize: '3–6 mm' },
    { age: '6–12 Monate', frequency: '1× täglich', ratio: '40 % Insekten / 60 % Pflanzen', preySize: '6–10 mm' },
    { age: '12–18 Monate', frequency: '5–6× pro Woche', ratio: '30 % Insekten / 70 % Pflanzen', preySize: '10–15 mm' },
    { age: 'Adult (18+ Mo.)', frequency: '4–5× pro Woche', ratio: '20 % Insekten / 80 % Pflanzen', preySize: '15–20 mm' },
    { age: 'Senior (24+ Mo.)', frequency: '3× pro Woche', ratio: '10 % Insekten / 90 % Pflanzen', preySize: '15–20 mm' },
  ],
  en: [
    { age: '0–3 months', frequency: '2–3× daily', ratio: '80% insect / 20% plant', preySize: 'Pinhead – 3 mm' },
    { age: '3–6 months', frequency: '2× daily', ratio: '60% insect / 40% plant', preySize: '3–6 mm' },
    { age: '6–12 months', frequency: '1× daily', ratio: '40% insect / 60% plant', preySize: '6–10 mm' },
    { age: '12–18 months', frequency: '5–6× weekly', ratio: '30% insect / 70% plant', preySize: '10–15 mm' },
    { age: 'Adult (18+ mo)', frequency: '4–5× weekly', ratio: '20% insect / 80% plant', preySize: '15–20 mm' },
    { age: 'Senior (24+ mo)', frequency: '3× weekly', ratio: '10% insect / 90% plant', preySize: '15–20 mm' },
  ],
}

const toxicFoodsData: Record<Language, string[]> = {
  de: [
    'Avocado (hochgiftig)',
    'Rhabarber',
    'Zwiebeln / Knoblauch / Lauchgewächse',
    'Zitrusfrüchte',
    'Spinat (viel Oxalat — nur selten)',
    'Rote-Bete-Blätter (viel Oxalat)',
    'Eisbergsalat (kaum Nährwert)',
    'Glühwürmchen / Leuchtkäfer (tödlich)',
    'Wildinsekten (Pestizide / Parasiten)',
    'Kaffee / Koffein',
    'Alkohol',
  ],
  en: [
    'Avocado',
    'Rhubarb',
    'Onion / garlic / alliums',
    'Citrus fruits',
    'Spinach (high oxalates — occasional only)',
    'Beet greens (high oxalates)',
    'Lettuce (iceberg — no nutrition)',
    'Fireflies / lightning bugs (toxic)',
    'Wild-caught insects (pesticides/parasites)',
    'Coffee / caffeine',
    'Alcohol',
  ],
}

export function getDietData(lang: Language) {
  return {
    plantFoods: plantFoodsData[lang],
    animalFoods: animalFoodsData[lang],
    supplements: supplementsData[lang],
    feedingSchedule: feedingScheduleData[lang],
    toxicFoods: toxicFoodsData[lang],
  }
}

export const plantFoods = plantFoodsData.de
export const animalFoods = animalFoodsData.de
export const supplements = supplementsData.de
export const feedingSchedule = feedingScheduleData.de
export const toxicFoods = toxicFoodsData.de
