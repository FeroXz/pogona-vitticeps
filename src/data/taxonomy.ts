export const taxonomy = [
  { rank: 'Kingdom', value: 'Animalia' },
  { rank: 'Phylum', value: 'Chordata' },
  { rank: 'Class', value: 'Reptilia' },
  { rank: 'Order', value: 'Squamata' },
  { rank: 'Family', value: 'Agamidae' },
  { rank: 'Genus', value: 'Pogona' },
  { rank: 'Species', value: 'Pogona vitticeps' },
] as const

export const quickFacts = [
  { label: 'Distribution', value: 'Central Australia', icon: 'globe' },
  { label: 'Habitat', value: 'Arid woodlands, scrubland, desert margins', icon: 'tree-pine' },
  { label: 'Adult size', value: '40–60 cm (snout–vent 20–25 cm)', icon: 'ruler' },
  { label: 'Weight', value: '350–600 g', icon: 'scale' },
  { label: 'Lifespan', value: '10–15 years (captivity)', icon: 'clock' },
  { label: 'Activity', value: 'Diurnal', icon: 'sun' },
  { label: 'Conservation', value: 'IUCN LC • CITES not listed • EU Annex D', icon: 'shield' },
] as const

export const temperatureZones = [
  { zone: 'Basking surface', temp: '40–45 °C', note: 'Measured with IR thermometer' },
  { zone: 'Warm air', temp: '35–38 °C', note: 'Under basking lamp' },
  { zone: 'Cool air', temp: '24–28 °C', note: 'Opposite end' },
  { zone: 'Night drop', temp: '18–22 °C', note: 'No heating required' },
] as const

export const humiditySpecs = [
  { label: 'Day RH', value: '30–40%' },
  { label: 'Night RH', value: '50–60%' },
  { label: 'Humid hide', value: 'Always available (sphagnum)' },
  { label: 'Soaking', value: '1–2× weekly, lukewarm' },
] as const