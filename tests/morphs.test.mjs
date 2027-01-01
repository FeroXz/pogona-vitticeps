import { readFileSync } from "node:fs"
import { morphImages, photoLinks } from "../src/data/morphImages.ts"
import { test } from "node:test"
import assert from "node:assert/strict"
import { profiles, references, groups } from "../src/data/morphs.ts"
import { lines, loci, calculate, combine, describe } from "../src/data/genetics.ts"

test("each calculator trait, combination and label has one profile", () => {
  const names = profiles.map(p => p.name)
  assert.equal(new Set(names).size, names.length)
  for (const name of [...loci.map(l => l.name), ...lines, "Normal", "Wero", "Silkback", "Hypo Trans", "Microscale"]) {
    assert.ok(names.includes(name), name)
  }
  assert.deepEqual(profiles.filter(p => p.group === "labels").map(p => p.name), lines)
})

test("all guide entries have bilingual content and valid reference keys", () => {
  for (const profile of profiles) {
    for (const pair of [groups[profile.group], profile.model, profile.look, profile.genetics, profile.example]) {
      assert.equal(pair.length, 2, profile.name)
      for (const text of pair) {
        assert.ok(text.trim().length, profile.name)
        assert.doesNotMatch(text, /&amp;|&quot;|undefined/)
      }
    }
    assert.ok(profile.refs.length)
    for (const key of profile.refs) assert.equal(new URL(references[key][1]).protocol, "https:")
  }
})

test("the guide's examples match the calculator", () => {
  const chance = (a, b, name) => combine(calculate([a, b]).traits, false)
    .find(row => describe(row.genes, false, false) === name)?.chance ?? 0
  const het = { zero: "one", wit: "one" }
  assert.equal(chance(het, het, "Wero"), 1 / 16)
  assert.equal(chance({ wit: "two" }, { zero: "two" }, "Wero"), 0)
  assert.equal(chance({ leather: "one", rec: "two" }, {}, "Leatherback"), 0.5)
  assert.equal(chance({ hypo: "two", trans: "two" }, { hypo: "one", trans: "one" }, "Hypo Trans"), 0.25)
})

test("every morph has its own illustration with bilingual captions and a local WebP plate", () => {
  const cells = new Set()
  const plates = new Set()
  assert.deepEqual(Object.keys(morphImages).sort(), profiles.map(p => p.name).sort())
  for (const { plate, cell, caption } of Object.values(morphImages)) {
    assert.ok(Number.isInteger(cell) && cell >= 0 && cell < 6)
    assert.equal(caption.length, 2)
    assert.ok(caption.every(label => label.trim()))
    cells.add(plate + "/" + cell)
    plates.add(plate)
  }
  assert.equal(cells.size, profiles.length)
  for (const plate of plates) {
    const data = readFileSync(new URL(`../public/images/morphs/${plate}.webp`, import.meta.url))
    assert.equal(data.toString("ascii", 8, 12), "WEBP")
  }
  for (const name of Object.keys(photoLinks)) assert.ok(morphImages[name])
})
