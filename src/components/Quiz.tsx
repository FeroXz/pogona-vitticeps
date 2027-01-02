import { useState } from "react"
import { RotateCcw, ArrowRight, CheckCircle2, XCircle } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"

interface Question {
  topicDe: string
  topicEn: string
  qDe: string
  qEn: string
  optionsDe: string[]
  optionsEn: string[]
  correct: number
  expDe: string
  expEn: string
}

const questions: Question[] = [
  {
    topicDe: "Ernährung",
    topicEn: "Diet",
    qDe: "Welche dieser Pflanzen gehört auf keinen Fall in die Futterschale?",
    qEn: "Which of these plants must never go into the food bowl?",
    optionsDe: ["Löwenzahn (Blatt & Blüte)", "Avocado", "Endivie", "Wegerich"],
    optionsEn: ["Dandelion (leaf & flower)", "Avocado", "Endive", "Plantain"],
    correct: 1,
    expDe: "Avocado ist für Bartagamen ungeeignet – auch das weiche Fruchtfleisch ohne Schale und Kern darf nicht verfüttert werden.",
    expEn: "Avocado is unsuitable for bearded dragons – even the soft flesh without skin or stone must be avoided.",
  },
  {
    topicDe: "Ernährung",
    topicEn: "Diet",
    qDe: "Warum sollte Spinat nur selten und in kleinen Mengen angeboten werden?",
    qEn: "Why should spinach be offered only sparingly and in small amounts?",
    optionsDe: [
      "Er enthält zu viel Fett",
      "Die enthaltenen Oxalate können Kalzium binden",
      "Er ist zu hart zum Kauen",
      "Er enthält kein Wasser",
    ],
    optionsEn: [
      "It contains too much fat",
      "Its oxalates can bind calcium",
      "It is too hard to chew",
      "It contains no water",
    ],
    correct: 1,
    expDe: "Spinat, Mangold und Rote-Bete-Blätter enthalten Oxalate, die im Verdauungstrakt Kalzium binden können. Besser regelmäßig Blattarten wie Endivie und Löwenzahn abwechseln.",
    expEn: "Spinach, Swiss chard and beet greens contain oxalates that can bind calcium in the digestive tract. Rotate greens such as endive and dandelion regularly instead.",
  },
  {
    topicDe: "Haltung & Messung",
    topicEn: "Husbandry",
    qDe: "Wie misst man die Oberflächentemperatur am Sonnenplatz zuverlässig?",
    qEn: "How do you reliably measure the surface temperature at the basking spot?",
    optionsDe: [
      "Durch Abschätzen mit der Hand",
      "Mit einem Infrarot-Thermometer",
      "Mit einem Hygrometer",
      "Gar nicht – die Wattzahl reicht",
    ],
    optionsEn: [
      "By estimating with your hand",
      "With an infrared thermometer",
      "With a hygrometer",
      "Not needed – bulb wattage is enough",
    ],
    correct: 1,
    expDe: "Oberflächen unter der Wärmelampe werden wärmer als die Umgebungsluft. Ein Infrarot-Thermometer misst die Oberfläche, ein abgeschirmter Fühler die Luft in der kühlen Zone.",
    expEn: "Surfaces under the heat lamp get hotter than surrounding air. Use an infrared thermometer for the basking surface and a shielded probe for cool-side air.",
  },
  {
    topicDe: "Verhalten",
    topicEn: "Behavior",
    qDe: "Was bedeutet langsames Winken mit einem Vorderbein am ehesten?",
    qEn: "What is the most accurate statement about slow arm waving?",
    optionsDe: [
      "Es beweist eindeutig ein Männchen",
      "Es ist sicher eine freundliche Begrüßung",
      "Beide Geschlechter winken – es hängt vom Kontext ab",
      "Es zeigt immer eine Atemwegsinfektion",
    ],
    optionsEn: [
      "It proves the dragon is male",
      "It is definitely a friendly greeting",
      "Both sexes wave – context matters",
      "It always signals a respiratory infection",
    ],
    correct: 2,
    expDe: "Sowohl Männchen als auch Weibchen winken – etwa gegenüber dominanten Tieren oder bei der Balz. Eine Deutung als menschliche Begrüßung trägt nicht.",
    expEn: "Both males and females can wave – for example toward a dominant animal or during courtship. It should not be read simply as a greeting.",
  },
  {
    topicDe: "Genetik",
    topicEn: "Genetics",
    qDe: "Bei Hh × Hh (z. B. Het Hypo × Het Hypo): Wie hoch ist die Trägerchance eines nicht sichtbaren Jungtiers?",
    qEn: "In Hh × Hh (e.g. Het Hypo × Het Hypo): what is the carrier chance of a non-visual offspring?",
    optionsDe: ["25 %", "50 %", "66⅔ %", "100 %"],
    optionsEn: ["25%", "50%", "66⅔%", "100%"],
    correct: 2,
    expDe: "Fällt das sichtbare Feld hh weg, bleiben drei gleich wahrscheinliche Felder (HH, Hh, Hh). Zwei davon sind Träger (Hh) → 2/3 = 66⅔ % poss. het.",
    expEn: "Once the visual hh cell is excluded, three equally likely cells remain (HH, Hh, Hh). Two of them are carriers (Hh) → 2/3 = 66⅔% poss. het.",
  },
  {
    topicDe: "Genetik & Tierschutz",
    topicEn: "Genetics & welfare",
    qDe: "Warum sollte eine Paarung zweier Leatherbacks vermieden werden?",
    qEn: "Why should pairing two Leatherbacks be avoided?",
    optionsDe: [
      "Sie legen keine Eier",
      "25 % Silkback-Risiko mit deutlich höherem Wasserverlust über die Haut",
      "Die Jungtiere werden doppelt so groß",
      "Es entstehen immer Albinos",
    ],
    optionsEn: [
      "They cannot lay eggs",
      "25% Silkback risk with roughly double the evaporative water loss",
      "Offspring grow twice as large",
      "They always produce albinos",
    ],
    correct: 1,
    expDe: "Zwei Kopien der unvollständig dominanten Leatherback-Variante ergeben einen schuppenlosen Silkback. Studien zeigen einen etwa doppelt so hohen Wasserverlust über die Haut.",
    expEn: "Two copies of the incompletely dominant Leatherback allele produce a scaleless Silkback. Research measured about twice the evaporative water loss compared with normally scaled dragons.",
  },
  {
    topicDe: "Biologie",
    topicEn: "Biology",
    qDe: "Wie wirkt sich eine sehr hohe Bruttemperatur (≥ 32 °C) bei Pogona vitticeps aus?",
    qEn: "What can very high incubation temperatures (≥ 32 °C) cause in Pogona vitticeps?",
    optionsDe: [
      "Gar keinen Einfluss",
      "ZZ-Embryonen können sich zu fruchtbaren Weibchen entwickeln",
      "Alle Tiere werden Männchen",
      "Die Eier brauchen doppelt so lange",
    ],
    optionsEn: [
      "No effect at all",
      "ZZ embryos can develop as fertile females",
      "All hatchlings become male",
      "Eggs take twice as long to hatch",
    ],
    correct: 1,
    expDe: "Holleley et al. (2015) wiesen nach, dass hohe Bruttemperaturen die genetische Geschlechtsbestimmung (ZZ) überschreiben können und ZZ-Weibchen auch im Freiland vorkommen.",
    expEn: "Holleley et al. (2015) showed that high incubation temperatures can override genetic sex (ZZ), and ZZ females occur in wild populations too.",
  },
  {
    topicDe: "Anatomie",
    topicEn: "Anatomy",
    qDe: "Kann eine Zentralbartagame ihren Schwanz bei Gefahr abwerfen?",
    qEn: "Can a central bearded dragon drop its tail when threatened?",
    optionsDe: [
      "Ja, er wächst in zwei Wochen nach",
      "Nur als Jungtier",
      "Nein (keine Autotomie) – Verletzungen sind dauerhaft",
      "Nur im Winter",
    ],
    optionsEn: [
      "Yes, it regrows in two weeks",
      "Only as a juvenile",
      "No (non-autotomous) – injuries are permanent",
      "Only during winter",
    ],
    correct: 2,
    expDe: "Der Schwanz dient als Fettspeicher und für Gleichgewicht beim Klettern. Er ist nicht abwerfbar; ein Verlust heilt nicht mit einem neuen Schwanz nach.",
    expEn: "The tail stores fat and aids balance when climbing. It is non-autotomous, so any loss is permanent.",
  },
]

export function Quiz() {
  const { isDe } = useLanguage()
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const current = questions[index]

  const choose = (optIdx: number) => {
    if (selected !== null) return
    setSelected(optIdx)
    if (optIdx === current.correct) setScore((s) => s + 1)
  }

  const next = () => {
    if (index + 1 >= questions.length) {
      setFinished(true)
    } else {
      setIndex((i) => i + 1)
      setSelected(null)
    }
  }

  const restart = () => {
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  const options = isDe ? current.optionsDe : current.optionsEn

  return (
    <div id="quiz" className="border border-border rounded-2xl bg-surface p-5 sm:p-8 scroll-mt-20">
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
        <div>
          <p className="folio-kicker mb-1">{isDe ? "Wissens-Check" : "Knowledge check"}</p>
          <h3 className="font-serif text-heading-lg text-foreground">
            {isDe ? "Bartagamen-Quiz" : "Bearded Dragon Quiz"}
          </h3>
        </div>
        {!finished && (
          <span className="font-mono text-[11px] text-muted-foreground tabular">
            {index + 1} / {questions.length} · {isDe ? "Punkte:" : "Score:"} {score}
          </span>
        )}
      </div>

      {finished ? (
        <div className="py-6 text-center space-y-4">
          <p className="font-serif text-[2.5rem] text-accent tabular leading-none">
            {score} / {questions.length}
          </p>
          <p className="text-body text-foreground">
            {score === questions.length
              ? isDe
                ? "Perfekt – alle Fragen richtig beantwortet!"
                : "Perfect score – every question answered correctly!"
              : score >= 6
              ? isDe
                ? "Starkes Ergebnis! Du kennst die wichtigsten Grundlagen."
                : "Great result! You know the core fundamentals well."
              : isDe
              ? "Guter Start – lies die Erklärungen noch einmal in Ruhe durch."
              : "Good start – revisit the relevant chapters to lock these in."}
          </p>
          <button type="button" onClick={restart} className="btn btn-primary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{isDe ? "Nochmal spielen" : "Try again"}</span>
          </button>
        </div>
      ) : (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent mb-2">
            {isDe ? current.topicDe : current.topicEn}
          </p>
          <p className="font-serif text-heading-md text-foreground mb-5 leading-snug">
            {isDe ? current.qDe : current.qEn}
          </p>

          <div className="space-y-2.5">
            {options.map((opt, idx) => {
              const isPicked = selected === idx
              const isCorrect = idx === current.correct
              let style = "border-border bg-background hover:border-foreground/50 text-foreground"
              if (selected !== null) {
                if (isCorrect) style = "border-forest bg-forest/10 text-foreground"
                else if (isPicked) style = "border-accent bg-accent/10 text-foreground"
                else style = "border-border/60 bg-background/60 text-muted-foreground"
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selected !== null}
                  onClick={() => choose(idx)}
                  className={`w-full text-left rounded-xl border px-4 py-3 text-body-sm flex items-center justify-between gap-3 transition-colors ${style}`}
                >
                  <span>{opt}</span>
                  {selected !== null && isCorrect && (
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0" aria-hidden="true" />
                  )}
                  {selected !== null && isPicked && !isCorrect && (
                    <XCircle className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                  )}
                </button>
              )
            })}
          </div>

          {selected !== null && (
            <div className="mt-5 pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-body-sm text-muted-foreground leading-relaxed max-w-[60ch]">
                <strong className={selected === current.correct ? "text-forest" : "text-accent"}>
                  {selected === current.correct
                    ? isDe ? "Richtig! " : "Correct! "
                    : isDe ? "Nicht ganz: " : "Not quite: "}
                </strong>
                {isDe ? current.expDe : current.expEn}
              </p>
              <button type="button" onClick={next} className="btn btn-primary shrink-0">
                <span>{index + 1 >= questions.length ? (isDe ? "Ergebnis" : "Results") : (isDe ? "Weiter" : "Next")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
