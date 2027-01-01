// Each plate contains six illustrations in reading order, two columns by three rows.
type Specimen = readonly [name: string, de: string, en: string]
const plates: Record<string, Specimen[]> = {
  pigment: [
    ["Normal", "Dunkle Flecken auf sandbraunem Rücken", "Dark markings on a sandy brown back"],
    ["Hypo", "Helle Krallen und wenig dunkles Pigment", "Pale claws and reduced dark pigment"],
    ["Translucent", "Dunkles Auge und bläulich wirkende Flanke", "Dark eye and a bluish flank"],
    ["Hypo Trans", "Helle Zeichnung und dunkles Auge", "Pale markings and a dark eye"],
    ["Zero", "Silbergrauer Rücken ohne Zeichnung", "Patternless silver-grey back"],
    ["Witblits", "Warmer Sandton ohne Zeichnung", "Warm, patternless sandy colouring"],
  ],
  scales: [
    ["Leatherback", "Flacher beschuppter Rücken mit seitlichen Stacheln", "Flatter back scales with spiny sides"],
    ["Silkback", "Glatte Haut ohne typische Stachelschuppen", "Smooth skin without the usual spiny scales"],
    ["Recessive Leatherback", "Flache Rückenschuppen, Erbgang optisch nicht erkennbar", "Flat back scales, inheritance not visible"],
    ["Microscale", "Sehr feine Schuppen und kleine seitliche Spitzen", "Very fine scales and small lateral spines"],
    ["Dunner", "Unregelmäßig ausgerichtete Rückenschuppen", "Irregularly oriented back scales"],
    ["Genetic Stripe", "Zwei helle Streifen entlang des Rückens", "Two pale stripes along the back"],
  ],
  patterns: [
    ["Unbroken Lines", "Durchgehende helle Längslinien", "Continuous pale lines along the back"],
    ["Wero", "Sehr heller Rücken ohne Muster", "Very pale back with no pattern"],
    ["Paradox", "Unregelmäßige graublaue Farbinseln", "Irregular patches of grey-blue pigment"],
    ["Tiger", "Kräftige dunkle Querstreifen", "Bold dark crossbars"],
    ["Blue Bar", "Blaugraue Bänder an den Flanken", "Blue-grey bars along the flanks"],
    ["Pied", "Beispiel für scharf abgegrenzte weiße Flächen", "Illustration of sharply defined white patches"],
  ],
  red: [
    ["Red Monster", "Tiefroter Grund mit dunkler Zeichnung", "Deep red base with dark markings"],
    ["Red", "Rostrote Partien neben hellen Schuppen", "Rust-red areas alongside pale scales"],
    ["Blood Red", "Dunkles Weinrot mit tiefroten Flecken", "Dark wine red with deep red patches"],
    ["High Red", "Leuchtendes Rot über weite Teile des Körpers", "Bright red across much of the body"],
    ["Sandfire", "Warme Ockertöne und rostrote Flecken", "Warm ochre tones and rusty patches"],
    ["Orange", "Orange Grundfarbe mit hellen Flecken", "Orange base with pale patches"],
  ],
  gold: [
    ["Citrus", "Kräftiges Goldgelb mit gelber Zeichnung", "Rich golden yellow with yellow markings"],
    ["Yellow/Citrus", "Helles Gelb mit sandfarbenen Flecken", "Light yellow with sandy markings"],
    ["Sunburst", "Orangefarbener Kopf und gelber Rücken", "Orange head and yellow back"],
    ["Tangerine", "Sattes Mandarinenorange", "Rich tangerine orange"],
    ["Lemon", "Blasses Zitronengelb", "Pale lemon yellow"],
    ["Coral", "Warme Lachs- und Apricottöne", "Warm salmon and apricot tones"],
  ],
  tones: [
    ["Blue", "Einzelne blaugraue Akzente auf sandigem Grund", "Blue-grey accents on a sandy base"],
    ["Purple/Blue", "Gedämpfte violettblaue Akzente", "Muted violet-blue accents"],
    ["Brown/Tan/Sand", "Sandbraun mit dunklen Rückenflecken", "Sandy brown with dark dorsal spots"],
    ["Tan", "Helles Beige mit dezenter Zeichnung", "Light tan with subtle markings"],
    ["High Pink", "Rosa Partien auf pfirsichfarbenem Grund", "Pink areas on a peach base"],
    ["Rainbow", "Mehrere Farbtöne an Rücken und Flanken", "Several hues along the back and flanks"],
  ],
  pale: [
    ["White", "Weißer Rücken und dunkles Auge", "White back and a dark eye"],
    ["Snow", "Heller Elfenbeinton mit zarter Zeichnung", "Pale ivory with faint markings"],
    ["Leucistic", "Beispiel für eine helle Haut mit dunklem Auge", "Example of pale skin with a dark eye"],
    ["Silverback", "Silbriger Rücken mit schwacher Zeichnung", "Silvery back with faint markings"],
    ["German Giant", "Kräftiger Körperbau, Größe hier nicht ablesbar", "Robust build, size cannot be inferred here"],
    ["Albino", "Schematisches Beispiel für fehlendes dunkles Pigment", "Schematic example of absent dark pigment"],
  ],
}

export const morphImages = Object.fromEntries(Object.entries(plates).flatMap(([plate, entries]) =>
  entries.map(([name, de, en], cell) => [name, { plate, cell, caption: [de, en] }] as const)
))

export const photoLinks: Record<string, [string, string]> = {
  Hypo: ["EgantheDragon.jpg", "Egandragon"],
  Zero: ["Zero-bearded-dragon.jpg", "Jpkaiser2"],
  Citrus: ["Citrus_Thunder.jpg", "Trần Văn Quan 1989"],
}
