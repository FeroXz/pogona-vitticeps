import { useLanguage } from "@/i18n/language-provider"
import { useState } from "react"
import { Plus, Search } from "lucide-react"

import { sources } from "@/data/sources"
import { behaviors, responses } from "@/data/behavior"
import { limitedGreens, plantWarnings } from "@/data/diet"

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
    ["museum", "Wo in Australien lohnt sich die Suche?",
      "Das Verbreitungsgebiet zieht sich durch das trockene Binnenland Ostaustraliens. Dazu gehören das westliche New South Wales und die Riverina. Auf einer Karte des Atlas of Living Australia steht jeder Fundpunkt für eine gemeldete Beobachtung. Entlang gut erreichbarer Straßen können sich die Meldungen häufen, weil dort mehr Menschen unterwegs sind. Eine Lücke auf der Karte kann daher auch eine Beobachtungslücke sein.",
      "Where in Australia might you spot one?",
      "The range stretches across inland eastern Australia, including western New South Wales and the Riverina. Each point on an Atlas of Living Australia map represents a recorded observation. Roads may attract more reports simply because more observers travel there. A blank patch on the map can therefore reflect a gap in observation."],
    ["museum", "Wann sind Bartagamen im Freiland aktiv?",
      "In besonders heißen Wochen lohnt sich ein Blick am frühen Morgen und am späten Nachmittag. Am selben Ort kann zur Mittagszeit kaum ein Tier zu sehen sein. Auch im australischen Winter gibt es Ausnahmen. Das Australian Museum beschreibt ein Weibchen, das sich im August bei nur 15 °C Lufttemperatur sonnte. Der besonnte Untergrund kann sich deutlich stärker erwärmen als die Luft.",
      "When are wild dragons active?",
      "During the hottest weeks, look early in the morning and again late in the afternoon. The same location may appear deserted at noon. There are also exceptions in the Australian winter. The Australian Museum describes a female basking in August at an air temperature of just 15 °C. A sunlit surface can warm well above the surrounding air."],
    ["museum", "Wie trinkt eine Bartagame bei leichtem Regen?",
      "In einem Außengehege beobachtete man ein Tier, das den hinteren Körper anhob und den Kopf senkte. Regentropfen liefen über den Rücken zur Schnauze, wo es sie ableckte. Es hielt diese Position rund 20 bis 30 Minuten. Das ist eine einzelne dokumentierte Beobachtung. Im Terrarium können Bartagamen auch direkt aus einer flachen Schale trinken.",
      "How might a dragon drink in light rain?",
      "In an outdoor enclosure, one dragon raised its hindquarters and lowered its head. Rain ran along its back towards the snout, where the dragon licked up the drops. It held this posture for roughly 20 to 30 minutes. This was an observation of one individual. Captive dragons can also drink directly from a shallow dish."],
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
    ["museum", "Wie gelangt ein Insekt ins Maul?",
      "Auf den letzten Zentimetern der Jagd öffnet die Bartagame das Maul und streckt die Zunge blitzschnell vor. An deren klebriger Oberfläche bleibt die Beute haften. Die Zunge zieht sie zurück, dann übernehmen Kiefer und Zähne. Auch Blattstücke können so aufgenommen werden. In einer Zeitlupenaufnahme lässt sich gut erkennen, wann die Zunge das Futter berührt.",
      "How does a dragon catch an insect?",
      "In the last moments of a strike, the dragon opens its mouth and rapidly extends its tongue. Prey sticks to the tongue, which draws it back before the jaws and teeth take over. Dragons can pick up pieces of leaf in much the same way. Slow-motion footage makes it easier to see the instant the tongue touches the food."],
    ["food", "Warum sollte Spinat selten in die Futterschale?",
      "Spinat, Mangold und Rote-Bete-Blätter enthalten Oxalate. Diese können im Verdauungstrakt Kalzium binden, sodass weniger davon aufgenommen wird. Wechsle deshalb die Blattarten und verwende solche Blätter allenfalls gelegentlich. Wenn du eine fertige Salatmischung verwendest, prüfe die Zutaten. Mehrere verschiedenfarbige Blätter können von derselben Pflanzenart stammen.",
      "Why offer spinach only occasionally?",
      "Spinach, Swiss chard and beet greens contain oxalates. These can bind calcium in the digestive tract and reduce the amount absorbed. Rotate the greens and offer high-oxalate leaves sparingly. Check the ingredients in packaged salad mixes. Leaves of several colours can still come from the same plant species."],
    ["food", "Sind Blüten und Insekten aus dem Garten geeignet?",
      "Bei Blüten zählt neben der sicheren Bestimmung auch die Herkunft. Schnittblumen können mit Pflanzenschutzmitteln oder Zusätzen im Blumenwasser behandelt sein. Verwende nur geeignete Arten aus nachvollziehbar unbehandeltem Anbau. Bei wild gefangenen Insekten bleiben Art und Schadstoffbelastung oft unklar. Nimm Futtertiere aus kontrollierter Zucht. Leuchtkäfer können für Echsen tödlich sein.",
      "Can I feed flowers and insects from the garden?",
      "For flowers, both identification and origin matter. Cut flowers may have been treated with pesticides or additives in vase water. Use edible species from a known untreated source. Wild insects can be difficult to identify and may carry pesticide residues. Choose captive-bred feeders. Fireflies can be lethal to lizards."],
  ],
  behavior: [
    ["museum", "Warum faucht meine Bartagame beim Öffnen der Scheibe?",
      "Fauchen ist ein Abwehrlaut. Tritt einen Schritt zurück und lass das Tier selbst entscheiden, ob es sich zurückzieht. Achte beim nächsten Öffnen darauf, ob der Laut schon beim Schieben der Scheibe, beim Griff zur Futterschale oder erst bei direkter Annäherung entsteht. Provoziere die Reaktion nicht absichtlich. Atemgeräusche in Ruhe gehören tierärztlich abgeklärt.",
      "Why does my dragon hiss when I open the enclosure?",
      "Hissing is a defensive sound. Step back and allow the animal to retreat. Next time you open the enclosure, notice whether the sound occurs as the door slides, when you reach for the bowl or only as your hand approaches the dragon. Avoid deliberately provoking a response. Noisy breathing at rest needs veterinary assessment."],
    ["rspca", "Wie gewöhne ich die Bartagame an meine Anwesenheit?",
      "Beginne mit den normalen Pflegeschritten. Stelle die Schale ruhig ab und ziehe die Hand wieder zurück. Beobachte, ob das Tier seine vorherige Tätigkeit fortsetzt. Wenn es ausweicht, folge ihm nicht bis ins Versteck. Ein hilfreiches erstes Ziel ist, dass die Bartagame in deiner Gegenwart selbstständig frisst oder ihren Platz wechselt.",
      "How can I help a dragon get used to my presence?",
      "Start with ordinary care. Set down the bowl gently and withdraw your hand. See whether the dragon resumes its previous activity. If it moves away, avoid following it into its hide. A useful first goal is for the dragon to eat or move between perches voluntarily while you are nearby."],
    ["quarantine", "Wie dokumentiere ich auffälliges Verhalten für die Tierarztpraxis?",
      "Filme nach Möglichkeit aus etwas Abstand den ganzen Körper und die Umgebung. Ein Eintrag könnte so aussehen – um 10 Uhr kurz nach der Fütterung drei Minuten an der linken Scheibe gekratzt, dann selbstständig zur Wurzel gewechselt. Ergänze, seit wann das vorkommt, ob es häufiger wird und was sich an Licht, Wärme oder Einrichtung geändert hat. Bei einem Notfall hat der Anruf Vorrang.",
      "How should I document unusual behaviour for a vet?",
      "If possible, film the whole animal and its surroundings from a distance. An example entry might read “10 am, just after feeding, scratched the left pane for three minutes, then moved to the root unaided.” Add when it began, whether it is becoming more frequent and any changes to lighting, heat or furnishings. In an emergency, call first."],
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
    ["sleep", "Träumen Bartagamen im Schlaf?",
      "Bei schlafenden Bartagamen maßen Forschende abwechselnd langsame Hirnwellen und Phasen mit schnellen Augenbewegungen. Diese Muster erinnern an Tiefschlaf und REM-Schlaf bei Säugetieren. Ob Bartagamen dabei etwas erleben, das menschlichen Träumen ähnelt, bleibt offen. Einzelne Bewegungen der Augen oder Beine reichen nicht aus, um eine Schlafphase sicher zu bestimmen.",
      "Do bearded dragons dream?",
      "Researchers recording brain activity in sleeping dragons found alternating slow waves and phases with rapid eye movements. The patterns resemble slow-wave and REM sleep in mammals. Whether dragons experience anything like human dreams remains unknown. Occasional eye or leg movements alone cannot reliably identify a sleep stage."],
    ["intake", "Braucht eine Bartagame Gesellschaft?",
      "Einzeln gehaltene Bartagamen benötigen keinen Partner im Terrarium. Auch bei scheinbar friedlichen Tieren kann eines regelmäßig den besten Platz unter der Lampe oder den Zugang zum Futter besetzen. Achte darauf, welches Tier tatsächlich frisst und welches häufig ausweicht. Getrennte, vollständig ausgestattete Terrarien geben jedem Tier freien Zugang zu Wärme, Licht und Rückzugsmöglichkeiten.",
      "Does a dragon need company?",
      "A dragon can live alone without a companion in its enclosure. Even apparently peaceful animals may compete when one repeatedly occupies the best spot under the lamp or blocks access to food. Watch which dragon actually eats and which one gives way. Separate, fully equipped enclosures give each animal access to heat, light and shelter."],
    ["museum", "Woran erkenne ich, dass das Tier Abstand braucht?",
      "Eine Bartagame kann sich seitlich präsentieren, den Körper verbreitern, den Bart aufstellen und fauchen. Zusammen lassen diese Signale das Tier größer erscheinen. Beende die Annäherung und lass einen freien Weg ins Versteck. Beobachte aus der Entfernung, ob sich die Körperhaltung wieder entspannt. Ein Biss kann das Ende einer längeren Abwehrreaktion sein.",
      "How can I tell when a dragon wants space?",
      "A dragon may turn sideways, flatten its body, flare its beard and hiss. Together these displays make it appear larger. Stop approaching and leave a clear route to shelter. Watch from a distance to see whether its posture relaxes. A bite may come at the end of a longer defensive display."],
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
    ["museum", "Wie entsteht das Nest?",
      "Das Weibchen gräbt einen Gang, an dessen Ende die Eier in einer Kammer liegen. Nach der Ablage verschließt es den Zugang wieder mit Erde. In einem untersuchten Nest verlief der Gang sogar mit einem leichten Knick. Das Australian Museum nennt 11 bis 30 Eier pro Gelege. Ein Weibchen kann innerhalb einer Saison mehrfach Eier legen.",
      "How is a nest built?",
      "The female digs a tunnel ending in a chamber where she deposits the eggs. She then fills the entrance with soil. In one excavated nest, the tunnel even bent slightly before reaching the chamber. The Australian Museum reports 11 to 30 eggs per clutch. A female may lay several clutches in one season."],
    ["problems", "Wann besteht Verdacht auf Legenot?",
      "Vor der Eiablage können Weibchen weniger fressen und trotzdem aufmerksam und aktiv bleiben. Wird ein möglicherweise trächtiges Tier auffällig schwach, reagiert kaum oder presst wiederholt erfolglos, kann ein Notfall vorliegen. Kontaktiere sofort eine reptilienkundige Tierklinik. Drücke nicht auf den Bauch. Angaben zum Grabverhalten, zur letzten Eiablage und zum Beginn der Beschwerden helfen bei der Einschätzung.",
      "When might a female be egg-bound?",
      "A female may eat less before laying while remaining active and alert. Marked weakness, reduced responsiveness or repeated unsuccessful straining in a potentially gravid dragon can signal an emergency. Contact a reptile emergency clinic immediately. Avoid pressing on the abdomen. Report recent digging, the last clutch and when the changes began."],
    ["problems", "Was bedeutet eine feste Schwellung am Kiefer?",
      "Bei Reptilien kann der Inhalt eines Abszesses sehr fest sein. Auch ein harter Knoten kann daher zu einer Entzündung gehören. Von außen lässt sich die Ursache nicht sicher bestimmen. Lass eine neue Schwellung zeitnah untersuchen und versuche nicht, sie zu öffnen. Ein Foto mit Größenvergleich und Angaben dazu, ob das Tier noch normal kaut, helfen der Praxis.",
      "What could a firm lump on the jaw mean?",
      "An abscess in a reptile can contain very firm material, so even a hard lump may be associated with infection. Appearance alone cannot establish the cause. Arrange prompt veterinary assessment and do not try to open it. A photograph with a size reference and notes on whether the dragon can chew normally can help the vet."],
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
    ["quarantine", "Wie organisiere ich die Quarantäne eines Neuzugangs?",
      "Bereite vor dem Einzug ein separates Terrarium mit eigener Beleuchtung, Wärmeversorgung und Verstecken vor. Halte Schalen, Pinzetten und Reinigungsgeräte getrennt. Versorge den bisherigen Bestand zuerst und den Neuzugang zuletzt. Das Merck Veterinary Manual nennt für neue Reptilien drei bis sechs Monate als Orientierung. Stimme Dauer, Untersuchungen und das Ende der Quarantäne mit der behandelnden Praxis ab.",
      "How do I quarantine a new arrival?",
      "Prepare a separate enclosure with its own lighting, heating and hides before the animal arrives. Keep bowls, tongs and cleaning equipment separate. Care for established animals first and the newcomer last. The Merck Veterinary Manual gives three to six months as general guidance for new reptiles. Agree on the duration, testing and clearance with your reptile vet."],
    ["intake", "Was gehört zum ersten Tierarzttermin?",
      "Bring möglichst ein Foto des gesamten Terrariums, die Bezeichnung der UVB-Lampe und die gemessenen Temperaturen mit. Notiere, was das Tier bisher gefressen hat und welche Präparate es bekommt. Bei der Untersuchung werden unter anderem Gewicht, Körperzustand, Augen und Maul beurteilt. Frage vorab, ob die Praxis eine frische Kotprobe benötigt und wie du sie transportieren sollst.",
      "What should I take to the first vet visit?",
      "Bring a photo of the whole enclosure, the UVB lamp model and measured temperatures. Record the previous diet and all supplements. The examination typically includes weight, body condition, eyes and mouth. Ask in advance whether the practice needs a fresh stool sample and how to transport it."],
    ["quarantine", "Wie führe ich ein nützliches Haltungsprotokoll?",
      "Eine Zeile pro Beobachtung genügt. Beispiel für einen Eintrag am 12. Mai um 9 Uhr – 412 g vor der Fütterung, Endivie teilweise gefressen, Kot abgesetzt, neuer Sonnenast eingebaut. Das Gewicht ist hier ein Beispielwert. Ergänze nach Umbauten die Messwerte am neuen Platz. So lässt sich später nachvollziehen, ob eine Verhaltensänderung schon vor dem Umbau begonnen hat.",
      "How can I keep a useful care log?",
      "One line per observation is enough. An example entry for 12 May at 9 am might read 412 g before feeding, some endive eaten, passed stool, new basking branch installed. The weight is illustrative. Add measurements at the new perch after changes. Later you can check whether a behaviour change began before the new branch was installed."],
  ],
} satisfies Record<string, Note[]>

const studies = {
  habitat: ["tracking", "Wie weit zieht eine Bartagame durchs Buschland?",
    "Forschende verfolgten 63 erwachsene Bartagamen mit Funksendern und erfassten 6.205 Standorte. Die einzelnen Tiere blieben zwischen 10 und 431 Tagen unter Beobachtung. Die gemessenen Tagesstrecken lagen im Mittel bei 49,5 Metern für Männchen, 24,6 Metern für ZW-Weibchen und 27,6 Metern für ZZ-Weibchen. Z und W bezeichnen die Geschlechtschromosomen. Dabei unterschätzt die gerade Linie zwischen zwei Messpunkten den tatsächlichen Weg, wenn ein Tier unterwegs jagt oder zum selben Ast zurückkehrt.",
    "How far does a dragon roam?",
    "Researchers tracked 63 adult dragons by radio and recorded 6,205 locations. They followed individual animals for periods ranging from 10 to 431 days. Mean daily movement was 49.5 metres for males, 24.6 metres for ZW females and 27.6 metres for ZZ females. Z and W refer to the sex chromosomes. A straight line between two locations can underestimate the actual distance if a dragon hunts along the way or returns to the same perch."],
  diet: ["wildDiet", "Was verrät ein Magen voller Termiten?",
    "In einer australischen Freilandstudie entfielen rund 95 Prozent der gezählten Beutetiere auf geflügelte Termiten. An der Trockenmasse hatten Tiere insgesamt 61 Prozent Anteil und Pflanzen 16 Prozent. Zählen und Wiegen ergeben also unterschiedliche Bilder. Die Stichprobe zeigt, wie Bartagamen ein zeitweise reiches Angebot nutzen. Daraus lässt sich keine ganzjährige Futterquote ableiten.",
    "What can a stomach full of termites tell us?",
    "In an Australian field study, winged termites accounted for about 95 percent of individual prey counted. By dry matter, animals made up 61 percent and plants 16 percent. Counting and weighing therefore give different pictures. The sample illustrates how dragons exploit a seasonal abundance of food. It cannot establish a year-round feeding ratio."],
  behavior: ["learning", "Können Bartagamen durch Zuschauen lernen?",
    "In einem Versuch ließ sich eine kleine Tür nach links oder rechts öffnen. Bartagamen, die zuvor einen Artgenossen dabei beobachtet hatten, schoben die Tür in die vorgeführte Richtung. In einer Vergleichsgruppe bewegte sich die Tür ohne sichtbaren Artgenossen. Diese Tiere lösten die Aufgabe nicht. Der Vergleich hilft zu verstehen, welche Rolle das beobachtete Tier beim Lernen spielte.",
    "Can dragons learn by watching?",
    "In an experiment, a small door could slide either left or right. Dragons that had watched another dragon open it pushed the door in the demonstrated direction. A comparison group saw the door move without a visible dragon. These observers did not solve the task. The comparison helps isolate the role of watching another animal in learning the action."],
  biology: ["teeth", "Ein Kiefer mit zwei Zahntypen",
    "Vorne sitzen Zähne seitlich an der Innenseite des Kiefers. Diese Verankerung heißt pleurodont. Weiter hinten bilden die Zähne mit dem Kieferrand eine feste Kauleiste. An 37 Exemplaren untersuchten Forschende, wie Wachstum und Abnutzung das Gebiss verändern. Bei älteren Tieren können die Grenzen zwischen einzelnen Zähnen und Kieferknochen schwer zu erkennen sein.",
    "Two types of teeth in one jaw",
    "At the front, teeth attach to the inner side of the jaw, an arrangement known as pleurodont attachment. Farther back the teeth form a firm chewing edge with the jaw. Researchers examined 37 specimens to understand how growth and wear change the dentition. In older animals the boundaries between individual teeth and jawbone can be hard to distinguish."],
} satisfies Record<Exclude<keyof typeof chapters, "care">, Note>

export function ResearchNote({ chapter }: { chapter: keyof typeof studies }) {
  const { isDe } = useLanguage()
  const [source, de, bodyDe, en, bodyEn] = studies[chapter]
  return (
    <aside className="my-9 border-l-2 border-accent pl-5 sm:pl-7 max-w-[75ch]">
      <p className="folio-kicker mb-3">{isDe ? "Aus der Forschung" : "Research notes"}</p>
      <h3 className="font-serif text-heading-lg text-foreground mb-2">{isDe ? de : en}</h3>
      <p className="text-body leading-relaxed">{isDe ? bodyDe : bodyEn}</p>
      <a className="inline-block mt-3 text-body-sm underline underline-offset-4" href={sources[source][1]}>
        {isDe ? "Zur Studie" : "Read the study"} · {sources[source][0]}
      </a>
    </aside>
  )
}

const features = {
  habitat: {
    title: ["Ein Tag zwischen Sonne und Schatten", "A day between sun and shade"],
    entries: [
      ["activity", "Was ein Wetterbericht übersieht",
        "Auf einer Lichtung liegen ein besonnter Stein, ein Ast im Wind und ein Platz unter einem Strauch nur wenige Schritte auseinander. Obwohl die Wetterstation für alle drei Orte dieselbe Lufttemperatur melden würde, nimmt eine Bartagame dort unterschiedlich viel Wärme auf. Sonne, Luftbewegung und der Kontakt zum Untergrund wirken gleichzeitig.",
        "What a weather report misses",
        "A sunny rock, a branch in the wind and a patch beneath a shrub may be just a few steps apart. A weather station would report the same air temperature for all three places, yet a dragon gains heat at different rates in each one. Sunlight, air movement and contact with the ground all play a part."],
      ["activity", "Kupfermodelle im Buschland",
        "Wie lässt sich messen, welche Plätze einem Tier zur Wahl stehen? In einer Feldstudie verteilte das Forschungsteam Kupfermodelle in verschiedenen Kleinlebensräumen. Die Modelle erwärmten sich und kühlten ab, ohne ihren Platz zu wechseln. Gleichzeitig lieferten Sensoren an 40 frei lebenden Bartagamen Daten über Temperatur und Bewegung. So konnten die Forschenden die verfügbaren Plätze mit denen vergleichen, die die Tiere tatsächlich nutzten.",
        "Copper models in the bush",
        "How can researchers measure the options available to a dragon? In one field study, the team placed copper models in different microhabitats. Each model warmed and cooled in place. Meanwhile, sensors on 40 wild dragons recorded temperature and movement. The researchers could then compare the conditions available with those the dragons experienced."],
      ["activity", "Viel unterwegs oder kurz besonders schnell?",
        "Im australischen Sommer waren die untersuchten Tiere insgesamt am aktivsten. Die höchsten Bewegungsspitzen erreichten sie dagegen im Frühjahr. Der Unterschied lässt sich auch im Terrarium beobachten. Wer nur die schnellste Jagd des Tages filmt, erfährt wenig darüber, wie lange das Tier herumläuft. Halte deshalb auch längere Ruhephasen und langsame Ortswechsel fest.",
        "Active for longer or faster in short bursts?",
        "The dragons were most active overall in the Australian summer, while peak movement performance was highest in spring. The distinction matters when watching a pet too. Filming the fastest chase tells you little about how long a dragon spends moving. Record long pauses and slow changes of position as well."],
    ],
  },
  diet: {
    title: ["Vom ersten Blick bis zum Bissen", "From first glance to first bite"],
    entries: [
      ["sight", "Wenn die Schale die Portion größer wirken lässt",
        "In einem Versuch wählten Bartagamen bei unterschiedlich großen Futtermengen häufiger die größere Portion. Dann erhielten sie zwei gleich große Portionen auf unterschiedlich großen Tellern. Nun wählten sie häufiger den kleineren Teller. Diese optische Täuschung heißt Delboeuf-Illusion. Der Rand um ein Objekt kann beeinflussen, wie groß es erscheint.",
        "When a dish makes a portion look larger",
        "When offered different amounts of food, dragons in an experiment tended to choose the larger portion. Researchers then placed equal amounts on plates of different sizes. The dragons chose the smaller plate more often. This is known as the Delboeuf illusion. The border around an object can affect how large it appears."],
      ["capture", "Die Zunge als Tastorgan",
        "Ein Blatt liegt flach auf dem Boden, eine Grille kann im letzten Moment abspringen. Beim Zugreifen stimmen Bartagamen die Bewegungen von Zunge und Kiefer auf die Nahrung ab. Dabei liefert der Kontakt der Zunge mit dem Futter zusätzliche Sinnesreize. Die Bewegungsabläufe unterscheiden sich je nach Beute bereits innerhalb eines einzigen Zugriffs.",
        "The tongue as a touch sensor",
        "A leaf lies flat while a cricket can jump at the last moment. Dragons adjust tongue and jaw movements to the food they are catching. Contact between the tongue and the food provides additional sensory information. Differences between food types can be detected within a single strike."],
      ["food", "Futterwahl im Alltag beobachten",
        "Wenn ein Tier regelmäßig nur einzelne Zutaten frisst, lohnt sich ein Blick auf die Präsentation. Lege zwei bereits bekannte Blattarten gut erreichbar nebeneinander und tausche beim nächsten Mal die Seiten. Verwende dieselbe Schale und ähnliche Stückgrößen. Notiere, was zuerst gewählt wird und was am Ende fehlt. Die erste Wahl und die größte gefressene Menge können verschieden sein.",
        "Observing food choices at home",
        "If a dragon consistently picks out one ingredient, look at how the food is presented. Place two familiar greens side by side within easy reach and swap sides next time. Keep the dish and piece sizes similar. Record both the first choice and what has gone by the end. The first item chosen may differ from the one eaten in the largest quantity."],
    ],
  },
  behavior: {
    title: ["Wie Bartagamen ihre Umgebung wahrnehmen", "How dragons perceive their surroundings"],
    entries: [
      ["regions", "Ein heller Rücken und ein dunkler Bart",
        "Die einzelnen Körperregionen können ihre Farbe unterschiedlich verändern. Bei höheren Temperaturen reflektierte die Oberseite der untersuchten Tiere mehr Licht. An Bart und Brust zeigten sich besonders deutliche Veränderungen bei sozialen Begegnungen. Ein dunkler Bart kann deshalb gleichzeitig mit einem hellen Rücken auftreten. Schau auch darauf, wohin das Tier blickt und wie es seinen Körper hält.",
        "A pale back and a dark beard",
        "Different parts of the body can change colour independently. At warmer temperatures the upper surface of the dragons in one study reflected more light. The beard and chest showed especially pronounced changes during social encounters. A dark beard can therefore appear alongside a pale back. Also watch where the dragon looks and how it holds its body."],
      ["cognition", "Einem Blick folgen und eine Aufgabe lernen",
        "Forschende verglichen zwei Fähigkeiten erwachsener Bartagamen. Die Tiere sollten einmal der Blickrichtung eines Artgenossen folgen und in einem anderen Versuch durch Zuschauen eine Aufgabe lernen. Die Gruppen unterschieden sich beim Lerntempo, beim Blickfolgen zeigte sich dagegen kein messbarer Einfluss der früheren Bruttemperatur. Eine einzelne Aufgabe sagt also wenig über die gesamte Lernfähigkeit aus.",
        "Following a gaze and learning a task",
        "Researchers compared two abilities in adult dragons. In one test the animals followed another dragon’s gaze. In another they learned a task by watching. The groups differed in learning speed, while incubation temperature had no detectable effect on gaze following. Performance in one task tells us little about the full range of learning abilities."],
      ["choice", "Warum der erste Eindruck täuschen kann",
        "Ein neuer Ast bleibt tagelang unbenutzt, während das Tier immer wieder auf den alten Stein steigt. In Wahlversuchen beeinflusste die bisherige Einrichtung, wo Bartagamen ihre Zeit verbrachten. Erst beim zweiten Test zeigte sich über die Gruppe hinweg eine Vorliebe für naturnah eingerichtete Bereiche. Gib dem Tier Zeit und prüfe zugleich, ob der neue Platz sicher erreichbar ist.",
        "Why first impressions can mislead",
        "A new branch may go unused for days while a dragon keeps returning to a familiar rock. In choice tests, previous housing influenced where dragons spent time. A group preference for naturalistic surroundings appeared only on the second test. Allow time for exploration and check that the new perch is easy to reach safely."],
    ],
  },
  biology: {
    title: ["Vom Ei zum Jungtier", "From egg to hatchling"],
    entries: [
      ["embryo", "Bei der Eiablage",
        "Wenn das Weibchen das Ei ablegt, hat die Entwicklung längst begonnen. Unter dem Mikroskop sind bereits die Umrisse der Augenlinse und frühe Strukturen des Innenohrs erkennbar. Auch die Anlagen von Ober- und Unterkiefer lassen sich unterscheiden. Die folgenden Zeitangaben stammen aus einer dokumentierten Entwicklungsreihe. Je nach Brutbedingungen kann der Verlauf abweichen.",
        "At egg laying",
        "Development is already well under way when the female lays her egg. Under a microscope, researchers can distinguish the outline of the lens and early structures of the inner ear. The beginnings of the upper and lower jaws are visible too. The timings below describe one documented developmental series and may vary with incubation conditions."],
      ["embryo", "Wie Zehen und Krallen entstehen",
        "Etwa 15 Tage nach der Ablage sahen die Enden der Gliedmaßen in dieser Studie noch wie kleine Platten aus. Wenige Tage später zeichneten sich Furchen zwischen den künftigen Zehen ab. An den Hinterbeinen waren die Zehen um Tag 24 ausgebildet. Um Tag 28 ließen sich an Vorder- und Hinterfüßen erste Krallen erkennen.",
        "How toes and claws form",
        "About 15 days after laying, the limb tips in this study still resembled little plates. A few days later grooves appeared between the future toes. By about day 24 the toes had formed on the hind feet. Around day 28 the first claws were visible on both front and hind feet."],
      ["embryo", "Die erste Zeichnung",
        "Die ersten Schuppen zeigten sich an Kehle, Hals und Rücken. Um Tag 32 trat auf dem Rücken Pigment hervor, während am Bauch bereits Schuppen sichtbar waren. Später folgten unter anderem Augenlider und Schwanz. Beim Schlupf um Tag 60 ähnelte das Muster schon dem eines Jungtiers. Der Schlupftag dieser Studie eignet sich deshalb nur als Beispiel für den zeitlichen Ablauf.",
        "The first markings",
        "The first scales appeared on the throat, neck and back. Around day 32 pigment appeared on the back and scales were visible on the belly. The eyelids and tail followed later. By hatching, around day 60 in this study, the pattern already resembled that of a juvenile. The hatch date illustrates the timing in this particular series."],
    ],
  },
  care: {
    title: ["Beschäftigung mit Wahlmöglichkeiten", "Enrichment through choice"],
    entries: [
      ["enrichment", "Was macht eine Einrichtung interessant?",
        "Ein breiter Ast kann als Aussichtspunkt, Weg zu einer zweiten Ebene und Schattenspender dienen. Überlege bei jedem Gegenstand, was das Tier damit tun kann. In einer Studie näherten sich Bartagamen aus abwechslungsreicher eingerichteten Terrarien einem unbekannten Gegenstand häufiger. Ob ein bestimmtes Tier eine neue Struktur freiwillig nutzt, lässt sich direkt beobachten.",
        "What makes a furnishing interesting?",
        "A broad branch can provide a lookout, a route to another level and shade below. Consider what the animal can do with each item. In one study, dragons from more varied enclosures approached an unfamiliar object more frequently. Watch whether your own dragon chooses to use a new feature."],
      ["welfare", "Eine zweite Route einrichten",
        "Lass den vertrauten Zugang zum Sonnenplatz bestehen. Ergänze einen zweiten, flacheren Aufstieg aus fest verankerter Korkrinde. Prüfe, ob das Tier darauf Halt findet, wenden und ohne Sprung absteigen kann. Kontrolliere anschließend den kleinsten erreichbaren Abstand zu Wärme- und UVB-Lampen. Auch unter dem neuen Aufstieg darf keine enge Falle entstehen.",
        "Create a second route",
        "Keep the familiar approach to the basking spot. Add a gentler second route using firmly secured cork bark. Check that the dragon has grip, can turn and can descend without jumping. Recheck the closest accessible distance to the heat and UVB lamps. Make sure the new ramp leaves no narrow trapping spaces underneath."],
      ["choice", "Eine Woche lang beobachten",
        "Wähle für eine kleine Beobachtungsreihe morgens, mittags und nachmittags je einen festen Zeitpunkt. Notiere Aufenthaltsort, Tätigkeit und den zuletzt benutzten Weg. Halte auch fest, ob der neue Ast gerade in der Sonne oder im Schatten liegt. Am Ende der Woche kannst du vergleichen, ob das Tier ihn zum Klettern, Ruhen oder als Durchgang nutzt. Bei einer Gefahrenstelle greifst du sofort ein.",
        "Observe for a week",
        "Choose a regular observation time in the morning, at midday and in the afternoon. Record location, activity and the last route used. Note whether the new branch is in light or shade. At the end of the week, compare whether the dragon uses it for climbing, resting or passing through. Correct any safety hazard immediately."],
    ],
  },
} satisfies Record<keyof typeof chapters, { title: [string, string]; entries: Note[] }>

function ChapterFeature({ chapter }: { chapter: keyof typeof chapters }) {
  const { isDe } = useLanguage()
  const { title, entries } = features[chapter]
  return (
    <article className="my-12 border-t border-border pt-8" data-feature={chapter}>
      <h3 className="font-serif text-display-sm text-foreground mb-7">{title[isDe ? 0 : 1]}</h3>
      <div className="grid gap-8 lg:grid-cols-3">
        {entries.map(([source, de, bodyDe, en, bodyEn]) => (
          <div key={de} className="min-w-0">
            <h4 className="font-serif text-heading-lg text-foreground mb-3">{isDe ? de : en}</h4>
            <p className="text-body leading-relaxed max-w-[65ch]">{isDe ? bodyDe : bodyEn}</p>
            <a className="inline-block mt-3 text-body-sm underline underline-offset-4" href={sources[source][1]}>
              {isDe ? "Quelle" : "Source"} · {sources[source][0]}
            </a>
          </div>
        ))}
      </div>
    </article>
  )
}

const behaviorNotes: Note[] = behaviors.map(({ source, de, en }) => [
  source, de[0], de[1] + " " + de[2], en[0], en[1] + " " + en[2],
])

const responseNotes: Note[] = responses.de.map(([title, body], index) => [
  (["rspca", "vet", "emergency"] as const)[index], title, body, responses.en[index][0], responses.en[index][1],
])

const plantNotes: Note[] = plantWarnings.map(({ source, de, en }) => [
  source, "Nicht verfüttern · " + de[0], de[1], "Do not feed · " + en[0], en[1],
])
plantNotes.push([limitedGreens.source, "Nur selten · " + limitedGreens.de[0], limitedGreens.de[1],
  "Offer sparingly · " + limitedGreens.en[0], limitedGreens.en[1]])

export function NoteSearch() {
  const { isDe } = useLanguage()
  const [query, setQuery] = useState("")
  const term = query.trim().toLowerCase()
  const matches = ([, de, bodyDe, en, bodyEn]: Note) =>
    (isDe ? de + " " + bodyDe : en + " " + bodyEn).toLowerCase().includes(term)
  const results = term ? [
    ...Object.values(features).flatMap(({ title, entries }) =>
      title[isDe ? 0 : 1].toLowerCase().includes(term) ? entries : entries.filter(matches)
    ),
    ...responseNotes.filter(matches),
    ...behaviorNotes.filter(matches),
    ...plantNotes.filter(matches),
    ...Object.values(studies).filter(matches),
    ...Object.values(chapters).flat().filter(matches),
  ] : []
  return (
    <div role="search" className="mb-8">
      <label className="flex items-center gap-3 px-5 rounded-full border border-foreground/30 max-w-xl focus-within:ring-2 focus-within:ring-accent">
        <Search aria-hidden="true" size={18} className="text-muted-foreground shrink-0" />
        <input type="search" className="w-full min-w-0 bg-transparent py-3 outline-none text-base text-foreground"
          aria-label={isDe ? "Beiträge durchsuchen" : "Search articles and questions"}
          placeholder={isDe ? "Beiträge durchsuchen …" : "Search articles and questions …"}
          value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <div role="status" className="text-body-sm text-muted-foreground mt-2">
        {!term && (isDe ? "Durchsuche alle Kapitel oder öffne eine der ausgewählten Forschungsnotizen." : "Search all chapters or open one of the selected research notes.")}
        {term && (isDe ? `${results.length} Treffer in allen Kapiteln` : `${results.length} results across all chapters`)}
      </div>
      {term && <button type="button" className="text-body-sm underline underline-offset-4" onClick={() => setQuery("")}>
        {isDe ? "Suche zurücksetzen" : "Clear search"}
      </button>}
      {!term && <NoteList notes={[...Object.values(studies), ...chapters.care.slice(0, 3)]} />}
      {results.length > 0 && <NoteList notes={results} search />}
    </div>
  )
}

export function FieldNotes({ chapter }: { chapter: keyof typeof chapters }) {
  return (
    <>
      <ChapterFeature chapter={chapter} />
      <NoteList notes={chapters[chapter]} />
    </>
  )
}

function NoteList({ notes, search = false }: { notes: Note[]; search?: boolean }) {
  const { isDe } = useLanguage()
  return (
    <div className="my-10 border-b border-border">
      <h3 className="folio-kicker mb-4">{search ? (isDe ? "Suchergebnisse" : "Search results") : (isDe ? "Fragen aus der Praxis" : "Practical questions")}</h3>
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
