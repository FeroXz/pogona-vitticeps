import { useEffect, useRef, useState, type SetStateAction } from "react"

// Never write a fallback over unreadable storage or save merely because a page mounted.
export function useLocalRecord<T>(key: string, initial: () => T, fallback: T) {
  const [loaded] = useState(() => {
    if (typeof window === "undefined") return { value: fallback, failed: false }
    try { return { value: initial(), failed: false } }
    catch { return { value: fallback, failed: true } }
  })
  const [value, setValue] = useState(loaded.value)
  const [failed, setFailed] = useState(loaded.failed)
  const last = useRef(loaded.value)
  useEffect(() => {
    function refresh() {
      try {
        last.current = initial()
        setValue(last.current)
        setFailed(false)
      } catch { setFailed(true) }
    }
    window.addEventListener("pogona-restored", refresh)
    return () => window.removeEventListener("pogona-restored", refresh)
  }, [initial])
  function update(action: SetStateAction<T>) {
    const next = typeof action === "function" ? (action as (old: T) => T)(last.current) : action
    last.current = next
    setValue(next)
    if (loaded.failed) return
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setFailed(false)
    } catch { setFailed(true) }
  }
  return [value, update, failed] as const
}
