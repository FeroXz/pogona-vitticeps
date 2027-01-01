import { test } from "node:test"
import assert from "node:assert/strict"
import { calculate, carrierIfUnaffected, combine, cross, describe, loci } from "../src/data/genetics.ts"

const close = (x, y) => assert.ok(Math.abs(x - y) < 1e-10, x + " vs " + y)
const chance = (a,b,n) => cross(a,b).find(o => o.copies === n)?.chance ?? 0
const result = (a, b, full = false) => Object.fromEntries(combine(calculate([a, b]).traits, full)
  .map(row => [describe(row.genes, full, false), row.chance]))

test("all state pairs are symmetric and sum to one", () => {
  const values = ["clear", "one", "two", "half", "thirds"]
  for (const a of values) for (const b of values) {
    close(cross(a,b).reduce((s, v) => s + v.chance, 0), 1)
    for (const n of [0,1,2]) close(chance(a,b,n), chance(b,a,n))
  }
})
test("possible carriers and unknowns", () => {
  close(chance("thirds","thirds",2), 1/9)
  close(chance("half","two",2), 1/4)
  assert.equal(cross("unknown","one"), null)
  const r = calculate([{ zero:"unknown", trans:"one" }, { zero:"two" }])
  assert.deepEqual(r.unknown, ["Zero"])
  assert.equal(r.traits.length, 1)
})
test("het x het distinguishes carriers from visual outcomes", () => {
  const p = { hypo:"one" }
  assert.equal(result(p,p).Hypo, 0.25)
  assert.equal(result(p,p)["No visible modelled traits"], 0.75)
  assert.equal(result(p,p,true)["Het Hypo"], 0.5)
  assert.equal(result({hypo:"two"},{},true)["Het Hypo"], 1)
})
test("dominant and incomplete dominant models differ", () => {
  const d = { dunner:"one" }, l = { leather:"one" }
  assert.equal(result(d,d).Dunner, 0.75)
  assert.equal(result(d,d,true)["Dunner (2×)"], 0.25)
  assert.equal(result(l,l).Silkback, 0.25)
  assert.equal(result(l,l).Leatherback, 0.5)
})
test("compound morphs require the right combination", () => {
  const p = { zero:"one", wit:"one" }
  assert.equal(result(p,p).Wero, 1/16)
  assert.equal(result({zero:"two"},{wit:"two"},true)["Het Zero · Het Witblits"],1)
  assert.equal(result({hypo:"two",trans:"two"},{hypo:"one",trans:"one"})["Hypo Trans"],1/4)
  assert.equal(result({leather:"one",rec:"two"},{rec:"two"}).Microscale,1/2)
})
test("full nine-locus cross preserves mass and unique labels in both languages", () => {
  const p = Object.fromEntries(loci.map(l => [l.id, "one"]))
  const { traits } = calculate([p,p])
  for (const full of [true,false]) {
    const rows = combine(traits,full)
    assert.equal(rows.length,full ? 3**9 : 3*2**8)
    close(rows.reduce((s,v) => s+v.chance,0),1)
    for (const de of [true,false]) assert.equal(new Set(rows.map(r => describe(r.genes,full,de))).size, rows.length)
  }
})
test("carrier share is conditional on not having two copies", () => {
  close(carrierIfUnaffected(cross("one", "one")), 2 / 3)
  assert.equal(carrierIfUnaffected(cross("two", "two")), null)
  assert.equal(carrierIfUnaffected(cross("two", "clear")), 1)
})
