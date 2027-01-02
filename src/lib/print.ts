export function printSection(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  const clear = () => {
    target.removeAttribute("data-print")
    window.removeEventListener("afterprint", clear)
  }
  document.querySelectorAll("[data-print]").forEach(node => node.removeAttribute("data-print"))
  target.setAttribute("data-print", "")
  window.addEventListener("afterprint", clear)
  try { window.print() } catch (error) { clear(); throw error }
}
