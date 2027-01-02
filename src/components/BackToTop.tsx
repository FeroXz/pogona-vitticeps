import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"
import { useLanguage } from "@/i18n/language-provider"

export function BackToTop() {
  const { isDe } = useLanguage()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => { document.getElementById("main-content")?.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: "auto" }) }}
      aria-label={isDe ? "Nach oben scrollen" : "Back to top"}
      className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full border border-border bg-surface/95 text-foreground shadow-md hover:border-accent hover:text-accent transition-colors print:hidden"
    >
      <ArrowUp className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
    </button>
  )
}
