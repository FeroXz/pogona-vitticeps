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
  offer: string
  focus: string
  monitor: string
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
    'Speiserübenblätter (z. B. Mairübe)',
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
    'Parsnip',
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
  ],
}

const supplementsData: Record<Language, Supplement[]> = {
  de: [
    { name: 'Kalzium', frequency: 'Nach Futterplan', notes: 'Futterinsekten bei Bedarf dünn bestäuben. Kalziumgehalt der Futterart und Wachstum berücksichtigen.' },
    { name: 'Vitamin D₃', frequency: 'Individuell', notes: 'UVB-Versorgung und Vitaminanteil aller Präparate gemeinsam mit einer reptilienkundigen Praxis prüfen.' },
    { name: 'Multivitamine', frequency: 'Produktabhängig', notes: 'Wirkstoffmengen vergleichen und doppelte Gaben fettlöslicher Vitamine vermeiden.' },
  ],
  en: [
    { name: 'Calcium', frequency: 'Diet dependent', notes: 'Lightly dust feeders as needed. Consider the calcium content of prey and growth stage.' },
    { name: 'Vitamin D₃', frequency: 'Individual', notes: 'Review UVB exposure and the combined vitamin content of all supplements with a reptile vet.' },
    { name: 'Multivitamins', frequency: 'Product dependent', notes: 'Compare concentrations to avoid duplicating fat-soluble vitamins.' },
  ],
}

const feedingScheduleData: Record<Language, FeedingRow[]> = {
  de: [
    { age: 'Jungtier', offer: 'Täglich frisches Blattgrün und kleine Futterinsekten', focus: 'Leicht zu bewältigende Beute', monitor: 'Wachstum und sichere Futteraufnahme' },
    { age: 'Heranwachsend', offer: 'Mehrere Blattarten im Wechsel', focus: 'Pflanzenanteil allmählich erhöhen', monitor: 'Welche Blätter werden gefressen?' },
    { age: 'Ausgewachsen', offer: 'Grünfutter als Basis, Insekten portionieren', focus: 'Menge an die Aktivität anpassen', monitor: 'Gewichtsverlauf und Körperform' },
    { age: 'Älteres Tier', offer: 'Bei Bedarf kleiner geschnittenes Futter', focus: 'Erreichbare Schalen', monitor: 'Kauen, Beweglichkeit und Gewicht' },
  ],
  en: [
    { age: 'Juvenile', offer: 'Fresh greens and small feeders daily', focus: 'Manageable prey', monitor: 'Growth and ease of eating' },
    { age: 'Growing', offer: 'Rotate several leafy greens', focus: 'Gradually increase plant matter', monitor: 'Which leaves are eaten?' },
    { age: 'Adult', offer: 'Greens as a base, portioned insects', focus: 'Adjust portions to activity', monitor: 'Weight trend and body shape' },
    { age: 'Older adult', offer: 'Smaller pieces if needed', focus: 'Accessible dishes', monitor: 'Chewing, mobility and weight' },
  ],
}

export const plantSources = {
  avoid: ["APES · CareBase", "https://carebase.apes.org.uk/books/reptile-food-nutrition/page/foods-to-never-feed"],
  onions: ["PetMD", "https://www.petmd.com/reptile/bearded-dragon-care-sheet"],
  greens: ["VCA Animal Hospitals", "https://vcahospitals.com/know-your-pet/bearded-dragons-feeding"],
} as const

type PlantWarning = {
  source: keyof typeof plantSources
  de: [name: string, reason: string]
  en: [name: string, reason: string]
}

export const plantWarnings: PlantWarning[] = [
  {
    source: 'onions',
    de: ['Zwiebeln und Frühlingszwiebeln', 'Auch die grünen Röhren gehören zur Zwiebel. Lass sie beim Schneiden von Salat weg und stelle die Portion für die Bartagame vor dem Mischen beiseite.'],
    en: ['Onions and spring onions', 'The green tops of scallions are part of the onion too. Set aside the dragon’s portion before mixing onions into a salad.'],
  },
  {
    source: 'avoid',
    de: ['Schnittlauch, Knoblauch und Lauch', 'Diese Lauchgewächse gehören nicht in die Futterschale. Prüfe besonders Kräutermischungen und fertig geschnittenes Suppengrün auf kleine Stücke.'],
    en: ['Chives, garlic and leeks', 'Keep these alliums out of the food bowl. Check mixed herbs and pre-cut soup vegetables for small pieces.'],
  },
  {
    source: 'avoid',
    de: ['Avocado', 'Auch das weiche Fruchtfleisch ist ungeeignet. Das Entfernen von Schale und Kern macht Avocado für Bartagamen nicht sicher.'],
    en: ['Avocado', 'Avoid the soft flesh as well. Removing the skin and stone does not make avocado safe for a dragon.'],
  },
  {
    source: 'avoid',
    de: ['Rhabarber', 'Die Blätter enthalten besonders viel Oxalsäure. Verwende weder Blätter noch Stiele als Futter, auch wenn sie beim Ernten im Garten übrig bleiben.'],
    en: ['Rhubarb', 'The leaves are particularly high in oxalic acid. Keep both leaves and stalks out of the bowl, including trimmings from the garden.'],
  },
  {
    source: 'avoid',
    de: ['Tomatengrün und rohe Kartoffeln', 'Blätter und Stängel von Tomaten und Kartoffeln können giftige Pflanzenstoffe enthalten. Sortiere auch grüne Kelchblätter, Kartoffelkeime und rohe Kartoffelschalen aus.'],
    en: ['Tomato foliage and raw potatoes', 'Tomato and potato leaves and stems can contain toxic compounds. Discard the green caps of tomatoes, potato sprouts and raw potato peelings too.'],
  },
  {
    source: 'avoid',
    de: ['Hahnenfuß und andere giftige Wildpflanzen', 'Beim Sammeln von Löwenzahn kann gelb blühender Hahnenfuß (Butterblume) mit in den Korb geraten. Auch Fingerhut und Efeu aussortieren. Verfüttere nur Pflanzen, die du sicher bestimmen kannst.'],
    en: ['Buttercups and other poisonous wild plants', 'Yellow buttercups can end up among freshly picked dandelions. Exclude foxglove and ivy too. Only offer plants you can confidently identify as safe.'],
  },
]

export const limitedGreens: PlantWarning = {
  source: 'greens',
  de: ['Spinat, Mangold und Rote-Bete-Blätter', 'Nur selten und in kleinen Mengen anbieten. Die enthaltenen Oxalate können Kalzium binden. Achte auch auf Babyspinat in Salatmischungen. Für die regelmäßige Fütterung eignen sich beispielsweise Endivie und Löwenzahn im Wechsel.'],
  en: ['Spinach, Swiss chard and beet greens', 'Offer sparingly and in small amounts. Their oxalates can bind calcium. Check salad mixes for baby spinach too. Rotate greens such as endive and dandelion for regular feeding.'],
}

const toxicFoodsData: Record<Language, string[]> = {
  de: [
    'Zitrusfrüchte (sehr sauer)',
    'Eisbergsalat (nährstoffarm, kein Grundfutter)',
    'Glühwürmchen / Leuchtkäfer (tödlich)',
    'Wildinsekten (Pestizide / Parasiten)',
    'Kaffee / Koffein',
    'Alkohol',
  ],
  en: [
    'Citrus fruits (very acidic)',
    'Iceberg lettuce (low in nutrients, unsuitable as a staple)',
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
