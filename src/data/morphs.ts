import { lines } from "./genetics.ts"

export const references = {
  catalog: ["MorphMarket · Morphpedia", "https://www.morphmarket.com/morphpedia/bearded-dragons/"],
  guide: ["Reptile Cymru", "https://www.reptilecymru.co.uk/bearded-dragon-care-guide/"],
  appearance: ["PetSmart · Morphs", "https://www.petsmart.com/learning-center/reptile-care/beardie-morphs"],
  scales: ["Di-Poï & Milinkovitch · Science Advances", "https://doi.org/10.1126/sciadv.1600708"],
  water: ["PubMed · Water loss", "https://pubmed.ncbi.nlm.nih.gov/34137892/"],
  stripes: ["Morph Dictionary · Genetic Stripe", "https://domabemsoop.com/en/morph/bearded-dragon-genetic-stripe/"],
  colour: ["Smith et al. · Colour change", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4920320/"],
} as const

export const groups = {
  pigment: ["Pigment & Muster", "Pigment & pattern"],
  scales: ["Beschuppung", "Scales"],
  combos: ["Kombinationen", "Combinations"],
  labels: ["Farben & Linien", "Colours & lines"],
}
type Text = [string, string]
export type Profile = {
  name: string
  group: keyof typeof groups
  model: Text
  look: Text
  genetics: Text
  example: Text
  refs: (keyof typeof references)[]
}

const recessive: Text = ["Rezessiv", "Recessive"]
const pattern: Text = ["Dominant im Modell · unsicher", "Dominant in model · uncertain"]
const combo: Text = ["Zwei Merkmale", "Two traits"]
const unmodelled: Text = ["Keine feste Erbquote", "No fixed odds"]

const main: Profile[] = [
  {
    name: "Hypo", group: "pigment", model: recessive,
    look: ["Bei Hypomelanismus ist die dunkle Pigmentierung reduziert. Helle, durchscheinende Krallen und eine weniger dunkle Zeichnung sind typische Hinweise. Die Grundfarbe kann trotzdem kräftig rot, gelb oder orange sein.",
      "Hypomelanism reduces dark pigmentation. Clear claws and less dark patterning are common clues. The base colour may still be vivid red, yellow or orange."],
    genetics: ["Im Modell zeigen Tiere mit zwei Hypo-Kopien das Merkmal. Eine einzelne Kopie kann unbemerkt weitergegeben werden. Ob ein normal pigmentiertes Tier Het Hypo ist, lässt sich an seinen Krallen allein nicht erkennen.",
      "Two copies produce the Hypo trait in this model. A single copy can pass on unnoticed. Claws alone cannot tell you whether a normally pigmented animal is a carrier."],
    example: ["Hypo × frei ergibt ausschließlich Het Hypo. Bei Het Hypo × Het Hypo sind 25 % sichtbar, 50 % Träger und 25 % frei.",
      "Hypo × clear produces only Het Hypo offspring. Het Hypo × Het Hypo gives 25% visual, 50% carriers and 25% clear."],
    refs: ["appearance", "guide"],
  },
  {
    name: "Translucent", group: "pigment", model: recessive,
    look: ["Bei jungen Trans-Tieren kann die Haut an Bauch und Flanken bläulich durchscheinen. Manche haben fast vollständig dunkel wirkende Augen. Das Aussehen der Augen kann sich mit dem Alter verändern.",
      "Young Trans dragons may show a bluish translucence along the belly and flanks. Some have almost solid dark eyes. Eye appearance can change with age."],
    genetics: ["Translucent beschreibt die Durchscheinbarkeit, Hypo die reduzierte dunkle Pigmentierung. Beides kann zusammen auftreten. Dunkle Augen allein reichen zur Zuordnung nicht aus.",
      "Translucent describes translucency while Hypo describes reduced dark pigmentation. Both can occur together. Dark eyes alone are insufficient for identification."],
    example: ["Trans × Het Trans ergibt pro Jungtier je 50 % Trans und Het Trans. Jedes erhält mindestens eine Kopie vom sichtbaren Elternteil.",
      "Trans × Het Trans gives each offspring a 50% chance of Trans and a 50% chance of Het Trans. Every offspring receives a copy from the visual parent."],
    refs: ["guide", "catalog"],
  },
  {
    name: "Zero", group: "pigment", model: recessive,
    look: ["Die typische Rückenzeichnung fehlt weitgehend. Die Haut kann silbergrau bis sehr hell wirken. Zusammen mit Hypo erscheint ein Zero oft besonders weiß.",
      "The usual dorsal pattern is largely absent. Skin may appear silver grey to very pale. A Zero with Hypo often looks particularly white."],
    genetics: ["Eine weiße Farbe belegt weder Albinismus noch Zero. Bei einem musterlosen Tier können weitere Zeichnungsmerkmale verborgen bleiben. Für die Eingabe zählen deshalb auch die Angaben zu Eltern und Geschwistern.",
      "White colour alone establishes neither albinism nor Zero. Patternlessness can mask other markings. Records of parents and siblings help interpret the animal."],
    example: ["Zero × Zero ergibt im Modell 100 % Zero. Ob die Nachkommen zusätzlich Hypo zeigen, hängt von den Hypo-Kopien beider Eltern ab.",
      "Zero × Zero gives 100% Zero in the model. Whether offspring also show Hypo depends on the Hypo copies carried by both parents."],
    refs: ["appearance", "guide"],
  },
  {
    name: "Witblits", group: "pigment", model: recessive,
    look: ["Witblits-Tiere sind weitgehend zeichnungslos. Häufig bleiben warme Creme-, Beige- oder Sandtöne erhalten. Bei blassen Tieren kann die Abgrenzung zu Zero anhand eines Fotos schwierig sein.",
      "Witblits dragons are largely patternless. Warm cream, beige or sandy tones often remain. Pale individuals can be difficult to distinguish from Zero in a photograph."],
    genetics: ["Der Rechner behandelt Witblits und Zero als getrennte rezessive Merkmale. Ein Tier kann beide Varianten tragen, obwohl es selbst eine Rückenzeichnung hat.",
      "The calculator treats Witblits and Zero as separate recessive traits. An animal may carry both variants while retaining a dorsal pattern."],
    example: ["Ein reines Witblits und ein reines Zero ohne die jeweils andere Variante ergeben 100 % Doppelträger. In dieser ersten Generation ist kein Wero zu erwarten.",
      "A Witblits and a Zero, each clear of the other variant, produce 100% double carriers. No Wero is expected in that first generation."],
    refs: ["guide", "catalog"],
  },
  {
    name: "Leatherback", group: "scales", model: ["Unvollständig dominant", "Incompletely dominant"],
    look: ["Die Rückenschuppen sind flacher und die Oberfläche wirkt glatter. Seitliche Stachelschuppen können erhalten bleiben. Durch die feinere Struktur fallen Farben und Muster häufig stärker auf.",
      "The back looks smoother because the scales are less prominent. Spines along the sides can remain. Colours and markings may stand out against the finer texture."],
    genetics: ["Für die untersuchte schuppenreduzierte Form wurde eine Veränderung im EDA-Gen beschrieben. Eine Kopie führt zu reduzierter Beschuppung, zwei zur schuppenlosen Form. Der Name Italian Leatherback wird für diesen Erbgang verwendet.",
      "Researchers identified a change in the EDA gene in the scale-reduced form they studied. One copy reduces scalation and two produce the scaleless form. This inheritance pattern is often called Italian Leatherback."],
    example: ["Leatherback × frei ergibt 50 % Leatherback und 50 % mit normaler Beschuppung an diesem Genort. Zwei Leatherbacks ergeben ein Silkback-Risiko von 25 %.",
      "Leatherback × clear yields 50% Leatherback and 50% normally scaled at this locus. Two Leatherbacks carry a 25% Silkback risk."],
    refs: ["scales", "water", "guide"],
  },
  {
    name: "Silkback", group: "scales", model: ["Zwei Leatherback-Kopien", "Two Leatherback copies"],
    look: ["Die Haut erscheint sehr glatt, weil die normale Schuppendecke fehlt. Das betrifft auch die Schutzfunktion der Haut. Silkback ist die schuppenlose Ausprägung im Leatherback-Modell.",
      "The skin appears very smooth because normal scales are absent. This also affects the protective function of the skin. Silkback is the scaleless form in the Leatherback model."],
    genetics: ["In einer Studie verloren Silkbacks durch Verdunstung im Mittel etwa doppelt so viel Wasser pro Zeiteinheit wie normal beschuppte Tiere. Die bevorzugten Temperaturen unterschieden sich dabei kaum. Aus der Platzwahl lässt sich also keine sichere Aussage über den Flüssigkeitshaushalt ableiten.",
      "In one study, Silkbacks lost water by evaporation at about twice the average rate of normally scaled dragons. Preferred temperatures differed little. Choice of basking spot therefore cannot reliably indicate hydration."],
    example: ["Schon eine Kombination aus zwei sichtbar beschuppten Leatherbacks kann schuppenlose Junge ergeben. Vermeide Paarungen mit Silkback-Risiko und lass die Bedürfnisse betroffener Tiere reptilienkundig beurteilen.",
      "Two visibly scaled Leatherbacks can produce scaleless young. Avoid pairings with a Silkback risk and seek reptile veterinary guidance for affected animals."],
    refs: ["water", "scales"],
  },
  {
    name: "Recessive Leatherback", group: "scales", model: recessive,
    look: ["Auch als American Leatherback bezeichnet. Der Rücken kann einem gewöhnlichen Leatherback sehr ähnlich sehen. Die Stärke der Schuppenreduktion allein verrät den Erbgang nicht.",
      "Also called American Leatherback. The back can closely resemble a conventional Leatherback. The degree of scale reduction alone cannot establish inheritance."],
    genetics: ["Im Züchtermodell wird diese Variante separat geführt. Ein Träger kann normal beschuppt aussehen. Bei der bloßen Angabe „Leatherback“ sollte die Linie vor der Eingabe geklärt werden.",
      "Breeder models treat this as a separate variant. A carrier may appear normally scaled. Clarify the line before entering an animal labelled only as Leatherback."],
    example: ["Rezessiver Leatherback × frei ergibt 100 % Träger. Bei der unvollständig dominanten Form wären dagegen 50 % der Nachkommen sichtbar verändert.",
      "Recessive Leatherback × clear produces 100% carriers. With the incompletely dominant form, 50% of offspring would show reduced scales."],
    refs: ["guide", "catalog"],
  },
  {
    name: "Dunner", group: "scales", model: ["Dominant im Züchtermodell", "Dominant in breeder model"],
    look: ["Die Schuppen können in verschiedene Richtungen zeigen. Das fällt besonders am Bart und auf dem Rücken auf. Die Zeichnung wirkt oft unregelmäßiger und stärker in Flecken aufgelöst.",
      "Scales may point in different directions, particularly on the beard and back. The pattern often looks more irregular and broken into spots."],
    genetics: ["Eine Kopie reicht im Modell für eine sichtbare Ausprägung. Wie rau die Schuppen wirken, sagt wenig über die Kopienzahl aus. Ohne entsprechende Abstammungsdaten bleibt diese Angabe unsicher.",
      "One copy is sufficient for expression in the model. Roughness is a poor guide to copy number. Without suitable pedigree information the copy count remains uncertain."],
    example: ["Dunner mit einer Kopie × frei ergibt 50 % Dunner. Zwei Kopien × frei ergäben im Modell 100 %. Vergleiche beide Szenarien bei unsicherer Kopienzahl.",
      "A one-copy Dunner × clear gives 50% Dunner. Two copies × clear would give 100% in the model. Compare both scenarios when copy number is uncertain."],
    refs: ["appearance", "catalog"],
  },
  {
    name: "Genetic Stripe", group: "pigment", model: pattern,
    look: ["Zwei Längsstreifen verlaufen beidseits der Wirbelsäule vom Nacken in Richtung Schwanz. Achte darauf, ob sie durchgehend sind oder nur aus einer Reihe heller Flecken bestehen.",
      "Two longitudinal stripes run on either side of the spine from the neck towards the tail. Look for continuous lines versus rows of pale spots."],
    genetics: ["Die Kataloge und Züchterbeschreibungen sind uneinheitlich. Ein einfacher dominanter Erbgang ist für diese Bezeichnung nicht gesichert. Eine sichtbare Linie ist kein Nachweis einer bestimmten Genkopie.",
      "Catalogues and breeder descriptions differ. Simple dominant inheritance is uncertain for this label. A visible stripe does not establish a particular allele."],
    example: ["Wenn im Stammbaum Genetic Stripe und Unbroken Lines dasselbe Muster beschreiben, gib es nur einmal ein. Die Prozentwerte zeigen ein hypothetisches Szenario.",
      "If Genetic Stripe and Unbroken Lines refer to the same marking in a pedigree, enter it only once. The percentages illustrate a hypothetical scenario."],
    refs: ["catalog", "stripes"],
  },
  {
    name: "Unbroken Lines", group: "pigment", model: pattern,
    look: ["Der Name betont möglichst durchgehende Rückenlinien. Bei der Dokumentation helfen Fotos von oben, auf denen auch Nacken und Schwanzansatz zu sehen sind.",
      "The name emphasises uninterrupted dorsal lines. Overhead photographs including the neck and tail base are useful for documentation."],
    genetics: ["MorphMarket führt einen eigenen Eintrag. Andere Beschreibungen verwenden den Namen als Synonym für Genetic Stripe. Zwei Handelsnamen belegen keine zwei unabhängig vererbten Genorte.",
      "MorphMarket lists a separate entry. Other descriptions use the name as a synonym for Genetic Stripe. Two trade names do not establish two independent loci."],
    example: ["Kläre, was mit der Bezeichnung in dieser Familie gemeint ist. Bei unklarer Zuordnung wähle „Unbekannt“ und vermerke den Wortlaut als eigene Bezeichnung.",
      "Check what the label means in this family. If the assignment is unclear, choose “Unknown” and record the original wording as a custom label."],
    refs: ["catalog", "stripes"],
  },
  {
    name: "Hypo Trans", group: "combos", model: combo,
    look: ["Reduzierte dunkle Pigmentierung und durchscheinende Haut treten gemeinsam auf. Helle Krallen und dunkle Augen können zusammen vorkommen. Eine bestimmte Grundfarbe ist damit nicht festgelegt.",
      "Reduced dark pigmentation and translucent skin occur together. Clear claws and dark eyes may coexist. The combination does not specify a base colour."],
    genetics: ["Hypo und Translucent werden jeweils mit zwei Kopien gerechnet. Ein Double Het trägt dagegen nur je eine Kopie. Die beiden Bezeichnungen führen deshalb zu anderen Ergebnissen.",
      "Hypo and Translucent each have two copies in this combination. A Double Het carries only one copy of each, so the two labels produce different results."],
    example: ["Hypo Trans × Double Het ergibt jeweils 25 % Hypo Trans, Hypo Het Trans, Trans Het Hypo und Double Het. Alle Jungtiere erhalten beide Varianten mindestens einmal.",
      "Hypo Trans × Double Het gives 25% each of Hypo Trans, Hypo Het Trans, Trans Het Hypo and Double Het. All offspring inherit at least one copy of both variants."],
    refs: ["guide", "catalog"],
  },
  {
    name: "Wero", group: "combos", model: combo,
    look: ["Wero bezeichnet die Kombination aus Zero und Witblits. Die Tiere können sehr hell und zeichnungslos erscheinen. Ein weißes Tier lässt sich anhand seiner Farbe allein nicht als Wero einordnen.",
      "Wero combines Zero and Witblits. These dragons can look very pale and patternless. White colour alone cannot establish a Wero genotype."],
    genetics: ["Im Modell müssen an beiden Genorten je zwei Variantenkopien vorhanden sein. Die Schnellauswahl setzt deshalb Zero und Witblits gleichzeitig auf sichtbar.",
      "The model requires two variant copies at each locus. Quick add therefore sets both Zero and Witblits to visual."],
    example: ["Bei zwei Doppelträgern beträgt die Einzelchance für jedes Merkmal ¼. Bei unabhängiger Vererbung ergibt ¼ × ¼ eine Wero-Chance von 1/16 oder 6,25 % pro Jungtier.",
      "With two double carriers, each trait has a ¼ chance of expression. Assuming independence, ¼ × ¼ gives a Wero probability of 1/16 or 6.25% per offspring."],
    refs: ["guide", "appearance"],
  },
  {
    name: "Microscale", group: "combos", model: combo,
    look: ["Dieser Name wird für besonders fein beschuppte Tiere verwendet. Auch ein einzelner Leatherback mit sehr flachen Schuppen kann unter dieser Bezeichnung angeboten werden.",
      "The term is used for particularly fine scales. A Leatherback with very flat scales may also be sold under this name."],
    genetics: ["Der Rechner verwendet die engere Definition mit einer Kopie Leatherback und zwei Kopien Recessive Leatherback. Ein Handelsname allein reicht für diese Eingabe nicht aus.",
      "The calculator uses the narrower definition of one Leatherback copy and two Recessive Leatherback copies. A trade label alone is insufficient to make this entry."],
    example: ["Microscale × frei an beiden Genorten ergibt im Modell 50 % Leatherback und 50 % normal beschuppte Tiere. Alle sind Träger der rezessiven Variante.",
      "Microscale × clear at both loci gives 50% Leatherback and 50% normally scaled animals in the model. All carry the recessive variant."],
    refs: ["guide"],
  },
  {
    name: "Normal", group: "pigment", model: ["Wildtyp · Vergleichsform", "Wild type · reference"],
    look: ["Normal beschuppte Tiere können sehr unterschiedliche Braun-, Sand- und Grautöne sowie deutliche Querzeichnungen zeigen. Tageszeit und Wärme beeinflussen die sichtbare Färbung.",
      "Normally scaled dragons can show a range of brown, sandy and grey tones with distinct cross markings. Time of day and temperature influence visible colour."],
    genetics: ["Ein äußerlich unauffälliges Tier kann mehrere rezessive Varianten tragen. Im Rechner löscht „Normal“ alle Einträge des betreffenden Elternteils und setzt die Merkmale auf frei.",
      "A typical-looking dragon may carry several recessive variants. In the calculator, “Normal” clears that parent’s entries and assumes no copies of the listed variants."],
    example: ["Wenn die Herkunft unbekannt ist, verwende für ungeklärte Merkmale „Unbekannt“. Ein Foto kann einen Träger weder nachweisen noch ausschließen.",
      "When ancestry is unknown, select “Unknown” for unresolved traits. A photograph can neither establish nor rule out carrier status."],
    refs: ["colour", "catalog"],
  },
]

// Trade labels are intentionally qualitative, even when a name sounds genetic.
const descriptions: Record<typeof lines[number], Text> = {
  Paradox: ["Unregelmäßige Farbinseln oder Sprenkel unterbrechen die übrige Zeichnung. Aus Anzahl und Lage der Flecken lässt sich keine verlässliche Quote für Nachkommen ableiten.", "Irregular patches or speckles break up the background pattern. Their number and position cannot predict reliable offspring odds."],
  "Red Monster": ["Zuchtbezeichnung für intensiv rote Linien. Prozentangaben in Anzeigen können die behauptete Abstammung beschreiben. 50 % Red Monster ist keine 50-prozentige Chance auf ein rotes Jungtier.", "A breeding label for intense red lines. Percentages in listings may refer to claimed ancestry. 50% Red Monster does not mean a 50% chance of red offspring."],
  Red: ["Sammelbegriff für Tiere mit roten Farbbereichen. Notiere, ob das Rot am Kopf, an den Flanken oder über den ganzen Rücken verteilt ist.", "An umbrella term for animals with red areas. Record whether red occurs on the head, flanks or across the back."],
  "Blood Red": ["Bezeichnung für tiefes, oft dunkel wirkendes Rot. Es gibt keinen einheitlichen Grenzwert, der Blood Red von anderen roten Linien trennt.", "A label for deep, often dark red. There is no universal threshold separating Blood Red from other red lines."],
  "High Red": ["Beschreibt meist einen großen Rotanteil. Die Bezeichnung sagt wenig darüber aus, ob dunkle Pigmente reduziert sind. Hypo muss separat beurteilt werden.", "Usually describes extensive red colour. It says little about reduction of dark pigments. Assess Hypo separately."],
  Sandfire: ["Linienname für warm gefärbte Bartagamen. Orange oder rote Farbe allein belegt die Zugehörigkeit zur ursprünglichen Linie nicht.", "A line name associated with warm colours. Orange or red appearance alone cannot confirm descent from the original line."],
  Citrus: ["Zitronengelbe bis goldene Färbung. Bei Citrus Hypo wird nur Hypo als rezessives Merkmal berechnet. Die Gelbintensität bleibt offen.", "Lemon-yellow to golden colour. In Citrus Hypo only Hypo is calculated as a recessive trait. Yellow intensity remains unpredictable."],
  "Yellow/Citrus": ["Breite Farbkategorie für gelbe Tiere. Wenn ein Stammbaum nur Yellow nennt, lässt sich daraus keine bestimmte Citrus-Abstammung ableiten.", "A broad category for yellow animals. A pedigree saying only Yellow does not establish a particular Citrus ancestry."],
  Sunburst: ["Handelsname für leuchtende Gelb- und Orangetöne. Achte beim Vergleich darauf, ob der Farbverlauf vom Kopf zum Schwanz auch bei neutralem Licht sichtbar bleibt.", "A trade name for vivid yellow and orange tones. Check whether a head-to-tail colour gradient remains apparent in neutral light."],
  Orange: ["Orange Grundfarbe oder einzelne orange Bereiche. Dunkle Zeichnung, Beschuppung und das Ausmaß der Färbung können unabhängig voneinander verschieden wirken.", "Orange base colour or individual orange areas. Pattern contrast, scalation and colour coverage may all vary."],
  Tangerine: ["Beschreibt meist ein kräftiges Mandarinenorange. Der Übergang zu Orange oder Sunburst ist fließend und hängt vom Sprachgebrauch der Zucht ab.", "Usually describes a rich tangerine orange. The boundary with Orange or Sunburst varies among breeders."],
  Blue: ["Bläuliche Bereiche können lokal begrenzt sein. Unterscheide blaue Flankenzeichnung von einem bläulich durchscheinenden Bauch bei jungen Trans-Tieren.", "Blue tones may be localised. Distinguish blue flank markings from the bluish translucent belly of a young Trans dragon."],
  "Purple/Blue": ["Fasst violett oder blau wirkende Farbakzente zusammen. Lichtquelle und Weißabgleich können diese Nuancen auf Fotos stark verändern.", "Groups purple or blue accents. Lighting and white balance can substantially alter these tones in photographs."],
  "Blue Bar": ["Blaugraue Querbänder an den Flanken. Die Richtung der Bänder hilft bei der Abgrenzung von den längs verlaufenden Linien bei Genetic Stripe.", "Blue-grey crossbars on the flanks. Their orientation helps distinguish them from the lengthwise lines called Genetic Stripe."],
  "Brown/Tan/Sand": ["Sammelbezeichnung für braune bis sandfarbene Grundtöne. Auch ein wildfarbenes Tier kann verdeckte rezessive Varianten tragen.", "A broad label for brown to sandy base colours. A wild-coloured animal can carry hidden recessive variants."],
  Tan: ["Helles Braun oder Beige. Bei blassen Tieren prüfe zusätzlich, ob eine Rückenzeichnung vorhanden ist, bevor du über Witblits nachdenkst.", "Light brown or beige. In pale animals check for dorsal markings before considering Witblits."],
  White: ["Weiß beschreibt den Farbeindruck. Helle Zero-, Hypo-Zero- und Wero-Tiere können ähnlich aussehen, haben aber unterschiedliche genetische Voraussetzungen.", "White describes appearance. Pale Zero, Hypo Zero and Wero dragons can look similar despite different genetics."],
  Snow: ["Uneinheitlicher Name für sehr helle Tiere. Frage, welche Einzelmerkmale der Anbieter unter Snow zusammenfasst, bevor du eine Kombination einträgst.", "An inconsistent label for very pale animals. Ask which individual traits a breeder means by Snow before entering a combination."],
  Leucistic: ["Leuzismus bezeichnet einen Pigmentverlust. Bei Bartagamen wird der Ausdruck auch für sehr helle Tiere verwendet. Ein helles Zero belegt keinen Leuzismus.", "Leucism refers to loss of pigmentation. In dragons the label is also applied to very pale animals. A pale Zero does not establish leucism."],
  Tiger: ["Kontrastreiche Querstreifen oder Bänder erinnern an eine Tigerzeichnung. Beschreibe Breite, Abstand und Verlauf der Bänder getrennt von der Grundfarbe.", "Contrasting cross stripes or bands recall a tiger pattern. Document their width, spacing and direction separately from the base colour."],
  Pied: ["Bezeichnung für deutlich voneinander abgegrenzte helle und farbige Flächen. Das Wort Pied belegt bei dieser Art keinen bestimmten rezessiven Erbgang.", "A label for sharply separated pale and coloured areas. The word Pied does not establish a specific recessive inheritance pattern in this species."],
  Silverback: ["Historischer Zuchtname für silbrig und zeichnungsarm wirkende Tiere. Die Abgrenzung zu Zero ist ohne dokumentierte Linie unsicher.", "A historical breeding label for silvery dragons with reduced markings. Distinguishing it from Zero is uncertain without lineage records."],
  "German Giant": ["Bezeichnung für eine auf Größe selektierte Linie. Vergleiche ausgewachsene Tiere anhand der Kopf-Rumpf-Länge. Ein hohes Gewicht allein kann auch den Ernährungszustand widerspiegeln.", "A label for a line selected for size. Compare adult snout-to-vent lengths. High weight alone can also reflect body condition."],
  Coral: ["Korallfarbene Bereiche zwischen Rosa und Orange. Notiere die Verteilung und beurteile die Farbe verschiedener Altersstufen unter vergleichbaren Bedingungen.", "Coral tones between pink and orange. Record their distribution and compare colours at different ages under similar conditions."],
  Rainbow: ["Handelsbezeichnung für mehrere auffällige Farbtöne am selben Tier. Die einzelnen Farben und ihre Position sind aussagekräftiger als der Sammelname.", "A trade name for several conspicuous colours on one animal. Individual colours and their locations are more informative than the label."],
  Lemon: ["Ein heller Zitronenton, häufig im Umfeld gelber Linien verwendet. Lemon und Citrus können sich in der Beschreibung überschneiden.", "A light lemon shade often used for yellow lines. Lemon and Citrus descriptions may overlap."],
  "High Pink": ["Bezeichnet auffällige rosafarbene Anteile. Vergleiche unretuschierte Aufnahmen bei ähnlicher Beleuchtung und unterschiedlichen Häutungsphasen.", "Describes prominent pink areas. Compare unedited photographs under similar lighting and at different stages of shedding."],
  Albino: ["Albinismus betrifft die Bildung von Melanin. Weiße Haut oder helle Krallen allein reichen für diese Diagnose nicht aus. Das Modell weist dieser Bezeichnung keine eigenständige Mutation zu.", "Albinism affects melanin production. White skin or pale claws alone cannot establish this diagnosis. This model does not assign a specific mutation to the label."],
}

const labels = lines.map((name): Profile => ({
  name, group: "labels", model: unmodelled, look: descriptions[name],
  genetics: ["Für diese Bezeichnung ist im Rechner kein eigener Genort hinterlegt. Trage die Angabe unter „Farben, Linien & Sonderformen“ ein. Dokumentierte Einzelmerkmale kannst du zusätzlich auswählen.",
    "This calculator assigns no separate locus to this label. Record it under “Colours, lines & other forms” and select any documented single traits separately."],
  example: ["Halte den genauen Namen aus dem Herkunftsnachweis fest. Bei unklarer Abstammung ist „Unbekannt“ für die betreffenden Genorte die passende Auswahl.",
    "Keep the exact name from the provenance record. Choose “Unknown” at the relevant loci if ancestry is unclear."],
  refs: ["catalog", "appearance"],
}))

export const profiles = [...main, ...labels]

export const basics = [
  ["Genotyp und Phänotyp", "Genotype and phenotype",
    "Der Genotyp beschreibt die genetische Ausstattung, der Phänotyp das beobachtbare Erscheinungsbild. Zwei ähnlich helle Tiere können zum Beispiel Zero oder Witblits sein. Umgekehrt kann ein Träger wie ein Tier ohne die Variante aussehen.",
    "Genotype describes genetic makeup and phenotype describes observable traits. Two similarly pale animals could be Zero or Witblits. A carrier can also resemble an animal with no copy of that variant."],
  ["Homozygot und heterozygot", "Homozygous and heterozygous",
    "Die Varianten eines Gens heißen Allele. Zwei gleiche Allele sind homozygot, zwei unterschiedliche heterozygot. HH und hh sind also beide homozygot. Bei einem rezessiven Merkmal nennt man Hh einen Träger oder Het.",
    "Variants of a gene are called alleles. Two identical alleles are homozygous and two different alleles are heterozygous. Both HH and hh are homozygous. For a recessive trait, Hh is called a carrier or het."],
  ["Dominant und unvollständig dominant", "Dominance and incomplete dominance",
    "Beim dominanten Modell reicht eine Kopie für die sichtbare Ausprägung. Bei unvollständiger Dominanz unterscheidet sich das Tier mit einer Kopie von beiden homozygoten Formen. Ein Beispiel ist die Reihe Normal, Leatherback und Silkback.",
    "In the dominant model a single copy produces the visible trait. With incomplete dominance the one-copy form differs from both homozygotes. Normal, Leatherback and Silkback illustrate this distinction."],
  ["Verdeckte Zeichnung und Genkopplung", "Masking and linkage",
    "Ein Merkmal kann ein anderes optisch verdecken. Eine Rückenlinie ist auf einem zeichnungslosen Tier schwer zu erkennen. Genkopplung betrifft dagegen die Weitergabe. Nahe beieinanderliegende Genorte können gemeinsam vererbt werden. Der Rechner behandelt die ausgewählten Genorte vereinfachend als unabhängig.",
    "One trait may mask another. A dorsal stripe can be hard to detect on a patternless animal. Linkage concerns transmission. Nearby loci may be inherited together. The calculator simplifies this by treating selected loci as independent."],
  ["Einen Zuchtnamen lesen", "Reading a breeder label",
    "„Citrus Hypo Leatherback 50 % poss. het Trans“ enthält vier Angaben. Citrus beschreibt die Farbe, Hypo zwei rezessive Kopien und Leatherback eine Kopie der Schuppenvariante. Für Trans ist der Trägerstatus unsicher. Ein bestätigter Träger würde die Variante bei jeder Weitergabe mit 50 % Wahrscheinlichkeit vererben. Hier ergibt das vorab ½ × ½ = 25 %.",
    "“Citrus Hypo Leatherback 50% poss. het Trans” contains four claims. Citrus describes colour, Hypo indicates two recessive copies and Leatherback one scale variant copy. Trans carrier status is uncertain. A confirmed carrier would transmit the allele half the time, giving an initial transmission chance of ½ × ½ = 25% here."],
  ["Polygene Merkmale und Zuchtlinien", "Polygenic traits and breeding lines",
    "Wenn mehrere Gene zu einem Merkmal beitragen, spricht man von polygener Vererbung. Züchter können über Generationen eine bestimmte Farbwirkung auswählen. Ein Linienname wie Red Monster verrät aber weder die Zahl der beteiligten Gene noch die spätere Farbintensität eines Jungtiers.",
    "A trait influenced by several genes is polygenic. Breeders can select for a particular colour over generations. A line name such as Red Monster does not tell us how many genes contribute or how intense an offspring’s colour will become."],
  ["Farbwechsel oder erbliche Farbe?", "Colour change or inherited colour?",
    "Bei Bartagamen kann sich der Rücken je nach Temperatur aufhellen oder verdunkeln. Der Bart kann bei sozialen Signalen dunkel werden. Vergleiche deshalb Fotos desselben Tieres bei ähnlichem Licht und ähnlicher Körpertemperatur. Ein dunkler Bart ist kein Beleg für eine dunkle Zuchtlinie.",
    "A dragon’s back can lighten or darken with temperature. The beard can darken during social signalling. Compare photos of the same animal under similar lighting and at a similar body temperature. A dark beard does not establish a dark colour lineage."],
  ["Was bedeutet 25 % pro Ei?", "What does 25% per egg mean?",
    "Bei zwei bestätigten Het-Hypo-Eltern beträgt die Chance auf mindestens ein sichtbares Hypo unter vier unabhängigen Nachkommen rund 68 %. Rechne zuerst die Gegenwahrscheinlichkeit aus. Viermal kein sichtbares Hypo ergibt ¾ × ¾ × ¾ × ¾ ≈ 32 %. Ein kleines Gelege ohne Hypo schließt den Trägerstatus also nicht aus.",
    "With two confirmed Het Hypo parents, the chance of at least one visual Hypo among four independent offspring is about 68%. First compute the opposite outcome. Four non-visual offspring have probability ¾ × ¾ × ¾ × ¾ ≈ 32%. A small clutch without Hypo therefore does not rule out carrier status."],
  ["Was ein Stammbaum verrät", "What a pedigree can tell you",
    "Halte Elterntiere, Schlupfjahr, Züchterangaben und die Grundlage jeder Zuordnung getrennt fest. Ist ein Elternteil für eine rezessive Variante homozygot, erhält jedes Jungtier eine Kopie. Ob es eine zweite erhält, hängt vom anderen Elternteil ab. Ein leeres Feld im Herkunftsnachweis bedeutet unbekannt.",
    "Record parent identities, hatch year, breeder labels and the evidence for each assignment separately. A parent homozygous for a recessive variant passes one copy to every offspring. The other parent determines whether a second copy is inherited. A blank pedigree field means unknown."],
]
