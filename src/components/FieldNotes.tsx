import { useLanguage } from "@/i18n/language-provider"
import { useState } from "react"
import { Plus, Search } from "lucide-react"

const sources = {
  museum: ["Australian Museum", "https://australian.museum/learn/animals/reptiles/central-bearded-dragon/"],
  food: ["VCA · Feeding", "https://vcahospitals.com/all-pets-hospital/know-your-pet/bearded-dragons-feeding"],
  housing: ["VCA · Housing", "https://vcahospitals.com/know-your-pet/bearded-dragons-housing"],
  vet: ["VCA · Diseases", "https://vcahospitals.com/know-your-pet/bearded-dragons-diseases"],
  rest: ["VCA · Brumation", "https://vcahospitals.com/know-your-pet/brumation-in-bearded-dragons"],
  hygiene: ["CDC · Reptiles", "https://www.cdc.gov/healthy-pets/about/reptiles-and-amphibians.html"],
  welfare: ["Deutscher Tierschutzbund (PDF)", "https://www.tierschutzbund.de/fileadmin/Seiten/tierschutzbund.de/Downloads/Steckbriefe_Infos/Steckbrief_Bartagame_DTSchB.pdf"],
  genetics: ["Holleley et al. · Nature", "https://www.nature.com/articles/nature14574"],
  colour: ["Smith et al. · The American Naturalist", "https://doi.org/10.1086/688765"],
  law: ["§ 2 TierSchG", "https://www.gesetze-im-internet.de/tierschg/__2.html"],
} as const

type Note = [keyof typeof sources, string, string, string, string]

const chapters = {
  habitat: [
    ["museum", "Warum sitzen Bartagamen auf Zaunpfählen?",
      "Ein erhöhter Platz bietet freie Sicht. Von einem Ast oder Pfahl aus kann eine Bartagame Bewegungen am Boden verfolgen und ist für Artgenossen gut sichtbar. Je nach Sonnenstand liegt derselbe Ast morgens in der Sonne und mittags im Schatten. Wer ein Tier mehrfach beobachtet, sollte deshalb auch Uhrzeit und Schattenwurf festhalten.",
      "Why do dragons perch on fence posts?",
      "A raised perch gives a dragon a clear view of movement on the ground and makes it visible to other dragons. The same branch can be sunny in the morning and shaded by noon. When observing a dragon over several visits, record the time and where the shadows fall."],
    ["colour", "Was verrät die Rückenfarbe?",
      "Ein dunkler Rücken kann mehr Sonnenstrahlung aufnehmen. Im Freiland spielt auch die Farbe des Untergrunds eine Rolle. Forschende verglichen deshalb die Farbe einzelner Tiere mit der Umgebung und den Temperaturbedingungen. Für eigene Beobachtungen lohnt es sich, Rücken und Bart getrennt zu beschreiben und Fotos bei ähnlichem Licht zu vergleichen.",
      "What does back colour reveal?",
      "A dark back can absorb more solar radiation. In the wild, the colour of the background matters too. Researchers compared individual dragons with their surroundings and local thermal conditions. For your own observations, describe the back and beard separately and compare photographs taken in similar light."],
    ["museum", "Wie sieht ein sicherer Rückzugsort aus?",
      "Im offenen Gelände droht Gefahr aus der Luft und vom Boden. Greifvögel, Warane und Schlangen gehören zu den Fressfeinden. Schon ein kurzer Weg vom Sonnenplatz in dichtes Gebüsch verändert die Deckung. Im Terrarium lässt sich dieses Prinzip mit einer Korkröhre neben einer offenen Fläche umsetzen. Der Zugang sollte aus mehreren Richtungen frei bleiben.",
      "What makes a useful refuge?",
      "Predators include birds of prey, monitors and snakes. A short move from a sunny perch into dense vegetation changes how exposed a dragon is. In an enclosure, an open area beside a cork tunnel gives a similar choice. Keep the approaches clear so the animal can get under cover easily."],
  ],
  diet: [
    ["food", "Wie stelle ich eine abwechslungsreiche Schale zusammen?",
      "Beginne etwa mit Endivie und Löwenzahnblättern. Schneide das Grün passend zur Maulgröße und mische etwas geraspelten Kürbis darunter. Bei der nächsten Mahlzeit kannst du eine Blattart durch Senfblätter ersetzen. So erkennst du, was das Tier tatsächlich frisst. Wasche die Pflanzen gründlich und verwende nur sicher bestimmte, unbelastete Arten.",
      "How do I build a varied bowl?",
      "Start with endive and dandelion leaves, cut to a manageable size, and mix in a little grated squash. At the next meal, try replacing one leaf with mustard greens. Changing one ingredient at a time helps you see what the dragon actually eats. Wash produce well and use only positively identified, uncontaminated plants."],
    ["food", "Was bedeutet Gut-Loading?",
      "Auch der Darminhalt eines Futterinsekts landet in der Mahlzeit. Versorge Grillen oder Schaben vor dem Verfüttern mit geeignetem, nährstoffreichem Futter. Entferne verdorbene Reste aus der Futtertierbox. Beim Bestäuben haftet zusätzlich Mineralpulver außen am Insekt. Beide Schritte erfüllen unterschiedliche Aufgaben. Prüfe bei Kombipräparaten, ob sie bereits Vitamin D₃ enthalten.",
      "What is gut loading?",
      "A dragon also eats what is inside its prey. Give crickets or roaches a suitable nutrient-rich diet before offering them, and remove spoiled food from their container. Dusting adds mineral powder to the outside of the insect. These steps serve different purposes. Check combination supplements for vitamin D₃ before adding a second product."],
    ["food", "Wie erkenne ich, ob der Futterplan passt?",
      "Notiere getrennt, wie viel Grünfutter und wie viele Insekten angeboten wurden und was übrig blieb. Wiege das Tier unter vergleichbaren Bedingungen und beobachte den Verlauf über mehrere Wochen. Wachstum, Aktivität und Körperzustand gehören zusammen. Bei Gewichtsverlust oder anhaltender Futterverweigerung sollte eine reptilienkundige Praxis die Ursache klären.",
      "How can I review a feeding plan?",
      "Record greens and insects separately, including what was offered and what was left. Weigh the dragon under similar conditions and look at the trend over several weeks alongside growth, activity and body condition. Ask a reptile vet to investigate weight loss or persistent refusal of food."],
  ],
  behavior: [
    ["museum", "Ist ein offenes Maul beim Sonnen normal?",
      "Eine Bartagame kann am Sonnenplatz das Maul öffnen und über die feuchten Schleimhäute Wärme abgeben. Beobachte, ob sie frei in den Schatten wechseln kann und das Maul dort wieder schließt. Angestrengte Atmung, Schleim oder ein dauerhaft geöffnetes Maul in Ruhe sind Warnzeichen. Bei Atemnot sofort den tierärztlichen Notdienst kontaktieren.",
      "Is an open mouth normal while basking?",
      "A basking dragon may open its mouth to lose heat through evaporation. Check that it can move into shade and whether its mouth closes there. Laboured breathing, mucus or persistent open-mouth breathing at rest are warning signs. Breathing distress needs emergency veterinary care."],
    ["museum", "Wie lese ich Kopfnicken und Winken?",
      "Achte auf Tempo, Abstand und die Reaktion des Gegenübers. Ein schnelles Nicken mit aufgestelltem, dunklem Bart wirkt anders als ein langsames Senken des Kopfes. Beim Winken hebt das Tier ein Vorderbein und führt es im Bogen. Notiere, was unmittelbar davor geschah, etwa eine Bewegung vor der Scheibe, und ob sich das Tier anschließend zurückzieht.",
      "How do I read head bobs and arm waves?",
      "Watch the speed, distance and response of the other animal. Rapid bobbing with a flared dark beard differs from a slow bow. A waving dragon raises a foreleg and moves it in an arc. Note what happened just before the display, such as movement outside the glass, and whether the dragon retreats afterwards."],
    ["rest", "Winterruhe oder Krankheit?",
      "Kürzere Tage können mit weniger Aktivität und längeren Aufenthalten im Versteck einhergehen. Auch Krankheiten können so beginnen. Vergleiche Gewicht, Kotabsatz und Aktivität mit früheren Aufzeichnungen und überprüfe Licht und Temperaturen. Lass das Tier vor einer geplanten Winterruhe untersuchen. Bei unerwarteter Schwäche oder Gewichtsverlust bitte zeitnah tierärztlichen Rat einholen.",
      "Brumation or illness?",
      "Shorter days may coincide with less activity and more time in a hide. Illness can start the same way. Compare weight, droppings and activity with earlier records and check the lighting and temperatures. Arrange a health assessment before planned brumation. Seek veterinary advice promptly for unexpected weakness or weight loss."],
  ],
  biology: [
    ["vet", "Wann ist schnelle Hilfe nötig?",
      "Bei Atemnot, Krampfanfällen, einem vermuteten Bruch oder plötzlicher Bewegungsunfähigkeit sofort eine Tierklinik anrufen. Nenne Tierart, Beginn und Verlauf der Beschwerden. Für den Transport eignet sich eine sichere, belüftete Box mit rutschfester Unterlage. Vermeide direkten Kontakt mit Wärmequellen und flöße dem Tier weder Wasser noch Futter ein.",
      "When is urgent help needed?",
      "Call an emergency clinic immediately for breathing distress, seizures, a suspected fracture or sudden inability to move. Give the species, when signs began and how they changed. Use a secure ventilated carrier with a non-slip lining. Avoid direct contact with heat sources and never force food or water into the mouth."],
    ["vet", "Wie hängen UVB, Vitamin D₃ und Knochen zusammen?",
      "UVB-Strahlung ermöglicht der Haut, Vitamin D₃ zu bilden. Der Körper benötigt es, um Kalzium aus der Nahrung aufzunehmen. Fehlt über längere Zeit verfügbares Kalzium, können Knochen an Stabilität verlieren. Zittern, ein veränderter Gang oder ein weicher Kiefer gehören in tierärztliche Hände. Bring Angaben zu Lampe, Abstand und Ergänzungsfutter mit.",
      "How are UVB, vitamin D₃ and bones connected?",
      "UVB allows the skin to produce vitamin D₃, which helps the body absorb dietary calcium. A prolonged shortage of available calcium can weaken bones. Tremors, changes in gait or a soft jaw need veterinary assessment. Bring details of the lamp, its distance from the animal and the supplements used."],
    ["genetics", "Welche Rolle spielt die Bruttemperatur?",
      "Bei dieser Art tragen Weibchen meist die Geschlechtschromosomen ZW und Männchen ZZ. Bei hohen Bruttemperaturen können sich auch Embryonen mit ZZ zu fortpflanzungsfähigen Weibchen entwickeln. Forschende wiesen solche Tiere sogar in freier Wildbahn nach. Eine Temperaturangabe allein erlaubt daher keine sichere Vorhersage für ein einzelnes Ei.",
      "What role does incubation temperature play?",
      "Females usually carry ZW sex chromosomes and males ZZ. At high incubation temperatures some ZZ embryos can develop into fertile females. Researchers have even documented these females in the wild. Incubation temperature alone cannot reliably predict the sex of an individual hatchling."],
  ],
  care: [
    ["housing", "Wie prüfe ich das Terrarium vor dem Einzug?",
      "Lass die Technik mehrere vollständige Tag-Nacht-Zyklen laufen. Miss morgens, mittags und kurz vor dem Ausschalten die Oberfläche des Sonnenplatzes und die Luft auf beiden Seiten. Ein Infrarotthermometer erfasst die Oberfläche, ein abgeschirmter Fühler die Luft. Prüfe auch das kühlste Versteck. Wiederhole die Messungen nach jedem Umbau und bei sommerlicher Raumwärme.",
      "How do I test the enclosure before arrival?",
      "Run the equipment through several full day and night cycles. In the morning, at midday and before lights out, check the basking surface and the air at both ends. An infrared thermometer reads the surface and a shielded probe measures air. Include the coolest hide. Repeat after layout changes and during hot weather."],
    ["housing", "Wo messe ich den Abstand zur UVB-Lampe?",
      "Entscheidend ist der Abstand zum Rücken am höchsten erreichbaren Punkt. Ein neuer Ast kann diesen Abstand stark verkürzen. Richte dich nach den Angaben für die konkrete Kombination aus Röhre, Reflektor und Gitter. Glas blockiert UVB. Plane am Sonnenplatz Licht und Wärme gemeinsam ein und lasse schattige Ausweichplätze frei.",
      "Where should I check UVB distance?",
      "Measure to the animal’s back at the highest accessible point. A new branch can shorten this distance considerably. Follow guidance for the exact lamp, reflector and mesh combination. Glass blocks UVB. Overlap light and heat at the basking site and keep shaded retreats available."],
    ["hygiene", "Wie reinige ich Schalen und Zubehör sicher?",
      "Auch gesund wirkende Reptilien können Salmonellen ausscheiden. Verwende eigene Bürsten und Behälter für das Terrarium. Reinige sie außerhalb der Küche, möglichst im Freien oder in einem separaten Ausguss. Säubere anschließend die benutzten Flächen. Wasche die Hände nach Kontakt mit Tier, Futter, Wasser oder Einrichtung gründlich mit Wasser und Seife.",
      "How should I clean bowls and equipment?",
      "Apparently healthy reptiles can carry Salmonella. Keep separate brushes and containers for enclosure equipment. Clean them away from the kitchen, preferably outdoors or in a utility sink. Clean the surfaces afterwards. Wash hands thoroughly with soap and water after touching the dragon, its food, water or furnishings."],
    ["welfare", "Wie plane ich Kletter- und Grabflächen?",
      "Stelle schwere Steine kippsicher auf einen tragfähigen Unterbau, bevor du grabfähigen Boden einfüllst. So kann das Tier sie nicht untergraben. Prüfe jeden Ast auf festen Sitz und plane breite Auf- und Abstiege. Lass zwischen den Einrichtungsgegenständen eine zusammenhängende Lauffläche und kontrolliere, ob das Tier auch im Versteck bequem wenden kann.",
      "How do I plan climbing and digging areas?",
      "Secure heavy rocks on a stable base before adding diggable substrate so the animal cannot undermine them. Test every branch for movement and provide broad routes up and down. Preserve a connected stretch of open floor between furnishings and check that the dragon has room to turn inside its hide."],
    ["law", "Was sollte vor der Anschaffung geklärt sein?",
      "§ 2 des deutschen Tierschutzgesetzes verlangt angemessene Ernährung und Pflege, eine verhaltensgerechte Unterbringung und die nötigen Kenntnisse. Plane neben dem Kaufpreis auch Strom, Ersatzlampen und tierärztliche Versorgung ein. Hinterlege bei der Urlaubsvertretung einen Tagesplan mit Messpunkten, Futter und der Nummer einer reptilienkundigen Praxis.",
      "What should I arrange before getting a dragon?",
      "Section 2 of Germany’s Animal Welfare Act requires appropriate feeding, care, accommodation and knowledge. Budget for electricity, replacement lamps and veterinary care alongside the initial purchase. Leave a daily plan for a holiday carer covering measurement points, food and contact details for a reptile vet."],
  ],
} satisfies Record<string, Note[]>

export function NoteSearch() {
  const { isDe } = useLanguage()
  const [query, setQuery] = useState("")
  const term = query.trim().toLowerCase()
  const results = term ? Object.values(chapters).flat().filter(([, de, bodyDe, en, bodyEn]) =>
    (isDe ? de + " " + bodyDe : en + " " + bodyEn).toLowerCase().includes(term)
  ) : []
  return (
    <div role="search" className="mb-8">
      <label className="flex items-center gap-3 px-5 rounded-full border border-foreground/30 max-w-xl focus-within:ring-2 focus-within:ring-accent">
        <Search aria-hidden="true" size={18} className="text-muted-foreground shrink-0" />
        <input type="search" className="w-full min-w-0 bg-transparent py-3 outline-none text-base text-foreground"
          aria-label={isDe ? "Praxisfragen durchsuchen" : "Search practical questions"}
          placeholder={isDe ? "Praxisfragen durchsuchen …" : "Search practical questions …"}
          value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <div role="status" className="text-body-sm text-muted-foreground mt-2">
        {term && (isDe ? `${results.length} Treffer in allen Kapiteln` : `${results.length} results across all chapters`)}
      </div>
      {term && <button type="button" className="text-body-sm underline underline-offset-4" onClick={() => setQuery("")}>
        {isDe ? "Suche zurücksetzen" : "Clear search"}
      </button>}
      {results.length > 0 && <NoteList notes={results} />}
    </div>
  )
}

export function FieldNotes({ chapter }: { chapter: keyof typeof chapters }) {
  return <NoteList notes={chapters[chapter]} />
}

function NoteList({ notes }: { notes: Note[] }) {
  const { isDe } = useLanguage()
  return (
    <div className="my-10 border-b border-border">
      <h3 className="folio-kicker mb-4">{isDe ? "Fragen aus der Praxis" : "Practical questions"}</h3>
      {notes.map(([source, de, bodyDe, en, bodyEn]) => (
        <details key={de} className="group border-t border-border">
          <summary className="flex items-center justify-between gap-5 py-5 cursor-pointer font-serif text-heading-lg text-foreground focus-visible:outline-accent">
            {isDe ? de : en}
            <Plus aria-hidden="true" size={18} className="shrink-0 text-accent group-open:rotate-45" />
          </summary>
          <div className="max-w-[72ch] pb-6 text-body leading-relaxed">
            <p>{isDe ? bodyDe : bodyEn}</p>
            <a href={sources[source][1]} className="inline-block mt-3 text-body-sm underline underline-offset-4">
              {isDe ? "Quelle" : "Source"} · {sources[source][0]}
            </a>
          </div>
        </details>
      ))}
    </div>
  )
}
