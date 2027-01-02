import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"

import { pages, resolveRoute } from "../src/lib/navigation.ts"
import { isFavorite, toggleFavorite, clearFavorites } from "../src/lib/favorites.ts"

const root = path.resolve(import.meta.dirname, "..")

// --- Favorites library ---

test("phase7: favorites: toggle add then remove returns correct state", () => {
  clearFavorites()
  assert.equal(isFavorite("morph", "Hypo"), false)
  const added = toggleFavorite("morph", "Hypo", "Hypo", "de")
  assert.equal(added, true)
  assert.equal(isFavorite("morph", "Hypo"), true)
  const removed = toggleFavorite("morph", "Hypo", "Hypo", "de")
  assert.equal(removed, false)
  assert.equal(isFavorite("morph", "Hypo"), false)
  clearFavorites()
})

test("phase7: favorites: different keys of same kind are independent", () => {
  clearFavorites()
  toggleFavorite("morph", "Hypo", "Hypo", "de")
  toggleFavorite("morph", "Dunner", "Dunner", "de")
  assert.equal(isFavorite("morph", "Hypo"), true)
  assert.equal(isFavorite("morph", "Dunner"), true)
  toggleFavorite("morph", "Hypo", "Hypo", "de")
  assert.equal(isFavorite("morph", "Hypo"), false)
  assert.equal(isFavorite("morph", "Dunner"), true)
  clearFavorites()
})

test("phase7: favorites: kinds are independent (morph vs chapter vs food)", () => {
  clearFavorites()
  toggleFavorite("morph", "Hypo", "Hypo", "de")
  toggleFavorite("chapter", "habitat", "Lebensraum", "de")
  toggleFavorite("food", "Löwenzahn", "Löwenzahn", "de")
  assert.equal(isFavorite("morph", "Hypo"), true)
  assert.equal(isFavorite("chapter", "habitat"), true)
  assert.equal(isFavorite("food", "Löwenzahn"), true)
  assert.equal(isFavorite("chapter", "Hypo"), false)
  assert.equal(isFavorite("morph", "habitat"), false)
  clearFavorites()
})

test("phase7: favorites: clearFavorites removes everything", () => {
  clearFavorites()
  toggleFavorite("morph", "Hypo", "Hypo", "de")
  toggleFavorite("chapter", "lighting", "Licht & UVB", "de")
  clearFavorites()
  assert.equal(isFavorite("morph", "Hypo"), false)
  assert.equal(isFavorite("chapter", "lighting"), false)
})

// --- New chapter routes via navigation.ts ---

test("phase7: new chapters resolve (compare, dashboard, lampen, favorites)", () => {
  const expected = [
    ["compare", "ernaehrung"],
    ["dashboard", "meine-tiere"],
    ["lampen", "meine-tiere"],
    ["favorites", "wissen"],
  ]
  for (const [chapterId, pageId] of expected) {
    const route = resolveRoute("#" + chapterId)
    assert.equal(route.page.id, pageId, chapterId + " should be on page " + pageId)
    assert.equal(route.chapter[0], chapterId, chapterId + " chapter id mismatch")
    assert.equal(resolveRoute(route.href).chapter[0], chapterId)
  }
})

test("phase7: every chapter route round-trips (incl. new chapters)", () => {
  for (const page of pages) {
    for (const [id] of page.chapters) {
      const route = resolveRoute("#" + id)
      assert.equal(route.page.id, page.id, id + " page mismatch")
      assert.equal(resolveRoute(route.href).chapter[0], id, id + " href round-trip")
    }
  }
})

// --- PWA files ---

test("phase7: web app manifest exists and is valid JSON", () => {
  const manifestPath = path.join(root, "public/manifest.json")
  assert.ok(fs.existsSync(manifestPath), "manifest.json should exist")
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  assert.equal(manifest.name, "Pogona vitticeps — Digitaler Feldführer")
  assert.equal(manifest.short_name, "Bartagame-Feldführer")
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0)
  assert.ok(Array.isArray(manifest.shortcuts) && manifest.shortcuts.length >= 3)
  assert.equal(manifest.display, "standalone")
  assert.equal(manifest.start_url, "/pogona-vitticeps/de/")
})

test("phase7: service worker exists", () => {
  const swPath = path.join(root, "public/sw.js")
  assert.ok(fs.existsSync(swPath), "sw.js should exist")
  const sw = fs.readFileSync(swPath, "utf8")
  assert.ok(sw.includes("CACHE_NAME"), "sw should define a cache name")
  assert.ok(sw.includes("addEventListener"), "sw should register event listeners")
  assert.ok(sw.includes("skipWaiting"), "sw should call skipWaiting")
})

test("phase7: index.template.html registers service worker and links manifest", () => {
  const template = fs.readFileSync(path.join(root, "index.template.html"), "utf8")
  assert.ok(template.includes('rel="manifest"'), "template should link manifest")
  assert.ok(template.includes("navigator.serviceWorker.register"), "template should register SW")
  assert.ok(template.includes("/pogona-vitticeps/sw.js"), "template should reference sw.js")
})

test("phase7: index.html (legacy entry) registers service worker and links manifest", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8")
  assert.ok(html.includes('rel="manifest"'), "index.html should link manifest")
  assert.ok(html.includes("navigator.serviceWorker.register"), "index.html should register SW")
})
