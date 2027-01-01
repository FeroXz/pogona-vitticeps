import type { Language } from '@/i18n/language-provider'

export interface BehaviorItem {
  name: string
  trigger: string
  description: string
}

export interface CycleItem {
  phase: string
  time: string
  temp: string
  behavior: string
}

const behaviorsData: Record<Language, BehaviorItem[]> = {
  de: [
    {
      name: 'Bartaufstellen',
      trigger: 'Revierstreit, Stress, Balz',
      description: 'Der Kehlsack spreizt sich und färbt sich tiefschwarz. Signalisiert Dominanz oder Abwehr.',
    },
    {
      name: 'Kopfnicken',
      trigger: 'Soziale Interaktion',
      description: 'Schnell = Dominanz/Aggression. Langsam = Balz oder Unterwerfung. Geschlechtsspezifisches Tempo.',
    },
    {
      name: 'Armwedeln',
      trigger: 'Unterwerfung, Jungtier-Beschwichtigung',
      description: 'Langsame kreisende Vorderbeinbewegung — oft gegenüber größeren Artgenossen oder Menschen.',
    },
    {
      name: 'Farbwechsel',
      trigger: 'Thermoregulation, Stimmung, Kommunikation',
      description: 'Dunkelt ab zur Wärmeaufnahme, hellt auf zur Reflexion. Stress zeigt sich durch dunklen Bart und Körper.',
    },
    {
      name: 'Maulaufsperren (Gaping)',
      trigger: 'Thermoregulation (≥ 38 °C), Drohgebärde',
      description: 'Geöffnetes Maul zur Verdunstungskühlung; kombiniert mit schwarzem Bart eine Warnung.',
    },
    {
      name: 'Schwanzkrümmung',
      trigger: 'Aufmerksamkeit, Jagd, Balz',
      description: 'Schwanz wird in lockerer Kurve angehoben — Zeichen von Wachsamkeit, nicht Aggression.',
    },
    {
      name: 'Graben',
      trigger: 'Eiablage, Brumation, Thermoregulation',
      description: 'Tiefe Scharrbewegungen mit Vorderbeinen; Weibchen legen Eier in selbst gegrabene Höhlen, Männchen buddeln sich bei Hitze ein.',
    },
    {
      name: 'Brumation (Winterstarre)',
      trigger: 'Jahreszeit, sinkende Temperaturen, verkürztes Licht',
      description: 'Aktivität und Futteraufnahme sinken drastisch über 4–12 Wochen. Nicht alle Tiere brumieren — bei optimaler Haltung oft ausbleibend.',
    },
    {
      name: 'Stapeln (Social stacking)',
      trigger: 'Klimatisch bedingt, Dominanz',
      description: 'Tiere liegen übereinander, um den besten Sonnenplatz zu sichern. Unteres Tier = untergeordnet. Nicht als Zuneigung fehlinterpretieren.',
    },
  ],
  en: [
    {
      name: 'Beard display',
      trigger: 'Territorial dispute, stress, courtship',
      description: 'Gular pouch expands, darkens to black. Signals dominance or fear.',
    },
    {
      name: 'Head bobbing',
      trigger: 'Social interaction',
      description: 'Rapid = dominance/aggression. Slow = courtship/submission. Sex-specific tempo.',
    },
    {
      name: 'Arm waving',
      trigger: 'Submission, juvenile acknowledgement',
      description: 'Slow circular forelimb motion. Often toward larger conspecific or human.',
    },
    {
      name: 'Color change',
      trigger: 'Thermoregulation, mood, communication',
      description: 'Darkens to absorb heat, pales to reflect. Stress = dark beard + body.',
    },
    {
      name: 'Gaping',
      trigger: 'Thermoregulation (≥ 38 °C), threat display',
      description: 'Mouth held open, evaporative cooling. Combined with beard = defensive.',
    },
    {
      name: 'Tail curl',
      trigger: 'Alertness, hunting, courtship',
      description: 'Tail raised in loose spiral. Indicates engagement, not aggression.',
    },
    {
      name: 'Digging',
      trigger: 'Egg-laying, brumation, thermoregulation',
      description: 'Deep scratching motions with forelimbs; females dig burrows to lay eggs, males burrow for heat.',
    },
    {
      name: 'Brumation (Winter cooling)',
      trigger: 'Season, dropping temperatures, shortened photoperiod',
      description: 'Activity and feeding drop drastically over 4–12 weeks. Not all animals brumate – often absent under optimal conditions.',
    },
    {
      name: 'Stacking (Social stacking)',
      trigger: 'Climate, dominance',
      description: 'Animals pile up to secure the best basking spot. Lower animal = subordinate. Do not misinterpret as affection.',
    },
  ],
}

const dailyCycleData: Record<Language, CycleItem[]> = {
  de: [
    { phase: 'Morgengrauen', time: '~06:00', temp: 'Aufwärmend', behavior: 'Verlassen des Schlafplatzes, erstes Sonnenbad' },
    { phase: 'Vormittag', time: '08:00–11:00', temp: 'Optimal (35–38 °C)', behavior: 'Nahrungssuche, Revierkontrolle, Sozialverhalten' },
    { phase: 'Mittag', time: '11:00–14:00', temp: 'Spitze (≥ 40 °C)', behavior: 'Rückzug in den Schatten, Verdauung, Gaping' },
    { phase: 'Nachmittag', time: '14:00–17:00', temp: 'Optimal', behavior: 'Zweite Fressphase, erneutes Sonnenbaden' },
    { phase: 'Dämmerung', time: '~18:00', temp: 'Abkühlend', behavior: 'Letztes Aufwärmen, Rückzug zum Schlafplatz' },
    { phase: 'Nacht', time: '19:00–06:00', temp: '18–22 °C', behavior: 'Schlaf (komplette Dunkelheit)' },
  ],
  en: [
    { phase: 'Dawn', time: '~06:00', temp: 'Warming', behavior: 'Emergence, first basking' },
    { phase: 'Morning', time: '08:00–11:00', temp: 'Optimal (35–38 °C)', behavior: 'Foraging, territorial patrol, social display' },
    { phase: 'Midday', time: '11:00–14:00', temp: 'Peak (≥ 40 °C)', behavior: 'Retreat to shade, digestion, gaping' },
    { phase: 'Afternoon', time: '14:00–17:00', temp: 'Optimal', behavior: 'Second foraging bout, basking' },
    { phase: 'Dusk', time: '~18:00', temp: 'Cooling', behavior: 'Final basking, retreat to sleep site' },
    { phase: 'Night', time: '19:00–06:00', temp: '18–22 °C', behavior: 'Sleep (no lighting)' },
  ],
}

const stressSignalsData: Record<Language, { acute: string[]; chronic: string[] }> = {
  de: {
    acute: [
      'Schwarzer Bart + abgeflachter Körper',
      'Maulaufsperren + Fauchen',
      'Schwanzschlagen / Abwehrbewegung',
      'Fluchtreflex in ein Versteck',
      'Kloakenentleerung',
      'Verweigerung des Sonnenplatzes',
      'Schnelle, flache Atmung (Tachypnoe)',
      'Unkontrollierter Sturz / Kollaps',
    ],
    chronic: [
      'Futterverweigerung > 7 Tage',
      'Dauerhaftes Verstecken',
      'Blasse, matte Färbung',
      'Glassurfen (stereotypes Kratzen an der Scheibe)',
      'Verstopfung / Häutungsprobleme',
      'Geschwächtes Immunsystem → Infektionen',
      'Kontinuierliche Aggression gegenüber Artgenossen',
      'Lethargie / chronische Bewegungsarmut',
      'Übermäßiges Kratzen oder Selbstverletzung',
    ],
  },
  en: {
    acute: [
      'Black beard + flattened body',
      'Gaping + hissing',
      'Tail whip / thrash',
      'Flight response (bolt to hide)',
      'Cloacal discharge',
      'Refusal of basking spot',
      'Rapid, shallow breathing (tachypnoea)',
      'Uncontrolled stumble / collapse',
    ],
    chronic: [
      'Anorexia > 7 days',
      'Excessive hiding',
      'Pale, dull coloration',
      'Glass surfing (repetitive pacing)',
      'Impaction / retained shed',
      'Immunosuppression → infection',
      'Chronic aggression toward conspecifics',
      'Lethargy / persistent inactivity',
      'Excessive scratching or self-mutilation',
    ],
  },
}

export function getBehaviorData(lang: Language) {
  return {
    behaviors: behaviorsData[lang],
    dailyCycle: dailyCycleData[lang],
    stressSignals: stressSignalsData[lang],
  }
}

export const behaviors = behaviorsData.de
export const dailyCycle = dailyCycleData.de
export const stressSignals = stressSignalsData.de
