import { metadata } from "./metadata"
import { chapterPath, origin, type Lang } from "./paths"
import type { Chapter } from "./navigation"

export function updateHead(id: Chapter, lang: Lang) {
  const { title, description, url, schema } = metadata(id, lang)
  document.title = title
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", url)
  for (const link of document.querySelectorAll<HTMLLinkElement>("link[hreflang]")) {
    link.href = origin + chapterPath(id, link.hreflang === "en" ? "en" : "de")
  }
  for (const [key, value] of Object.entries({
    description, "og:title": title, "og:description": description, "og:url": url,
    "og:locale": lang === "de" ? "de_DE" : "en_GB",
    "og:type": schema["@graph"][0]["@type"] === "Article" ? "article" : "website",
    "twitter:title": title, "twitter:description": description,
  })) document.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.setAttribute("content", value)
  const data = document.querySelector('script[type="application/ld+json"]')
  if (data) data.textContent = JSON.stringify(schema)
}
