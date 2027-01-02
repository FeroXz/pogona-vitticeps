import { printSection } from "@/lib/print"
import { Printer, TriangleAlert } from "lucide-react"
import { sources } from "@/data/sources"
import { useLanguage } from "@/i18n/language-provider"

export function EmergencyCard() {
  const { isDe } = useLanguage()

  const redFlags = isDe
    ? [
        "Atemnot, Maulatmung in Ruhe, Schleim oder Bläschen an der Nase",
        "Kollaps, Krampfanfälle, Sterngucken („Stargazing“) oder Lähmung",
        "Wiederholtes erfolgloses Pressen bei trächtigem Weibchen (Legenot-Verdacht)",
        "Starke Verletzung, offene Blutung oder vermuteter Bruch",
        "Aufnahme eindeutig giftiger Pflanzen oder Insekten (z. B. Leuchtkäfer)",
      ]
    : [
        "Laboured breathing, open-mouth breathing at rest, mucus or bubbles at the nares",
        "Collapse, seizures, stargazing or sudden inability to move",
        "Repeated unproductive straining in a potentially gravid female (egg-binding risk)",
        "Severe injury, active bleeding or suspected fracture",
        "Ingestion of known toxic plants or insects (e.g. fireflies)",
      ]

  const callPrep = isDe
    ? [
        "Tierart (Pogona vitticeps), Alter und ungefähres Gewicht",
        "Seit wann die Beschwerden bestehen und wie sie sich verändert haben",
        "Temperaturwerte (Sonnenplatz/kühle Seite), UVB-Lampenmodell & Abstand",
        "Letzte Fütterung, letzter Kotabsatz, eventuelle Giftpflanzen-Probe/Foto",
      ]
    : [
        "Species (Pogona vitticeps), age and approximate weight",
        "When signs started and how they have changed",
        "Temperatures (basking/cool end), UVB lamp model & distance",
        "Last feeding, last stool, and photo/sample of any suspected toxic plant",
      ]

  const transport = isDe
    ? [
        "Ausbruchsichere, gut belüftete Box mit rutschfester Unterlage (Küchenpapier/Tuch)",
        "Kein direkter Kontakt zu Wärmequellen oder Wärmflaschen (Verbrennungsgefahr)",
        "Nichts gewaltsam ins Maul einflößen (weder Wasser noch Futter)",
      ]
    : [
        "Escape-proof, well-ventilated carrier with non-slip lining (paper towel/cloth)",
        "No direct contact with heat sources or hot-water bottles (burn risk)",
        "Never force food or water into the mouth",
      ]

  return (
    <section id="emergency" className="editorial-container my-12 scroll-mt-20">
      <div className="rounded-3xl border-2 border-accent/60 bg-accent/5 p-6 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-accent/25 mb-6">
          <div>
            <p className="font-mono text-meta uppercase tracking-[0.14em] text-accent flex items-center gap-2 mb-2">
              <TriangleAlert className="h-4 w-4" aria-hidden="true" />
              <span>{isDe ? "Notfall-Kurzansicht" : "Emergency quick card"}</span>
            </p>
            <h2 className="font-serif text-display-sm text-foreground font-normal">
              {isDe ? "Sofort handeln bei akuten Warnzeichen" : "Act fast on urgent warning signs"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => printSection("emergency")}
            className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-surface px-4 py-2 text-body-sm text-foreground hover:border-accent print:hidden"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            {isDe ? "Notfallkarte drucken" : "Print card"}
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-heading-md text-accent mb-3">
              {isDe ? "Sofort Tierklinik anrufen" : "Call an emergency vet now"}
            </h3>
            <ul className="space-y-2 text-body-sm text-foreground/90">
              {redFlags.map((item) => (
                <li key={item} className="flex items-baseline gap-2">
                  <span className="font-mono text-accent text-xs shrink-0">!</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-heading-md text-foreground mb-3">
              {isDe ? "Am Telefon bereithalten" : "Have ready for the call"}
            </h3>
            <ul className="space-y-2 text-body-sm text-foreground/90">
              {callPrep.map((item) => (
                <li key={item} className="flex items-baseline gap-2">
                  <span className="font-mono text-muted-foreground text-xs shrink-0">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-heading-md text-foreground mb-3">
              {isDe ? "Sicherer Transport" : "Safe transport"}
            </h3>
            <ul className="space-y-2 text-body-sm text-foreground/90">
              {transport.map((item) => (
                <li key={item} className="flex items-baseline gap-2">
                  <span className="font-mono text-muted-foreground text-xs shrink-0">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 pt-4 border-t border-accent/20 text-caption text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
          <span>
            {isDe
              ? "Dieser Feldführer ersetzt keine tierärztliche Diagnose."
              : "This guide does not replace veterinary diagnosis."}
          </span>
          <a href={sources.vet[1]} className="underline underline-offset-4 text-foreground/80" target="_blank" rel="noopener noreferrer">
            {sources.vet[0]}
          </a>
          <a href={sources.emergency[1]} className="underline underline-offset-4 text-foreground/80" target="_blank" rel="noopener noreferrer">
            {sources.emergency[0]}
          </a>
        </p>
      </div>
    </section>
  )
}
