import type { Language } from '@/i18n/language-provider'

export interface RankItem {
  rank: string
  value: string
}

export interface FactItem {
  label: string
  value: string
}

export interface TempZone {
  zone: string
  temp: string
  note: string
}

const taxonomyData: Record<Language, RankItem[]> = {
  de: [
    { rank: 'Reich', value: 'Animalia (Tiere)' },
    { rank: 'Stamm', value: 'Chordata (Chordatiere)' },
    { rank: 'Klasse', value: 'Reptilia (Reptilien)' },
    { rank: 'Ordnung', value: 'Squamata (Schuppenkriechtiere)' },
    { rank: 'Familie', value: 'Agamidae (Agamen)' },
    { rank: 'Gattung', value: 'Pogona (Bartagamen)' },
    { rank: 'Art', value: 'Pogona vitticeps' },
  ],
  en: [
    { rank: 'Kingdom', value: 'Animalia' },
    { rank: 'Phylum', value: 'Chordata' },
    { rank: 'Class', value: 'Reptilia' },
    { rank: 'Order', value: 'Squamata' },
    { rank: 'Family', value: 'Agamidae' },
    { rank: 'Genus', value: 'Pogona' },
    { rank: 'Species', value: 'Pogona vitticeps' },
  ],
}

const quickFactsData: Record<Language, FactItem[]> = {
  de: [
    { label: 'Verbreitung', value: 'Zentralaustralien' },
    { label: 'Lebensraum', value: 'Trockenwälder, Buschland, Wüstenränder' },
    { label: 'Endgröße', value: '40–60 cm (Kopf-Rumpf-Länge 20–25 cm)' },
    { label: 'Gewicht', value: '350–600 g' },
    { label: 'Lebenserwartung', value: '10–15 Jahre (Haltung)' },
    { label: 'Aktivität', value: 'Tagaktiv' },
    { label: 'Schutzstatus', value: 'IUCN LC · Nicht CITES' },
  ],
  en: [
    { label: 'Distribution', value: 'Central Australia' },
    { label: 'Habitat', value: 'Arid woodlands, scrubland, desert margins' },
    { label: 'Adult size', value: '40–60 cm (snout to vent 20–25 cm)' },
    { label: 'Weight', value: '350–600 g' },
    { label: 'Lifespan', value: '10–15 years (captivity)' },
    { label: 'Activity', value: 'Diurnal' },
    { label: 'Conservation', value: 'IUCN LC · CITES not listed' },
  ],
}

const temperatureZonesData: Record<Language, TempZone[]> = {
  de: [
    { zone: 'Sonnenplatz', temp: '40–45 °C', note: 'Mit IR-Thermometer messen' },
    { zone: 'Warme Zone', temp: '35–38 °C', note: 'Lufttemperatur unter Spot' },
    { zone: 'Kühle Zone', temp: '24–28 °C', note: 'Gegenüberliegende Seite' },
    { zone: 'Nachtabsenkung', temp: '18–22 °C', note: 'Tiefstwert vor dem Einschalten prüfen' },
  ],
  en: [
    { zone: 'Basking surface', temp: '40–45 °C', note: 'Measured with IR thermometer' },
    { zone: 'Warm air', temp: '35–38 °C', note: 'Under basking lamp' },
    { zone: 'Cool air', temp: '24–28 °C', note: 'Opposite end' },
    { zone: 'Night drop', temp: '18–22 °C', note: 'Check the minimum before lights come on' },
  ],
}

export function getTaxonomyData(lang: Language) {
  return {
    taxonomy: taxonomyData[lang],
    quickFacts: quickFactsData[lang],
    temperatureZones: temperatureZonesData[lang],
  }
}

export const taxonomy = taxonomyData.de
export const quickFacts = quickFactsData.de
export const temperatureZones = temperatureZonesData.de
