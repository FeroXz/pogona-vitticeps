import test from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync, statSync } from "node:fs"
import sharp from "sharp"

const read = file => readFileSync(file, "utf8")
const base = "https://feroxz.github.io/pogona-vitticeps/"
const urls = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])

test("all localized chapters are complete, distinct and cross-linked", () => {
  const titles = new Set(), descriptions = new Set()
  assert.equal(new Set(urls).size, 76)
  for (const url of urls) {
    assert.ok(url.startsWith(base))
    const path = url.slice(base.length)
    const html = read(path + "index.html")
    assert.ok(html.includes('<html lang="' + path.split("/")[0] + '">'))
    assert.equal(html.match(/<h1\b/g)?.length, 1, url)
    assert.doesNotMatch(html, /chapter-loading|<!--\$\?|<!--\$!|<div hidden id="S:/)
    assert.ok(html.includes('rel="canonical" href="' + url + '"'))
    const graph = JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])["@graph"]
    assert.equal(graph[0].url, url)
    assert.equal(graph[1]["@type"], "BreadcrumbList")
    titles.add(html.match(/<title>(.+?)<\/title>/)[1])
    descriptions.add(html.match(/name="description" content="(.+?)"/)[1])
    for (const lang of ["de", "en", "x-default"]) {
      const target = html.split('hreflang="' + lang + '" href="')[1]?.split('"')[0]
      assert.ok(urls.includes(target), url)
      assert.ok(read(target.slice(base.length) + "index.html").includes('rel="alternate" hreflang="' + path.split("/")[0] + '" href="' + url + '"'))
    }
    for (const [, ref] of html.matchAll(/(?:href|src)="(\/pogona-vitticeps\/[^"]*)"/g)) {
      const file = new URL(ref, base).pathname.slice(new URL(base).pathname.length)
      assert.ok(existsSync(file.endsWith("/") ? file + "index.html" : file), ref)
    }
  }
  assert.equal(titles.size, urls.length)
  assert.equal(descriptions.size, urls.length)
  assert.equal(read("index.html"), read("de/index.html"))
})

test("home page excludes heavy tools and serves smaller responsive images", async () => {
  assert.doesNotMatch(read("index.html"), /(?:src|href)="[^"]*assets\/(?:genetics|GlobalSearch|CareLog|FieldNotes)-/i)
  for (const [image, max] of [["hero", 1248], ["habitat", 1344]]) {
    for (const width of [480, 768, max]) {
      for (const format of ["avif", "webp"]) {
        const file = "images/" + image + "-" + width + "." + format
        assert.equal((await sharp(file).metadata()).width, width)
        assert.ok(statSync(file).size < statSync("images/" + image + "-plate.jpg").size)
      }
    }
  }
})
