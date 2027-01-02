import { pages, resolveRoute } from "../src/lib/navigation.ts"
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"

import { getTaxonomyData } from "../src/data/taxonomy.ts"
import { getDietData } from "../src/data/diet.ts"
import { getBiologyData } from "../src/data/biology.ts"
import { getCareData } from "../src/data/care.ts"
import { getConservationData } from "../src/data/conservation.ts"

const root = path.resolve(import.meta.dirname, "..")

test("DE and EN data arrays have identical lengths across all content modules", () => {
  const taxDe = getTaxonomyData("de"), taxEn = getTaxonomyData("en")
  assert.equal(taxDe.taxonomy.length, taxEn.taxonomy.length)
  assert.equal(taxDe.quickFacts.length, taxEn.quickFacts.length)
  assert.equal(taxDe.temperatureZones.length, taxEn.temperatureZones.length)

  const dietDe = getDietData("de"), dietEn = getDietData("en")
  assert.equal(dietDe.plantFoods.length, dietEn.plantFoods.length)
  assert.equal(dietDe.animalFoods.length, dietEn.animalFoods.length)
  assert.equal(dietDe.supplements.length, dietEn.supplements.length)
  assert.equal(dietDe.feedingSchedule.length, dietEn.feedingSchedule.length)
  assert.equal(dietDe.toxicFoods.length, dietEn.toxicFoods.length)

  const bioDe = getBiologyData("de"), bioEn = getBiologyData("en")
  assert.equal(bioDe.anatomy.length, bioEn.anatomy.length)
  assert.equal(bioDe.reproduction.length, bioEn.reproduction.length)
  assert.equal(bioDe.healthIssues.length, bioEn.healthIssues.length)

  const careDe = getCareData("de"), careEn = getCareData("en")
  assert.equal(careDe.enclosureSpecs.length, careEn.enclosureSpecs.length)
  assert.equal(careDe.lightingSpecs.length, careEn.lightingSpecs.length)
  assert.equal(careDe.substrateOptions.length, careEn.substrateOptions.length)
  assert.equal(careDe.furniture.length, careEn.furniture.length)
  assert.equal(careDe.dosAndDonts.do.length, careEn.dosAndDonts.do.length)
  assert.equal(careDe.dosAndDonts.dont.length, careEn.dosAndDonts.dont.length)
  assert.equal(careDe.legalDE.length, careEn.legalDE.length)

  const consDe = getConservationData("de"), consEn = getConservationData("en")
  assert.equal(consDe.threats.length, consEn.threats.length)
  assert.equal(consDe.researchProjects.length, consEn.researchProjects.length)
  assert.equal(consDe.howToHelp.length, consEn.howToHelp.length)
  assert.equal(consDe.purchasingChecklist.length, consEn.purchasingChecklist.length)
})

test("every chapter has a unique, round-trippable bilingual route", () => {
  const ids = new Set()
  for (const page of pages) {
    for (const [id, de, en] of page.chapters) {
      assert.ok(de && en && !ids.has(id))
      ids.add(id)
      const route = resolveRoute("#" + id)
      assert.equal(route.page.id, page.id)
      assert.equal(resolveRoute(route.href).chapter[0], id)
    }
  }
})

test("legacy links open the corresponding new chapters and keep search details", () => {
  for (const [hash, id] of Object.entries({
    "#/naturgeschichte": "habitat", "#/naturgeschichte#diet": "diet",
    "#/praxis": "tools", "#/praxis#learn": "quiz", "#/haltung#planner": "planner",
    "#/gesundheit#reproduction": "reproduction", "#/praxis#sources": "sources",
    "#biology?item=1": "conditions", "#/haltung#arrival": "arrival",
    "#/praxis#care-log": "care-log", "#/unknown": "hero",
  })) assert.equal(resolveRoute(hash).chapter[0], id)
  const route = resolveRoute("#/naturgeschichte#diet?item=L%C3%B6wenzahn")
  assert.equal(resolveRoute(route.href).detail, "Löwenzahn")
})

test("all fixed links in the header and footer still resolve", () => {
  for (const name of ["Header", "Footer", "Hero", "MorphGuide"]) {
    const source = fs.readFileSync(path.join(root, "src/components", name + ".tsx"), "utf8")
    for (const [, hash] of source.matchAll(/href="#([^"]+)"/g)) {
      if (hash !== "/") assert.notEqual(resolveRoute("#" + hash).chapter[0], "hero", hash)
    }
  }
})
