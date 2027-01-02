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

test("all Header and Footer internal hash links target existing section IDs or InfoTabs", () => {
  const srcDir = path.join(root, "src")
  const files = []
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (entry.name.endsWith(".tsx")) files.push(full)
    }
  }
  walk(srcDir)

  const knownIds = new Set(["habitat", "diet", "behavior", "biology"])
  const knownRoutes = new Set(["", "overview", "naturgeschichte", "genetik", "haltung", "gesundheit", "praxis"])
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8")
    for (const match of content.matchAll(/\bid="([^"]+)"/g)) {
      knownIds.add(match[1])
    }
  }

  for (const navFile of ["Header.tsx", "Footer.tsx"]) {
    const content = fs.readFileSync(path.join(srcDir, "components", navFile), "utf8")
    for (const match of content.matchAll(/href:\s*"#([^"]*)"/g)) {
      const target = match[1]
      if (target.startsWith("/")) {
        const route = target.slice(1).split("#")[0]
        assert.ok(knownRoutes.has(route), `${navFile} links to unknown route #${target}`)
      } else {
        assert.ok(knownIds.has(target), `${navFile} links to unknown anchor #${target}`)
      }
    }
  }
})
