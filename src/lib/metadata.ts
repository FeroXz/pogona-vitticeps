import { edition } from "./edition"
import { resolveRoute, type Chapter } from "./navigation"
import { base, chapterPath, origin, type Lang } from "./paths"

const summaries: Partial<Record<Chapter, [string, string]>> = {
  hero: ["Entdecke die Zentralbartagame im australischen Inland. Mit Futtercheck, Terrarienplanung, Morphenlexikon und Studien.", "Explore the central bearded dragon in the Australian interior. Includes a food checker, enclosure planner, morph guide and studies."],
  taxonomy: ["Systematik, Verbreitung, Größe und Temperaturbereiche der Zentralbartagame im Überblick.", "Classification, distribution, adult size and thermal gradients for central bearded dragons."],
  habitat: ["Wie Bartagamen im australischen Inland Schatten, Sonnenplätze und Verstecke nutzen. Mit Daten zu täglichen Wegstrecken.", "How dragons use shade, basking sites and refuges in inland Australia, including field data on daily movements."],
  biology: ["Bart, Augen, Zähne und Sinnesorgane der Zentralbartagame und die Entwicklung im Ei.", "Explore the beard, eyes, teeth and sensory organs of the central bearded dragon and its development inside the egg."],
  behavior: ["Kopfnicken, Winken und einen dunklen Bart im Kontext verstehen und zwei Verhaltensweisen vergleichen.", "Interpret head bobbing, arm waving and dark beards in context and compare two behaviors."],
  routine: ["Aktivität im Tagesverlauf beobachten und Veränderungen bei der eigenen Bartagame einordnen.", "Observe daily activity and understand changes in your bearded dragon’s routine."],
  diet: ["Pflanzen, Futterinsekten und ungeeignete Lebensmittel für Bartagamen durchsuchen und Hinweise zur Fütterung nachlesen.", "Search greens, feeder insects and unsuitable foods for bearded dragons and check feeding notes."],
  plants: ["Blattgrün und Kräuter für eine abwechslungsreiche Futterauswahl bei Bartagamen.", "Leafy greens and herbs for a varied bearded dragon diet."],
  insects: ["Futterinsekten für Bartagamen vergleichen und ihre Rolle im Speiseplan verstehen.", "Compare feeder insects and their roles in a bearded dragon’s diet."],
  "unsafe-plants": ["Welche Pflanzen und Lebensmittel Bartagamen meiden sollten und was bei Verdacht auf Vergiftung zu tun ist.", "Plants and foods to avoid and what to do if you suspect poisoning."],
  supplements: ["Wie Kalzium, UVB-Licht und Vitamin D₃ bei der Versorgung von Bartagamen zusammenwirken.", "How calcium, UVB exposure and vitamin D₃ work together in bearded dragon nutrition."],
  feeding: ["Ernährung von Jungtieren bis ins Alter und Studien zur Nahrung wild lebender Bartagamen.", "Feeding from juvenile to senior stages and research on the diet of wild bearded dragons."],
  care: ["Terrarienmaße, Belüftung, Kletterplätze und sichere Einrichtung für die Zentralbartagame.", "Enclosure dimensions, ventilation, climbing areas and safe furnishings for central bearded dragons."],
  lighting: ["UVB-Röhre, Wärmespot und Tageslicht im Terrarium planen und Beleuchtungszeiten verstehen.", "Plan UVB, basking lights and daylight cycles in a bearded dragon enclosure."],
  climate: ["Temperaturgefälle, Oberflächentemperatur und Luftfeuchtigkeit im Terrarium richtig messen.", "Measure the thermal gradient, surface temperature and humidity in a bearded dragon enclosure."],
  substrate: ["Bodengründe für das Bartagamenterrarium vergleichen und Risiken abwägen.", "Compare substrate options and risks for a bearded dragon enclosure."],
  brumation: ["Jahreskalender zur Winterruhe mit Vorbereitung, Kontrollen und Warnzeichen.", "Explore seasonal patterns, preparation, checks and warning signs during brumation."],
  standards: ["Haltungspraxis und Hinweise zum deutschen Tierschutzrecht für Bartagamenhalter.", "Practical husbandry guidance and German animal welfare information for bearded dragon keepers."],
  health: ["Warnzeichen bei Bartagamen nach Dringlichkeit einordnen und tierärztliche Hilfe vorbereiten.", "Review warning signs by urgency and prepare to contact a reptile vet."],
  emergency: ["Akute Warnzeichen, wichtige Angaben für die Tierklinik und sicherer Transport auf einer druckbaren Notfallkarte.", "Urgent signs, information for the vet and safe transport on a printable emergency card."],
  conditions: ["Häufige Erkrankungen, mögliche Ursachen, Symptome und Vorbeugung bei Bartagamen.", "Common conditions, possible causes, symptoms and prevention in bearded dragons."],
  arrival: ["Einzug und Quarantäne einer neuen Bartagame vorbereiten und die erste Woche planen.", "Prepare for a new bearded dragon, plan quarantine and organize the first week."],
  hygiene: ["Trinkwasser, Feuchtversteck und Reinigung im Terrarium mit einem Hygieneplan organisieren.", "Organize water, humid hides and enclosure cleaning with a hygiene schedule."],
  genetics: ["Vererbung von Bartagamenmerkmalen anhand von Elternprofilen und Beispielpaarungen berechnen.", "Calculate inheritance probabilities for bearded dragon traits using parent profiles and example pairings."],
  morphs: ["42 illustrierte Morphenprofile zu Zeichnung, Farbe und Beschuppung von Bartagamen vergleichen.", "Compare 42 illustrated bearded dragon morph profiles covering patterns, color and scales."],
  inheritance: ["Rezessive Vererbung mit einem interaktiven Punnett-Quadrat für Hypo nachvollziehen.", "Explore recessive inheritance with an interactive Punnett square for Hypo."],
  "morph-traits": ["Aussehen, genetisches Modell und Beispiele zweier Morphen direkt gegenüberstellen.", "Compare appearance, inheritance models and examples for two morphs side by side."],
  sexing: ["Hinweise zur Geschlechtsbestimmung, Grenzen bei Jungtieren und die Rolle der Bruttemperatur.", "Sexing clues, limitations in juveniles and the role of incubation temperature."],
  reproduction: ["Eiablage, Gelege, Embryonalentwicklung und Forschung zur Geschlechtsumkehr bei Bartagamen.", "Egg laying, clutches, embryonic development and research on sex reversal in bearded dragons."],
  "care-log": ["Tierprofile und Gewicht lokal dokumentieren, sichern und als Bericht für die Praxis ausdrucken.", "Keep local profiles and weight records, back up data and print a veterinary report."],
  planner: ["Grundfläche und Volumen berechnen und die Einrichtung in einer schematischen Draufsicht planen.", "Calculate floor area and volume and plan furnishings in a schematic top view."],
  sitter: ["Druckbarer Wochenplan für die Urlaubsvertretung mit Lichtzeiten, Fütterung und Notfallkontakten.", "Printable weekly sitter sheet with lights, feeding and emergency contacts."],
  tools: ["Checklisten für Kauf, Einzug und tägliche Haltung der Zentralbartagame abhaken und ausdrucken.", "Tick off and print checklists for purchase, arrival and daily care."],
  sources: ["Studien und Fachquellen zu Verhalten, Ernährung, Genetik, Haltung und Tiermedizin durchsuchen.", "Browse studies and references on behavior, nutrition, genetics, care and veterinary medicine."],
  notes: ["Forschungsnotizen und häufige Fragen aus allen Kapiteln des Bartagamen-Feldführers durchsuchen.", "Search research notes and practical questions across the bearded dragon field guide."],
  conservation: ["Schutzstatus, Gefährdungen und verantwortungsvolle Herkunft von Zentralbartagamen.", "Conservation status, threats and responsible sourcing of central bearded dragons."],
  glossary: ["Fachbegriffe rund um Bartagamen von Anatomie über Fütterung bis Genetik nachschlagen.", "Look up terms about bearded dragon anatomy, feeding, husbandry and genetics."],
  quiz: ["Teste dein Wissen über Bartagamen in acht Fragen mit Erklärungen zu den Antworten.", "Test your knowledge of bearded dragons with eight questions and explanations."],
  favorites: ["Deine favorisierten Morphen, Futtermittel und Kapitel auf einen Blick mit direktem Sprung.", "Your favorite morphs, foods and chapters at a glance with direct links."],
  compare: ["Zwei Futtermittel gegenüberstellen – Eignung, Rolle und Warnhinweise wie Oxalate, Fett oder Chitin.", "Compare two foods side by side – suitability, role and warnings such as oxalates, fat or chitin."],
  dashboard: ["Tierprofil mit Gewicht, Alter, Schlupfdatum und den letzten Protokoll-Einträgen auf einen Blick.", "Animal profile with weight, age, hatch date and recent log entries at a glance."],
  lampen: ["UVB-Röhre, Wärmespot und letzte Kotprobe verwalten – mit Erinnerungen an Lampenwechsel und Untersuchungen.", "Track UVB tube, heat lamp and last fecal exam – with reminders for replacements and checkups."],
}

export function metadata(chapter: Chapter, lang: Lang) {
  const id = chapter === "directory" ? "hero" : chapter
  const i = lang === "de" ? 0 : 1
  const { chapter: labels, page } = resolveRoute("#" + id)
  const title = id === "hero" ? (i ? "Central Bearded Dragon" : "Zentralbartagame") + " · Pogona vitticeps" :
    labels[i + 1] + " · " + (i ? "Bearded dragons" : "Bartagamen") + " | Pogona vitticeps"
  const description = summaries[id]![i]
  const url = origin + chapterPath(id, lang)
  const image = origin + base + "images/guide-preview.jpg"
  const schema = {
    "@context": "https://schema.org", "@graph": [
      { "@type": id === "hero" ? "WebSite" : page.id === "meine-tiere" || ["genetics", "quiz", "sources", "diet", "morph-traits"].includes(id) ? "WebPage" : "Article",
        name: title, headline: title, description, url, inLanguage: lang, image, dateModified: edition },
      { "@type": "BreadcrumbList", itemListElement: [...new Set(["hero", page.chapters[0][0], id] as Chapter[])].map((key, index) => ({
        "@type": "ListItem", position: index + 1, name: key === page.chapters[0][0] ? page[lang] : resolveRoute("#" + key).chapter[i + 1],
        item: origin + chapterPath(key, lang),
      })) },
    ],
  }
  return { title, description, url, image, schema }
}
