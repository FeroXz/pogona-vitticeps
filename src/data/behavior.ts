import type { sources } from "./sources"

export const topics = {
  signals: { de: "Körpersprache", en: "Body language" },
  social: { de: "Balz & Revier", en: "Courtship & territory" },
  explore: { de: "Erkunden & Jagen", en: "Exploring & hunting" },
  rest: { de: "Ruhe & Rückzug", en: "Rest & shelter" },
  contact: { de: "Umgang & Eingewöhnung", en: "Handling & settling in" },
}

export type Topic = keyof typeof topics
type Entry = [title: string, observation: string, interpretation: string]
export type Behavior = { topic: Topic; source: keyof typeof sources; de: Entry; en: Entry }

export const behaviors: Behavior[] = [
  {
    topic: "signals", source: "intake",
    de: ["Schwarzer Bart", "Die Kehle wird dunkel, manchmal auch breiter.", "Beobachte, was kurz zuvor passiert ist. Ein sichtbarer Artgenosse, Balz oder eine Bedrohung können die Färbung auslösen. Bleibt der Bart ungewöhnlich lange dunkel und frisst das Tier weniger oder wirkt es schwach, lass es tierärztlich untersuchen."],
    en: ["Black beard", "The throat darkens and may also expand.", "Consider what just happened. Seeing another dragon, courtship or a threat can all trigger darkening. If it lasts unusually long and the dragon eats less or appears weak, arrange a veterinary examination."],
  },
  {
    topic: "signals", source: "museum",
    de: ["Körper abflachen", "Auf dem Sonnenplatz liegt der Bauch breit auf. Bei einer Annäherung dreht sich das Tier manchmal seitlich.", "Achte auf die Ausrichtung. Flach unter der Lampe bietet der Rücken dem Licht eine große Fläche. Wendet die Bartagame dir dagegen die breite Körperseite zu, stellt den Bart auf und faucht, geh auf Abstand."],
    en: ["Flattening the body", "The belly spreads out under the lamp. An approaching observer may see the dragon turn sideways.", "Watch the orientation. Lying flat exposes more of the back to light. If the dragon turns broadside towards you, flares its beard and hisses, give it space."],
  },
  {
    topic: "signals", source: "museum",
    de: ["Offenes Maul beim Sonnen", "Die Bartagame sitzt ruhig am Sonnenplatz und hält das Maul offen.", "Verdunstung kann beim Abkühlen helfen. Prüfe, ob das Tier selbstständig einen kühleren Platz erreicht. Öffnet es auch dort das Maul zum Atmen, achte auf Schleim oder angestrengte Atemzüge. Bei Atemnot sofort den Notdienst anrufen."],
    en: ["Gaping while basking", "The dragon rests under the lamp with its mouth open.", "Evaporation can help it cool down. Check that it can reach a cooler area on its own. If it also breathes with its mouth open there, watch for mucus or effort. Breathing distress requires immediate emergency care."],
  },
  {
    topic: "signals", source: "regions",
    de: ["Rücken wird heller oder dunkler", "Dasselbe Tier sieht morgens oft anders aus als später auf dem Sonnenast.", "Vergleiche Fotos bei ähnlichem Licht und beobachte Rücken und Kehle getrennt. Die Temperatur beeinflusst vor allem die Färbung der Oberseite. Ein dunkler Rücken allein sagt wenig darüber aus, ob sich das Tier bedroht fühlt."],
    en: ["Back turning lighter or darker", "The same dragon may look different in the morning and later on its perch.", "Compare photographs in similar light and look at the back and throat separately. Temperature particularly affects colour on the upper surface. A dark back alone tells you little about whether the animal feels threatened."],
  },
  {
    topic: "social", source: "museum",
    de: ["Kopfnicken", "Der Kopf bewegt sich mehrmals auf und ab, manchmal mit dem ganzen Vorderkörper.", "Rasche, kräftige Bewegungen zusammen mit einem dunklen, aufgestellten Bart können einem Rivalen imponieren. Langsames Absenken kommt auch bei der Balz vor. Schau, wer sich nähert und welches Tier ausweicht. Aus dem Tempo allein lässt sich das Geschlecht nicht bestimmen."],
    en: ["Head bobbing", "The head moves up and down repeatedly, sometimes with the entire front of the body.", "Rapid, strong bobs with a dark flared beard can be a display towards a rival. Slow bows also occur during courtship. Watch who approaches and who moves away. Bobbing speed alone cannot identify sex."],
  },
  {
    topic: "social", source: "museum",
    de: ["Winken mit dem Vorderbein", "Ein Vorderbein hebt sich und beschreibt einen langsamen Bogen.", "Beide Geschlechter können winken. Ein Männchen kann so auf ein dominantes Tier reagieren. Bei Weibchen kommt Winken zusammen mit langsamem Kopfnicken während der Balz vor. Ein Winken in deine Richtung lässt sich daher kaum als Begrüßung deuten."],
    en: ["Arm waving", "One foreleg lifts and traces a slow arc.", "Both sexes can wave. A male may respond this way to a dominant animal. Females may combine waving with slow head bobs during courtship. A wave in your direction is difficult to interpret as a greeting."],
  },
  {
    topic: "social", source: "rspca",
    de: ["Balz und Verfolgung", "Ein Tier folgt dem anderen wiederholt, während dieses ausweicht oder sich versteckt.", "Beobachte besonders, ob das verfolgte Tier noch ungestört fressen und sich wärmen kann. Auch bei Balzverhalten besteht Verletzungsgefahr. Trenne bedrängte Tiere sicher und halte Bartagamen einzeln in vollständig eingerichteten Terrarien."],
    en: ["Courtship and chasing", "One dragon repeatedly follows another that moves away or hides.", "Check whether the pursued animal can feed and bask undisturbed. Courtship can also lead to injury. Separate animals safely if one is being harassed and house dragons individually in fully equipped enclosures."],
  },
  {
    topic: "social", source: "intake",
    de: ["Übereinanderliegen am Sonnenplatz", "Eine Bartagame klettert auf eine andere und bleibt dort liegen.", "Beim sogenannten Stapeln erhält das untere Tier weniger Licht. Auch ohne Beißen kann Konkurrenz um einen günstigen Platz entstehen. Wer regelmäßig ausweicht, fällt oft erst auf, wenn du mehrere Sonnenphasen beobachtest. Einzelhaltung verhindert diese Konkurrenz."],
    en: ["Stacking on a basking spot", "One dragon climbs onto another and stays there.", "The animal underneath receives less light. Competition for a favourable perch can occur without biting. Watching several basking periods may reveal which animal repeatedly gives way. Individual housing prevents this competition."],
  },
  {
    topic: "explore", source: "handling",
    de: ["Züngeln und Ablecken", "Die Zunge berührt kurz den Boden, einen Ast oder die Hand.", "In einer ungewohnten Umgebung können Bartagamen häufiger züngeln. Auch nach dem Anfassen beobachteten Forschende Veränderungen. Achte auf die Folgehandlung. Erkundet das Tier ruhig den Ast, weicht es zurück oder sucht es Deckung? Ein einzelnes Ablecken belegt keine Zuneigung."],
    en: ["Tongue flicks and licking", "The tongue briefly touches the ground, a branch or a hand.", "Dragons may flick their tongues more often in unfamiliar surroundings. Researchers also observed changes after handling. Watch what follows. Does the animal explore the branch, back away or take cover? A single lick is no proof of affection."],
  },
  {
    topic: "explore", source: "enrichment",
    de: ["Scheibenkratzen (Glassurfing)", "Das Tier läuft dieselbe Strecke an der Scheibe ab oder richtet sich wiederholt daran auf.", "Notiere Uhrzeit, Dauer und die betroffene Seite. Bewegt sich draußen etwas, spiegelt sich die Scheibe oder wurde gerade umgebaut? Prüfe Temperaturgefälle, Deckung und nutzbare Fläche. Bei anhaltender Unruhe oder einer aufgescheuerten Schnauze ist eine reptilienkundige Praxis gefragt."],
    en: ["Glass surfing", "The dragon repeatedly paces along the same pane or stands up against it.", "Record the time, duration and side involved. Check for movement outside, reflections or a recent change in layout. Review the thermal gradient, cover and usable space. Persistent agitation or a rubbed snout warrants a reptile vet assessment."],
  },
  {
    topic: "explore", source: "museum",
    de: ["Klettern und Ausschau halten", "Auf einem erhöhten Ast bleibt die Bartagame lange sitzen und dreht nur den Kopf.", "Ein solcher Platz ermöglicht Sonnenbaden und einen weiten Blick auf Beute oder mögliche Gefahren. Beobachte, ob das Tier den Ast auch im Schatten nutzt. Sorge für einen griffigen Abstieg und kontrolliere nach jedem Umbau den Lampenabstand."],
    en: ["Climbing and watching", "The dragon sits on a high branch for a long time, moving only its head.", "A perch offers warmth and a clear view of prey or potential threats. See whether the dragon also uses it in shade. Provide a secure way down and recheck lamp clearance after changes."],
  },
  {
    topic: "explore", source: "capture",
    de: ["Beute fixieren und zuschnappen", "Der Kopf folgt einer Grille. Nach einer kurzen Pause stößt das Tier vor.", "Zunge und Kiefer arbeiten beim Fang zusammen. Beobachte auch, ob die Beute sicher aufgenommen und geschluckt wird. Eine angehobene oder gebogene Schwanzspitze während der Jagd ist für sich genommen kein verlässliches Zeichen für Angriffslust."],
    en: ["Tracking and striking at prey", "The head follows a cricket. After a short pause the dragon lunges.", "The tongue and jaws work together during the strike. Check whether the animal catches and swallows its prey successfully. A raised or curved tail tip during a hunt is an unreliable indicator of aggression on its own."],
  },
  {
    topic: "rest", source: "activity",
    de: ["Rückzug in den Schatten", "Nach dem Aufwärmen wechselt die Bartagame unter eine Wurzel oder hinter einen Stein.", "Ein Wechsel zwischen Sonne und Schatten hilft, die Körpertemperatur zu steuern. Meidet das Tier plötzlich einen früher beliebten Platz, miss dort die Oberflächentemperatur und prüfe, ob der Zugang noch frei ist. Vergleiche auch die Raumtemperatur mit den Vortagen."],
    en: ["Moving into shade", "After warming up, the dragon moves under a root or behind a rock.", "Moving between sun and shade helps control body temperature. If a once popular perch is suddenly avoided, measure its surface temperature and make sure the route remains clear. Compare room temperatures with previous days too."],
  },
  {
    topic: "rest", source: "problems",
    de: ["Graben und Nestplatzsuche", "Mit den Vorderbeinen schiebt das Tier Substrat weg und beginnt teils an mehreren Stellen neu.", "Graben gehört zum natürlichen Verhalten. Bei einem Weibchen kann intensive Suche nach einem Platz mit der Eiablage zusammenhängen. Biete einen geschützten grabfähigen Bereich an. Bei erfolglosem Pressen oder deutlicher Schwäche besteht Verdacht auf Legenot. Sofort tierärztliche Hilfe holen."],
    en: ["Digging and trial holes", "The dragon pushes substrate aside with its forelegs and may start over in several places.", "Digging is natural. In females an intensive search for a suitable place may precede egg laying. Provide a sheltered digging area. Unproductive straining or marked weakness may indicate egg binding and requires immediate veterinary help."],
  },
  {
    topic: "rest", source: "sleep",
    de: ["Schlafplatz aufsuchen", "Gegen Abend nimmt das Tier wiederholt denselben Platz ein und schließt die Augen.", "Beobachte vor allem den Übergang am nächsten Morgen. Wacht es nach Beginn der Beleuchtung wie gewohnt auf und bewegt es sich sicher? Lass die Nacht dunkel und ungestört. Häufiges Wecken erschwert es, den natürlichen Rhythmus zu beobachten."],
    en: ["Settling for the night", "Towards evening the dragon returns to a familiar spot and closes its eyes.", "Watch the transition the next morning. Does it wake as usual after the lights come on and move steadily? Keep nights dark and undisturbed. Repeated waking makes its natural rhythm harder to observe."],
  },
  {
    topic: "rest", source: "rest",
    de: ["Winterruhe (Brumation)", "Über mehrere Tage zieht sich das Tier früher zurück und bleibt länger im Versteck.", "Der Verlauf ist individuell. Vergleiche Gewicht, Aktivität und Futteraufnahme mit früheren Aufzeichnungen. Lass eine unerwartete Veränderung abklären, bevor du Licht oder Wärme reduzierst. Gewichtsverlust und Schwäche können auf eine Erkrankung hinweisen."],
    en: ["Brumation", "Over several days the dragon retires earlier and spends longer in its hide.", "Patterns differ between animals. Compare weight, activity and food intake with previous records. Have unexpected changes assessed before reducing light or heat. Weight loss and weakness may indicate illness."],
  },
  {
    topic: "contact", source: "rspca",
    de: ["Eingewöhnung nach dem Einzug", "Das Tier beobachtet den Raum aus dem Versteck und zieht sich bei Bewegung zurück.", "Halte Fütterung und Pflege zunächst vorhersehbar. Verzichte in der ersten Woche möglichst auf unnötiges Hochnehmen. Beobachte aus der Entfernung, ob das Tier selbstständig zum Sonnenplatz und zum Futter gelangt. Lass gesundheitliche Auffälligkeiten auch in dieser Zeit abklären."],
    en: ["Settling into a new home", "The dragon watches from cover and retreats when someone moves.", "Keep feeding and care predictable. Avoid unnecessary handling during the first week if possible. Watch from a distance to check that the animal can reach heat and food independently. Have signs of illness assessed even during this adjustment period."],
  },
  {
    topic: "contact", source: "rspca",
    de: ["Zurückweichen vor der Hand", "Die Bartagame dreht sich ab, geht rückwärts oder sucht Deckung.", "Unterbrich den Kontakt und gib ihr Raum. Muss das Tier umgesetzt werden, nimm es mit beiden Händen von unten auf und stütze alle vier Beine. Halte es dicht über einer sicheren Fläche, damit es bei einer plötzlichen Bewegung nicht tief fällt."],
    en: ["Backing away from a hand", "The dragon turns away, steps backwards or takes cover.", "Pause and give it room. If you need to move the animal, scoop it up from below with both hands and support all four legs. Keep it close to a safe surface to limit the risk of a fall."],
  },
  {
    topic: "contact", source: "handling",
    de: ["Stillhalten beim Streicheln", "Das Tier bewegt sich kaum, wenn eine Hand es berührt.", "Stillhalten allein zeigt nicht, ob die Berührung angenehm ist. Nimm die Hand weg und lass dem Tier die Wahl, sich zu entfernen. In einer Studie zeigten Bartagamen nach längerem Halten in einer neuen Umgebung häufiger Verhaltensweisen, die auf Anspannung hindeuten können."],
    en: ["Staying still when touched", "The dragon barely moves when a hand touches it.", "Stillness alone cannot tell you whether it enjoys the contact. Withdraw your hand and leave a clear way to move away. In one study, longer handling was followed by more anxiety-related behaviour in an unfamiliar setting."],
  },
  {
    topic: "contact", source: "boldness",
    de: ["Vorsicht bei neuen Gegenständen", "Ein Tier klettert sofort auf eine neue Wurzel, ein anderes beobachtet sie zunächst aus der Ferne.", "Vergleiche die Reaktion mit dem bisherigen Verhalten desselben Tieres. Lass vertraute Wege und Verstecke bestehen und beobachte die nächsten freiwilligen Annäherungen. Wie schnell eine Bartagame Neues erkundet, kann sich auch mit ihrem Alter verändern."],
    en: ["Caution around new objects", "One dragon climbs onto a new root immediately while another watches from a distance.", "Compare the response with that individual’s previous behaviour. Keep familiar routes and hides available and watch for voluntary approaches. How quickly a dragon explores new objects can also change with age."],
  },
]

export const routine = {
  de: [
    ["Nach dem Aufwachen", "Die Bartagame verlässt das Versteck und wärmt sich auf. Beobachte, wie lange sie dafür braucht und welchen Platz sie wählt."],
    ["Aktive Phase", "Laufen, Klettern und Fressen wechseln sich mit Pausen ab. Achte beim Klettern darauf, ob alle Beine sicher greifen."],
    ["Bei großer Wärme", "Das Tier kann längere Zeit im Schatten verbringen. Prüfe, ob es dort tatsächlich kühler ist und ob frisches Wasser erreichbar bleibt."],
    ["Später am Tag", "Manche Tiere kommen erneut hervor, suchen Futter oder wechseln auf einen erhöhten Platz. An kühleren Tagen kann sich diese Phase verschieben."],
    ["Vor der Nacht", "Viele Tiere ziehen sich schon vor dem Ausschalten der Beleuchtung zurück. Notiere den gewählten Ruheplatz und lass die Bartagame dort ungestört."],
  ],
  en: [
    ["After waking", "The dragon leaves its hide to warm up. Watch how long this takes and which spot it chooses."],
    ["Active period", "Walking, climbing and eating alternate with pauses. On a climb, look for a secure grip with all four feet."],
    ["In hot conditions", "The dragon may spend longer in shade. Check that the area really is cooler and fresh water remains accessible."],
    ["Later in the day", "Some dragons emerge again to forage or reach a higher perch. This phase may shift on cooler days."],
    ["Before nightfall", "Many dragons settle before the lights go off. Record the chosen sleeping spot and leave the animal undisturbed."],
  ],
}

export const responses = {
  de: [
    ["Abstand geben", "Das Tier faucht, bläht die Kehle auf oder flüchtet bei einer Annäherung. Geh zurück, lass den Weg zum Versteck frei und beobachte, ob es wieder zur vorherigen Tätigkeit zurückkehrt."],
    ["Zeitnah abklären lassen", "Das Tier frisst ungewöhnlich wenig, verliert Gewicht, hält ein Auge geschlossen oder bewegt sich auffällig. Ruf eine reptilienkundige Praxis an. Ein kurzes Video und die aktuellen Messwerte aus dem Terrarium helfen bei der Einschätzung."],
    ["Sofort zum Notdienst", "Bei Atemnot, Kollaps, Krampfanfällen oder plötzlicher Bewegungsunfähigkeit sofort eine Tierklinik kontaktieren. Warte nicht auf die nächste Fütterung oder auf eine Veränderung der Bartfarbe."],
  ],
  en: [
    ["Give the animal space", "The dragon hisses, inflates its throat or flees as you approach. Step back, keep the route to shelter clear and watch whether it resumes its previous activity."],
    ["Seek prompt advice", "The dragon eats unusually little, loses weight, keeps one eye shut or moves abnormally. Contact a reptile vet. A short video and current enclosure readings can help with assessment."],
    ["Emergency care now", "Contact an emergency clinic immediately for breathing distress, collapse, seizures or sudden inability to move. Do not wait for the next feeding or a change in beard colour."],
  ],
}
