import type { Language } from '@/i18n/language-provider'

const conservationStatusData: Record<
  Language,
  {
    iucn: { category: string; label: string; year: number; trend: string; criteria: string }
    cites: string
    eu: string
    german: string
  }
> = {
  de: {
    iucn: {
      category: 'LC',
      label: 'Nicht gefährdet',
      year: 2017,
      trend: 'Stabil',
      criteria: 'Sehr großes Verbreitungsgebiet, geschätzt hohe Populationsgröße, keine gravierenden Gesamtbedrohungen',
    },
    cites: 'Nicht gelistet',
    eu: 'Anhang D (Überwachung)',
    german: 'BArtSchV: Besonders geschützt (lokale Meldepflicht prüfen)',
  },
  en: {
    iucn: {
      category: 'LC',
      label: 'Least Concern',
      year: 2017,
      trend: 'Stable',
      criteria: 'Wide distribution, presumed large population, no major threats',
    },
    cites: 'Not listed',
    eu: 'Annex D (monitoring)',
    german: 'BArtSchV: Specially protected (check local registration)',
  },
}

const threatsData: Record<Language, Array<{ threat: string; severity: string; detail: string }>> = {
  de: [
    { threat: 'Klimawandel', severity: 'Mittel', detail: 'Häufigere Hitzewellen und schrumpfende Randgebiete' },
    { threat: 'Illegale Entnahme', severity: 'Gering', detail: 'Nachfrage wird überwiegend durch Nachzuchten gedeckt' },
    { threat: 'Straßenverkehr', severity: 'Gering', detail: 'Tiere sonnen sich auf warmem Asphalt' },
    { threat: 'Eingeschleppte Räuber', severity: 'Gering', detail: 'Verwilderte Katzen und Füchse im Umfeld von Siedlungen' },
    { threat: 'Lebensraumverlust', severity: 'Gering', detail: 'Landwirtschaftliche Ausdehnung an den Arealrändern' },
  ],
  en: [
    { threat: 'Climate change', severity: 'Medium', detail: 'Increased heatwave frequency, range contraction' },
    { threat: 'Illegal collection', severity: 'Low', detail: 'Pet trade demand met by captive breeding' },
    { threat: 'Road mortality', severity: 'Low', detail: 'Basking on warm asphalt' },
    { threat: 'Feral predators', severity: 'Low', detail: 'Cats, foxes in peri-urban areas' },
    { threat: 'Habitat fragmentation', severity: 'Low', detail: 'Agricultural expansion at range margins' },
  ],
}

const researchProjectsData: Record<
  Language,
  Array<{ title: string; institution: string; focus: string }>
> = {
  de: [
    {
      title: 'Thermobiologie unter Klimaszenarien',
      institution: 'University of Melbourne / Canberra',
      focus: 'Thermoregulatorisches Verhalten bei 40–45 °C Extremen',
    },
    {
      title: 'Populationsgenomik',
      institution: 'Australian National University',
      focus: 'Genfluss zwischen isolierten Teilpopulationen',
    },
    {
      title: 'Citizen-Science-Verbreitungskarten',
      institution: 'iNaturalist / FrogID',
      focus: 'Meldungen aus der Bevölkerung und Arealgrenzen',
    },
    {
      title: 'Schutzmaßnahmen im Straßenverkehr',
      institution: 'Staatliche Verkehrsbehörden',
      focus: 'Unterführungen und Beschilderung an Sonnenplätzen',
    },
  ],
  en: [
    {
      title: 'Thermal biology under climate scenarios',
      institution: 'University of Melbourne / Canberra',
      focus: 'Behavioral thermoregulation at 40–45 °C extremes',
    },
    {
      title: 'Population genomics',
      institution: 'Australian National University',
      focus: 'Gene flow between isolated populations',
    },
    {
      title: 'Citizen science distribution mapping',
      institution: 'iNaturalist / FrogID',
      focus: 'Community sightings, range edges',
    },
    {
      title: 'Road ecology mitigation',
      institution: 'State transport departments',
      focus: 'Underpasses, signage at basking hotspots',
    },
  ],
}

const howToHelpData: Record<Language, string[]> = {
  de: [
    'Ausschließlich Nachzuchten (CB) von geprüften Züchtern erwerben',
    'Wildsichtungen in Australien über iNaturalist melden',
    'Herpetologische Fachgesellschaften unterstützen (DGHT, ASH, SSAR)',
    'Straßenquerungshilfen in Naturschutz- und Bauprojekten fördern',
    'Bei koordinierten Zucht- und Dokumentationsprogrammen mitwirken',
    'Neue Halter über wissenschaftlich fundierte Haltung aufklären',
  ],
  en: [
    'Purchase only captive-bred (CB) from verified breeders',
    'Report sightings in Australia via iNaturalist',
    'Support herpetological societies (DGHT, ASH, SSAR)',
    'Advocate for road mitigation in development plans',
    'Participate in coordinated breeding programs',
    'Educate new keepers on evidence-based husbandry',
  ],
}

const purchasingChecklistData: Record<Language, string[]> = {
  de: [
    'CB (Nachzucht) — niemals WC (Wildfang) oder CH (Farmzucht)',
    'Züchter zeigt Elterntiere und Haltungsbedingungen',
    'Gesundheitsgarantie (7–14 Tage) und Tierarztreferenz',
    'Fütterungs- und Supplementierungsprotokoll liegt vor',
    'Jungtiere über 20 g Gewicht und > 10 cm KRL',
    'Klare Augen, saubere Kloake, wache Haltung, keine Hautreste',
    'Keine Milben (unter Schuppen, an Kloake und Augen prüfen)',
    'Schriftlicher Kaufvertrag mit Züchterdaten',
  ],
  en: [
    'CB (captive bred) — never WC (wild caught) or CH (captive hatched)',
    'Breeder allows viewing parents + enclosure',
    'Health guarantee (7–14 days) + vet reference',
    'Feeding records + supplement schedule provided',
    'Weight > 20 g, SVL > 10 cm for juveniles',
    'Clear eyes, clean vent, alert posture, no retained shed',
    'No mites (check under scales, vent, eyes)',
    'Written contract with breeder details',
  ],
}

export function getConservationData(lang: Language) {
  return {
    conservationStatus: conservationStatusData[lang],
    threats: threatsData[lang],
    researchProjects: researchProjectsData[lang],
    howToHelp: howToHelpData[lang],
    purchasingChecklist: purchasingChecklistData[lang],
  }
}

export const conservationStatus = conservationStatusData.de
export const threats = threatsData.de
export const researchProjects = researchProjectsData.de
export const howToHelp = howToHelpData.de
export const purchasingChecklist = purchasingChecklistData.de
