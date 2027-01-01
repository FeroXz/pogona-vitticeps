import type { Language } from '@/i18n/language-provider'

export interface AnatomyItem {
  name: string
  detail: string
}

export interface LabelValue {
  label: string
  value: string
}

export interface HealthIssue {
  name: string
  cause: string
  signs: string
  prevention: string
}

const anatomyData: Record<Language, AnatomyItem[]> = {
  de: [
    {
      name: 'Bart (Kehlsack)',
      detail: 'Dehnbare Kehlhaut mit kegelförmigen Stachelschuppen. Stark durchblutet für rasche Dunkelfärbung. Dient Kommunikation, Thermoregulation und Abschreckung.',
    },
    {
      name: 'Parietalorgan („Scheitelauge“)',
      detail: 'Lichtempfindliches Organ mittig auf dem Schädeldach. Steuert Tag-Nacht-Rhythmus, Sonnenbaden und saisonale Zyklen über die Melatoninhemmung.',
    },
    {
      name: 'Femoralporen',
      detail: 'Reihe aus 12–20 Poren an der Oberschenkelunterseite. Sondern wachsartige Pheromone zur Reviermarkierung ab; bei Männchen deutlich ausgeprägter.',
    },
    {
      name: 'Akrodontes Gebiss',
      detail: 'Zähne sind fest mit dem Kieferrand verwachsen und wachsen nicht nach. Ideal zum Zerkleinern von Pflanzenfasern und Insektenpanzern.',
    },
    {
      name: 'Schwanz',
      detail: 'Nicht abwerfbar (keine Autotomie). Wichtiger Fettspeicher und entscheidend für Gleichgewicht, Klettern und Signale — Verletzungen sind dauerhaft.',
    },
    {
      name: 'Haut & Häutung',
      detail: 'Verhornte Schuppenhaut. Jungtiere häuten sich alle 2–4 Wochen am Stück, Adulte abschnittsweise. Eine Feuchtbox unterstützt die problemlose Häutung.',
    },
  ],
  en: [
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
  ],
}

const reproductionData: Record<Language, LabelValue[]> = {
  de: [
    { label: 'Geschlechtsreife', value: '12–18 Monate (KRL ~20 cm)' },
    { label: 'Paarungszeit', value: 'Frühjahr (Sep–Dez in Australien)' },
    { label: 'Gelegegröße', value: '15–30 Eier (bis zu 3 Gelege/Saison)' },
    { label: 'Inkubation', value: '55–75 Tage bei 28–31 °C' },
    { label: 'Temperaturabhängiges Geschlecht', value: 'Männchen bei 26–30 °C, Weibchen bei 31–33 °C' },
    { label: 'Schlüpflingsgröße', value: '8–10 cm KRL, 2–3 g' },
  ],
  en: [
    { label: 'Sexual maturity', value: '12–18 months (SVL ~20 cm)' },
    { label: 'Breeding season', value: 'Spring (Sep–Dec in Australia)' },
    { label: 'Clutch size', value: '15–30 eggs (up to 3 clutches/season)' },
    { label: 'Incubation', value: '55–75 days at 28–31 °C' },
    { label: 'TSD pattern', value: 'Male at 26–30 °C, female at 31–33 °C' },
    { label: 'Hatchling size', value: '8–10 cm SVL, 2–3 g' },
  ],
}

const healthIssuesData: Record<Language, HealthIssue[]> = {
  de: [
    {
      name: 'Stoffwechselknochenerkrankung (MBD)',
      cause: 'Kalzium-/UVB-Mangel',
      signs: 'Weicher Kiefer, Zittern, Wirbelsäulenverkrümmung, Spontanfrakturen',
      prevention: 'T5 12 % UVB, Kalzium zu jeder Fütterung, D3 1–2×/Woche',
    },
    {
      name: 'Verstopfung (Impaktion)',
      cause: 'Ungeeigneter Bodengrund, zu große Beute, Dehydrierung',
      signs: 'Futterverweigerung, kein Kotabsatz, Apathie, gespannter Bauch',
      prevention: 'Grabfähiges Sand-Lehm-Substrat, Beute ≤ Augenabstand, Hydration',
    },
    {
      name: 'Atemwegsinfektion',
      cause: 'Zu niedrige Temperaturen, zu hohe Feuchte, schlechte Belüftung',
      signs: 'Maulatmung, Bläschen an den Nasenlöchern, pfeifende Geräusche',
      prevention: 'Gradient 35–24 °C, 30–40 % rF, Querlüftung',
    },
    {
      name: 'Parasiten (Kokzidien, Oxyuren, Milben)',
      cause: 'Belastetes Futter, Stress, Neuzugänge',
      signs: 'Gewichtsverlust, übelriechender Kot, gereizte Kloake, Appetitlosigkeit',
      prevention: '60 Tage Quarantäne, Kotprobe/PCR, Futterhygiene',
    },
    {
      name: 'Adenovirus (Atadenovirus)',
      cause: 'Vertikale oder horizontale Übertragung',
      signs: 'Sterngucken („Stargazing“), Krämpfe, Leberversagen',
      prevention: 'Zuchttiere PCR-testen, strenge Quarantäne, Einzelhaltung',
    },
    {
      name: 'Häutungsprobleme (Dysecdysis)',
      cause: 'Zu geringe Feuchte, fehlende raue Oberflächen, MBD',
      signs: 'Haftende Hautreste, abgeschnürte Schwanzspitze oder Zehen',
      prevention: 'Feuchtbox, Äste/Steine zum Scheuern, gute Flüssigkeitsversorgung',
    },
  ],
  en: [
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
      prevention: 'Proper sand-loam substrate, prey ≤ inter-ocular width, hydration',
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
  ],
}

export function getBiologyData(lang: Language) {
  return {
    anatomy: anatomyData[lang],
    reproduction: reproductionData[lang],
    healthIssues: healthIssuesData[lang],
  }
}

export const anatomy = anatomyData.de
export const reproduction = reproductionData.de
export const healthIssues = healthIssuesData.de
