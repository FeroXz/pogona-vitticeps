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
    eu: 'Aktuellen Status vor Einfuhr prüfen',
    german: 'Bei Einzelfragen die Naturschutzbehörde kontaktieren',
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
    eu: 'Check current rules before import',
    german: 'Check specific cases with the nature conservation authority',
  },
}

const threatsData: Record<Language, Array<{ threat: string; severity: string; detail: string }>> = {
  de: [
    { threat: 'Klimawandel', severity: 'Mittel', detail: 'Häufigere Hitzewellen und schrumpfende Randgebiete' },
    { threat: 'Illegale Entnahme', severity: 'Gering', detail: 'Nachfrage wird überwiegend durch Nachzuchten gedeckt' },
    { threat: 'Straßenverkehr', severity: 'Gering', detail: 'Tiere sonnen sich auf warmem Asphalt' },
    { threat: 'Eingeschleppte Räuber', severity: 'Gering', detail: 'Verwilderte Katzen und Füchse im Umfeld von Siedlungen' },
    { threat: 'Lebensraumverlust', severity: 'Gering', detail: 'Landwirtschaftliche Ausdehnung an den Arealrändern' },
    { threat: 'Buschbrände', severity: 'Mittel', detail: 'Zunehmende Häufigkeit & Intensität zerstören Habitate & Beutetiere' },
    { threat: 'Infektionskrankheiten', severity: 'Gering–Mittel', detail: 'Adenoviren wurden auch bei freilebenden Bartagamen nachgewiesen' },
    { threat: 'Überweidung', severity: 'Gering', detail: 'Verringert Pflanzendeckung & Insektenbiomasse in Randarealen' },
  ],
  en: [
    { threat: 'Climate change', severity: 'Medium', detail: 'Increased heatwave frequency, range contraction' },
    { threat: 'Illegal collection', severity: 'Low', detail: 'Pet trade demand met by captive breeding' },
    { threat: 'Road mortality', severity: 'Low', detail: 'Basking on warm asphalt' },
    { threat: 'Feral predators', severity: 'Low', detail: 'Cats, foxes in peri-urban areas' },
    { threat: 'Habitat fragmentation', severity: 'Low', detail: 'Agricultural expansion at range margins' },
    { threat: 'Wildfire / Brush fire', severity: 'Medium', detail: 'Increasing in Australia; destroys ground-nesting sites and prey' },
    { threat: 'Infectious diseases', severity: 'Low–Medium', detail: 'Adenoviruses have also been detected in free-ranging bearded dragons' },
    { threat: 'Overgrazing', severity: 'Low', detail: 'Reduces plant cover & insect biomass in marginal areas' },
  ],
}

const researchProjectsData = {
  de: [
    { title: 'Geschlechtsentwicklung im Freiland', institution: 'Holleley et al. · Nature (2015)', url: 'https://www.nature.com/articles/nature14574', focus: 'Bei wild lebenden Bartagamen fanden die Forschenden Weibchen mit ZZ-Chromosomen. Die Studie zeigt, wie genetische Faktoren und Bruttemperatur zusammenwirken.' },
    { title: 'Tarnung und Wärmeregulation', institution: 'Smith et al. · The American Naturalist (2016)', url: 'https://doi.org/10.1086/688765', focus: 'Der Vergleich von Hautfarbe, Untergrund und Temperatur im Freiland zeigt, wie die Tiere auf wechselnde Bedingungen reagieren. Die Rückenfarbe allein ist kein zuverlässiges Thermometer.' },
  ],
  en: [
    { title: 'Sex development in the wild', institution: 'Holleley et al. · Nature (2015)', url: 'https://www.nature.com/articles/nature14574', focus: 'Researchers identified females with ZZ chromosomes in wild populations. The study examines how genetic factors interact with incubation temperature.' },
    { title: 'Camouflage and thermoregulation', institution: 'Smith et al. · The American Naturalist (2016)', url: 'https://doi.org/10.1086/688765', focus: 'Comparing colour, background and temperature in the field reveals how dragons respond to changing conditions. Back colour alone is an unreliable thermometer.' },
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
    'Rehabilitationszentren unterstützen und an lokale Herpetologen vermitteln',
    'Dokumentations- und Kartierungsprojekte aktiv unterstützen',
  ],
  en: [
    'Purchase only captive-bred (CB) from verified breeders',
    'Report sightings in Australia via iNaturalist',
    'Support herpetological societies (DGHT, ASH, SSAR)',
    'Advocate for road mitigation in development plans',
    'Participate in coordinated breeding programs',
    'Educate new keepers on evidence-based husbandry',
    'Collaborate with local herpetology groups and rescue centers',
    'Contribute to mapping and documentation initiatives',
  ],
}

const purchasingChecklistData: Record<Language, string[]> = {
  de: [
    'CB (Nachzucht) — niemals WC (Wildfang) oder CH (in Gefangenschaft aus Wildeiern geschlüpft)',
    'Züchter zeigt Elterntiere und Haltungsbedingungen',
    'Vorbefunde und bisherige Behandlungen erfragen',
    'Fütterungs- und Supplementierungsprotokoll liegt vor',
    'Jungtiere fressen selbstständig und zeigen eine dokumentierte Gewichtsentwicklung',
    'Klare Augen, saubere Kloake, wache Haltung, keine Hautreste',
    'Keine Milben (unter Schuppen, an Kloake und Augen prüfen)',
    'Schriftlicher Kaufvertrag mit Züchterdaten',
    'Nachfragen, wie sicher die Geschlechtsbestimmung ist und wer sie vorgenommen hat',
    'Vorab klären, wie die Übergabe und der Heimtransport ablaufen',
  ],
  en: [
    'CB (captive bred) — never WC (wild caught) or CH (captive hatched)',
    'Breeder allows viewing parents + enclosure',
    'Request health records and treatment history',
    'Feeding records + supplement schedule provided',
    'Juveniles feed independently and have a recorded weight history',
    'Clear eyes, clean vent, alert posture, no retained shed',
    'No mites (check under scales, vent, eyes)',
    'Written contract with breeder details',
    'Ask who assessed the sex of the animal and how certain they are',
    'Plan the handover and journey home',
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
