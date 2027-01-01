export const plantFoods = [
  'Dandelion (leaf & flower)',
  'Clover (white & red)',
  'Plantain (broad & narrow leaf)',
  'Endive / Frisée',
  'Chicory / Radicchio',
  'Arugula / Rocket',
  'Mustard greens',
  'Turnip greens',
  'Collard greens',
  'Kale (moderate)',
  'Butternut squash',
  'Acorn squash',
  'Bell pepper (red, yellow)',
  'Carrot (grated, occasional)',
  'Green beans',
  'Snap peas',
  'Hibiscus flowers',
  'Rose petals (unsprayed)',
  'Nasturtium (leaf & flower)',
  'Mulberry leaves',
  'Grape vine leaves',
  'Opuntia pads (spineless)',
  'Prickly pear fruit',
] as const

export const animalFoods = [
  { name: 'Dubia roaches', staple: true, notes: 'Ideal staple, easy to gut-load' },
  { name: 'Discoid roaches', staple: true, notes: 'Good alternative to Dubia' },
  { name: 'Crickets (banded/brown)', staple: true, notes: 'Gut-load 24h before feeding' },
  { name: 'Locusts / Grasshoppers', staple: true, notes: 'High protein, good Ca:P when gut-loaded' },
  { name: 'Black soldier fly larvae', staple: true, notes: 'Excellent Ca:P ratio, no dusting needed' },
  { name: 'Silkworms', staple: true, notes: 'Soft-bodied, high moisture' },
  { name: 'Hornworms', staple: false, notes: 'Treat only — high moisture, low chitin' },
  { name: 'Superworms (Zophobas)', staple: false, notes: 'Limit — high fat, tough chitin' },
  { name: 'Mealworms', staple: false, notes: 'Avoid for juveniles — impaction risk' },
  { name: 'Waxworms', staple: false, notes: 'Treat only — very high fat' },
  { name: 'Butterworms', staple: false, notes: 'Treat — good Ca but high fat' },
] as const

export const supplements = [
  { name: 'Calcium (no D3)', frequency: 'Every feeding', notes: 'Dust all insects' },
  { name: 'Calcium + D3', frequency: '1–2× weekly', notes: 'If UVB < 12 months old' },
  { name: 'Multivitamin', frequency: '1× weekly', notes: 'Repashy Supervite or Arcadia EarthPro-A' },
  { name: 'Bee pollen', frequency: '2–3× weekly', notes: 'Natural multivitamin, gut-load insects' },
] as const

export const feedingSchedule = [
  { age: '0–3 months', frequency: '2–3× daily', ratio: '80% insect / 20% plant', preySize: 'Pinhead – 3 mm' },
  { age: '3–6 months', frequency: '2× daily', ratio: '60% insect / 40% plant', preySize: '3–6 mm' },
  { age: '6–12 months', frequency: '1× daily', ratio: '40% insect / 60% plant', preySize: '6–10 mm' },
  { age: '12–18 months', frequency: '5–6× weekly', ratio: '30% insect / 70% plant', preySize: '10–15 mm' },
  { age: 'Adult (18+ mo)', frequency: '4–5× weekly', ratio: '20% insect / 80% plant', preySize: '15–20 mm' },
] as const

export const toxicFoods = [
  'Avocado',
  'Rhubarb',
  'Onion / garlic / alliums',
  'Citrus fruits',
  'Spinach (high oxalates — occasional only)',
  'Beet greens (high oxalates)',
  'Lettuce (iceberg — no nutrition)',
  'Fireflies / lightning bugs (toxic)',
  'Wild-caught insects (pesticides/parasites)',
] as const