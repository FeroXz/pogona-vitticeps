export const behaviors = [
  {
    name: 'Beard display',
    trigger: 'Territorial dispute, stress, courtship',
    description: 'Gular pouch expands, darkens to black. Signals dominance or fear.',
    icon: 'zap',
  },
  {
    name: 'Head bobbing',
    trigger: 'Social interaction',
    description: 'Rapid = dominance/aggression. Slow = courtship/submission. Sex-specific tempo.',
    icon: 'mouse-pointer-2',
  },
  {
    name: 'Arm waving',
    trigger: 'Submission, juvenile acknowledgement',
    description: 'Slow circular forelimb motion. Often toward larger conspecific or human.',
    icon: 'rotate-ccw',
  },
  {
    name: 'Color change',
    trigger: 'Thermoregulation, mood, communication',
    description: 'Darkens to absorb heat, pales to reflect. Stress = dark beard + body.',
    icon: 'palette',
  },
  {
    name: 'Gaping',
    trigger: 'Thermoregulation ( ≥ 38 °C ), threat display',
    description: 'Mouth held open, evaporative cooling. Combined with beard = defensive.',
    icon: 'circle-alert',
  },
  {
    name: 'Tail curl',
    trigger: 'Alertness, hunting, courtship',
    description: 'Tail raised in loose spiral. Indicates engagement, not aggression.',
    icon: 'corner-up-right',
  },
] as const

export const dailyCycle = [
  { phase: 'Dawn', time: '~06:00', temp: 'Warming', behavior: 'Emergence, first basking' },
  { phase: 'Morning', time: '08:00–11:00', temp: 'Optimal (35–38 °C)', behavior: 'Foraging, territorial patrol, social display' },
  { phase: 'Midday', time: '11:00–14:00', temp: 'Peak (≥ 40 °C)', behavior: 'Retreat to shade, digestion, gaping' },
  { phase: 'Afternoon', time: '14:00–17:00', temp: 'Optimal', behavior: 'Second foraging bout, basking' },
  { phase: 'Dusk', time: '~18:00', temp: 'Cooling', behavior: 'Final basking, retreat to sleep site' },
  { phase: 'Night', time: '19:00–06:00', temp: '18–22 °C', behavior: 'Sleep (no lighting)' },
] as const

export const stressSignals = {
  acute: [
    'Black beard + flattened body',
    'Gaping + hissing',
    'Tail whip / thrash',
    'Flight response (bolt to hide)',
    'Cloacal discharge',
  ],
  chronic: [
    'Anorexia > 7 days',
    'Excessive hiding',
    'Pale, dull coloration',
    'Glass surfing (repetitive pacing)',
    'Impaction / retained shed',
    'Immunosuppression → infection',
  ],
} as const