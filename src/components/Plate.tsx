import type { ReactNode } from "react"

export function Plate({ name, children }: { name: "hero" | "habitat", children: ReactNode }) {
  const hero = name === "hero"
  const sizes = hero ? "(min-width: 1200px) 536px, (min-width: 1024px) 46vw, 95vw" : "(min-width: 1200px) 1120px, 95vw"
  const variants = (format: string) => [480, 768, hero ? 1248 : 1344].map(width =>
    import.meta.env.BASE_URL + "images/" + name + "-" + width + "." + format + " " + width + "w").join(", ")
  return <picture>
    {import.meta.env.PROD && <>
      <source type="image/avif" srcSet={variants("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={variants("webp")} sizes={sizes} />
    </>}
    {children}
  </picture>
}
