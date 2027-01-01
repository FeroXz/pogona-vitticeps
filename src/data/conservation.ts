export const conservationStatus = {
  iucn: {
    category: 'LC',
    label: 'Least Concern',
    year: 2017,
    trend: 'Stable',
    criteria: 'Wide distribution, presumed large population, no major threats',
  },
  cites: 'Not listed',
  eu: 'Annex D (monitoring)',
  german: 'BArtSchV: Besonders geschützt (Meldevorschrift)',
} as const

export const threats = [
  { threat: 'Climate change', severity: 'Medium', detail: 'Increased heatwave frequency, range contraction' },
  { threat: 'Illegal collection', severity: 'Low', detail: 'Pet trade demand met by captive breeding' },
  { threat: 'Road mortality', severity: 'Low', detail: 'Basking on warm asphalt' },
  { threat: 'Feral predators', severity: 'Low', detail: 'Cats, foxes in peri-urban areas' },
  { threat: 'Habitat fragmentation', severity: 'Low', detail: 'Agricultural expansion at range margins' },
] as const

export const researchProjects = [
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
] as const

export const howToHelp = [
  'Purchase only captive-bred (CB) from verified breeders',
  'Report sightings in Australia via iNaturalist',
  'Support herpetological societies (DGHT, ASH, SSAR)',
  'Advocate for road mitigation in development plans',
  'Participate in coordinated breeding programs',
  'Educate new keepers on evidence-based husbandry',
] as const

export const purchasingChecklist = [
  'CB (captive bred) — never WC (wild caught) or CH (captive hatched)',
  'Breeder allows viewing parents + enclosure',
  'Health guarantee (7–14 days) + vet reference',
  'Feeding records + supplement schedule provided',
  'Weight > 20 g, SVL > 10 cm for juveniles',
  'Clear eyes, clean vent, alert posture, no retained shed',
  'No mites (check under scales, vent, eyes)',
  'Written contract with breeder details',
] as const