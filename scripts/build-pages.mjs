import { execSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { build } from "vite"

execSync("npx tsc -b", { stdio: "inherit" })
await build()
await Promise.all([
  import("./images.mjs"),
  build({ build: {
    ssr: "src/prerender.tsx", outDir: "dist-ssr", copyPublicDir: false,
    rolldownOptions: { output: { entryFileNames: "prerender.mjs" } },
  } }),
])

const { render, routes, metadata, chapterPath, base, origin } = await import("../dist-ssr/prerender.mjs")
const template = fs.readFileSync("dist/index.html", "utf8")
const escape = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;")
const urls = []
const languages = ["de", "en"]

function write(relative, data) {
  const target = path.join("dist", relative)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, data)
}

for (const id of routes) {
  const alternatives = [...languages, "x-default"].map(lang =>
    'hreflang="' + lang + '" href="' + origin + chapterPath(id, lang === "en" ? "en" : "de") + '"')
  for (const lang of languages) {
    const { title, description, url, image, schema } = metadata(id, lang)
    const head = [
      '<title>' + escape(title) + '</title>',
      '<meta name="description" content="' + escape(description) + '" />',
      '<link rel="sitemap" type="application/xml" href="' + origin + base + 'sitemap.xml" />',
      '<link rel="canonical" href="' + url + '" />',
      ...alternatives.map(a => '<link rel="alternate" ' + a + ' />'),
      ...Object.entries({
        "og:type": schema["@graph"][0]["@type"] === "Article" ? "article" : "website",
        "og:locale": lang === "de" ? "de_DE" : "en_GB", "og:site_name": "Pogona vitticeps",
        "og:title": title, "og:description": description, "og:image": image, "og:url": url,
        "og:image:width": "1200", "og:image:height": "630",
        "twitter:card": "summary_large_image", "twitter:title": title,
        "twitter:description": description, "twitter:image": image,
      }).map(([key,value]) => '<meta ' + (key.startsWith("og:") ? 'property' : 'name') + '="' + key + '" content="' + escape(value) + '" />'),
      '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll("<", "\\u003c") + '</script>',
    ].join("\n    ")
    const markup = await render(id, lang)
    if (!markup.includes("<h1") || markup.includes("chapter-loading")) throw Error("Incomplete chapter " + url)
    const html = template.replace('<html lang="de">', '<html lang="' + lang + '">')
      .replace(/<meta\s+name="description"[^>]*>/, "")
      .replace(/<title>.*?<\/title>/, () => head)
      .replace('<div id="root"></div>', () => '<div id="root" data-chapter="' + id + '" data-lang="' + lang + '">' + markup + '</div>')
    write(chapterPath(id, lang).slice(base.length) + "index.html", html)
    if (lang === "de" && id === "hero") write("index.html", html)
    urls.push('<url><loc>' + url + '</loc><lastmod>' + schema["@graph"][0].dateModified + '</lastmod>' + alternatives.map(a => '<xhtml:link rel="alternate" ' + a + ' />').join("") + '</url>')
  }
}
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls.join("\n") + '\n</urlset>\n')
write("robots.txt", "User-agent: *\nAllow: " + base + "\nSitemap: " + origin + base + "sitemap.xml\n")

// Publish only after all pages render. Preserve source files and unrelated folders.
for (const entry of fs.readdirSync("dist")) {
  if (entry === "assets") fs.rmSync("assets", { recursive: true, force: true })
  fs.cpSync(path.join("dist", entry), entry, { recursive: true, force: true })
}
console.log("Generated " + urls.length + " localized pages and the legacy entry point.")
