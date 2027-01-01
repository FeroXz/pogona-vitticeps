export const anatomy = [
  {
    name: 'Beard (gular pouch)',
    detail: 'Expandable throat flap with conical spines. Vascularized for rapid color change. Functions in signaling, thermoregulation, and prey intimidation.',
  },
  {
    name: 'Parietal eye',
    detail: 'Photosensitive organ on dorsal midline. Regulates circadian rhythm, basking behavior, and seasonal cycles via melatonin suppression.',
  },
  {
    name: 'Femoral pores',
    detail: 'Row of 12–20 pores on ventral thigh. Secrete waxy pheromones for territorial marking. More prominent in males.',
  },
  {
    name: 'Acrodont dentition',
    detail: 'Teeth fused to jawbone margin (not socketed). Non-replaceable. Adapted for crushing vegetation and insect exoskeletons.',
  },
  {
    name: 'Tail',
    detail: 'Non-autotomous. Fat storage organ. Critical for balance, climbing, and social signaling. Injury = permanent loss.',
  },
  {
    name: 'Skin & shedding',
    detail: 'Keratinized scales. Juveniles shed whole-body every 2–4 weeks; adults shed in patches. Humidity critical for clean shed.',
  },
] as const

export const reproduction = [
  { label: 'Sexual maturity', value: '12–18 months (SVL ~20 cm)' },
  { label: 'Breeding season', value: 'Spring (Sep–Dec in Australia)' },
  { label: 'Clutch size', value: '15–30 eggs (up to 3 clutches/season)' },
  { label: 'Incubation', value: '55–75 days at 28–31 °C' },
  { label: 'TSD pattern', value: 'Male at 26–30 °C, female at 31–33 °C' },
  { label: 'Hatchling size', value: '8–10 cm SVL, 2–3 g' },
] as const

export const healthIssues = [
  {
    name: 'Metabolic Bone Disease (MBD)',
    cause: 'Ca/UVB deficiency',
    signs: 'Soft jaw, tremors, spinal kinks, pathologic fractures',
    prevention: 'T5 12% UVB, calcium dusting, D3 1–2×/wk',
  },
  {
    name: 'Impaction',
    cause: 'Loose substrate, oversized prey, dehydration',
    signs: 'Anorexia, no feces, lethargy, abdominal distension',
    prevention: 'Solid substrate, prey ≤ inter-ocular width, hydration',
  },
  {
    name: 'Respiratory Infection',
    cause: 'Low temps, high humidity, poor ventilation',
    signs: 'Open-mouth breathing, bubbles at nares, wheezing',
    prevention: 'Gradient 35–24 °C, RH 30–40%, cross-ventilation',
  },
  {
    name: 'Parasites (Coccidia, Pinworms, Mites)',
    cause: 'Contaminated feeders, stress, new arrivals',
    signs: 'Weight loss, foul feces, vent irritation, anorexia',
    prevention: 'Quarantine 60 days, fecal PCR, feeder hygiene',
  },
  {
    name: 'Adenovirus (Atadenovirus)',
    cause: 'Vertical/horizontal transmission',
    signs: 'Stargazing, seizures, liver failure, sudden death',
    prevention: 'PCR test breeders, strict quarantine, no co-housing',
  },
  {
    name: 'Dysecdysis (Stuck shed)',
    cause: 'Low humidity, no rough surfaces, MBD',
    signs: 'Retained eyecaps, tail tip constriction, digit loss',
    prevention: 'Humid hide, climbing branches, hydration',
  },
] as const