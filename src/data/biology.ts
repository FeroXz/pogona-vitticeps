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
      detail: 'Dehnbare Kehlhaut mit kegelförmigen Stachelschuppen. Durch Aufstellen und Dunkelfärben wirkt der Kopf größer. Das Signal ist bei Revierkonflikten und zur Abwehr zu beobachten.',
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
      name: 'Zähne und Kieferrand',
      detail: 'Die Zähne sitzen acrodont am Kieferrand. Die hinteren Zähne bilden eine feste Kauleiste und werden im Laufe des Lebens abgenutzt. Die vorderen Zähne sitzen an der Innenseite des Kiefers.',
    },
    {
      name: 'Schwanz',
      detail: 'Nicht abwerfbar (keine Autotomie). Wichtiger Fettspeicher und entscheidend für Gleichgewicht, Klettern und Signale — Verletzungen sind dauerhaft.',
    },
    {
      name: 'Haut & Häutung',
      detail: 'Die oberste Hautschicht löst sich oft abschnittsweise. Kontrolliere besonders Zehen und Schwanzspitze auf einschnürende Reste. Lose Haut nicht abziehen.',
    },
    {
      name: 'Augenlider',
      detail: 'Bewegliche Lider schützen das Auge. Bleibt ein Auge tagsüber geschlossen oder zeigt sich eine Schwellung, sollte eine Praxis die Ursache abklären.',
    },
    {
      name: 'Trommelfell',
      detail: 'Hinter jedem Auge liegt eine seitliche Öffnung, in der das Trommelfell sichtbar ist. Äußere Ohrmuscheln fehlen.',
    },
  ],
  en: [
    {
      name: 'Beard (gular pouch)',
      detail: 'Expandable throat flap with conical spines. Flaring and darkening the beard makes the head appear larger during territorial encounters and defensive displays.',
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
      detail: 'The rear teeth form a firm chewing edge and wear down during life. The front teeth attach to the inner side of the jaw.',
    },
    {
      name: 'Tail',
      detail: 'Non-autotomous. Fat storage organ. Critical for balance, climbing, and social signaling. Injury = permanent loss.',
    },
    {
      name: 'Skin & shedding',
      detail: 'Skin often sheds in patches. Check toes and the tail tip for tight rings of retained skin. Never pull off loose skin.',
    },
    {
      name: 'Eyelids',
      detail: 'Movable lids protect the eye. Persistent closure during the day or swelling warrants veterinary assessment.',
    },
    {
      name: 'Eardrum',
      detail: 'An opening behind each eye reveals the tympanic membrane. Dragons lack external ear flaps.',
    },
  ],
}

const reproductionData: Record<Language, LabelValue[]> = {
  de: [
    { label: 'Geschlechtsreife', value: '12–18 Monate (KRL ~20 cm)' },
    { label: 'Paarungszeit', value: 'Frühjahr (Sep–Dez in Australien)' },
    { label: 'Gelegegröße', value: '11–30 Eier, mehrere Gelege pro Saison möglich' },
    { label: 'Inkubation', value: 'Dauer temperaturabhängig' },
    { label: 'Geschlechtschromosomen', value: 'Meist ZZ bei Männchen und ZW bei Weibchen' },
    { label: 'Schlüpflingsgröße', value: 'Etwa 8–10 cm einschließlich Schwanz' },
    { label: 'Nestbau', value: 'Selbst gegrabener Gang mit Nestkammer' },
    { label: 'Temperatureinfluss', value: 'Hohe Bruttemperaturen können bei ZZ-Embryonen zur Entwicklung von Weibchen führen.' },
  ],
  en: [
    { label: 'Sexual maturity', value: '12–18 months (SVL ~20 cm)' },
    { label: 'Breeding season', value: 'Spring (Sep–Dec in Australia)' },
    { label: 'Clutch size', value: '11–30 eggs, several clutches possible per season' },
    { label: 'Incubation', value: 'Duration depends on temperature' },
    { label: 'Sex chromosomes', value: 'Typically ZZ in males and ZW in females' },
    { label: 'Hatchling size', value: 'Around 8–10 cm including the tail' },
    { label: 'Nesting behavior', value: 'A tunnel ending in a nest chamber' },
    { label: 'Temperature effect', value: 'High incubation temperatures can cause ZZ embryos to develop as females.' },
  ],
}

const healthIssuesData: Record<Language, HealthIssue[]> = {
  de: [
    {
      name: 'Stoffwechselknochenerkrankung (MBD)',
      cause: 'Kalzium-/UVB-Mangel',
      signs: 'Weicher Kiefer, Zittern, Wirbelsäulenverkrümmung, Spontanfrakturen',
      prevention: 'UVB-Versorgung prüfen und Kalzium auf die Ernährung abstimmen',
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
      prevention: 'Gradient 24–35 °C, 30–40 % rF, Querlüftung',
    },
    {
      name: 'Parasiten (Kokzidien, Oxyuren, Milben)',
      cause: 'Belastetes Futter, Stress, Neuzugänge',
      signs: 'Gewichtsverlust, übelriechender Kot, gereizte Kloake, Appetitlosigkeit',
      prevention: 'Quarantäne, Kotuntersuchung nach Rücksprache und Futterhygiene',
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
    {
      name: 'Schuppenfäule (Scale rot)',
      cause: 'Dauerhafte Feuchtigkeit, schlechte Belüftung, offene Wunden',
      signs: 'Schwarze, weiche Hautstellen, unangenehmer Geruch, progressive Ausbreitung',
      prevention: 'Trockene Rückzugsareale, optimale Belüftung, Wunden früh behandeln',
    },
    {
      name: 'Gelbliche Pilzkrankheit (Yellow fungus disease)',
      cause: 'Pilzinfektion (Fusarium spp.), offene Wunden, Stress',
      signs: 'Gelblich-braune Beläge, schuppenartiges Abheben, tiefe Läsionen',
      prevention: 'Bei Hautveränderungen zeitnah untersuchen lassen. Geräte zwischen Tieren getrennt halten.',
    },
  ],
  en: [
    {
      name: 'Metabolic Bone Disease (MBD)',
      cause: 'Ca/UVB deficiency',
      signs: 'Soft jaw, tremors, spinal kinks, pathologic fractures',
      prevention: 'Check UVB exposure and match calcium supplementation to the diet',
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
      prevention: 'Gradient 24–35 °C, RH 30–40%, cross-ventilation',
    },
    {
      name: 'Parasites (Coccidia, Pinworms, Mites)',
      cause: 'Contaminated feeders, stress, new arrivals',
      signs: 'Weight loss, foul feces, vent irritation, anorexia',
      prevention: 'Quarantine, vet-guided faecal testing and feeder hygiene',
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
    {
      name: 'Scale rot',
      cause: 'Constant moisture, poor ventilation, open wounds',
      signs: 'Black, soft skin patches, foul odor, spreading lesions',
      prevention: 'Dry retreats, optimal airflow, early wound treatment',
    },
    {
      name: 'Yellow fungus disease',
      cause: 'Fungal infection (Fusarium spp.), open wounds, stress',
      signs: 'Yellow-brown plaques, scaling exfoliation, deep sores',
      prevention: 'Have skin lesions assessed promptly and keep equipment separate between animals.',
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
