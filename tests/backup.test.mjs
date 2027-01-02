import test from "node:test"
import assert from "node:assert/strict"
import { keys, parseBackup, recoveryKey, replaceBackup, snapshot } from "../src/lib/backup.ts"

const profile = {
  id: "a", name: "Ada", morph: "", hatchDate: "",
  entries: [{ id: "1", date: "2024-02-29", weight: 120, note: "" }],
}
const fixture = {
  version: 2, exportedAt: "2026-03-16T00:00:00.000Z",
  profiles: [profile], checklists: { "purchase-0": true }, sitter: { name: "Ada" },
}
const parse = data => parseBackup(JSON.stringify(data))
test("valid v2 files and empty optional records round-trip", () => {
  assert.deepEqual(parse(fixture), fixture)
  assert.deepEqual(parse({ ...fixture, sitter: {}, checklists: {} }).profiles, [profile])
})
test("reject empty, partial or incompatible backups before writing", () => {
  for (const value of [{}, null, { profiles: [profile] }, { ...fixture, version: 3 },
    { ...fixture, checklists: { "arrival-0": "yes" } }, { ...fixture, sitter: { vet: 9 } },
    { ...fixture, profiles: [] }, { ...fixture, profiles: [profile, profile] }]) {
    assert.throws(() => parse(value))
  }
})
test("reject impossible dates, invalid weights, missing notes and duplicate IDs", () => {
  for (const patch of [{date: "2025-02-29"}, { weight: -1 }, { weight: "150" }, { note: null }, {id:""}]) {
    assert.throws(() => parse({...fixture, profiles: [{...profile, entries: [{...profile.entries[0], ...patch}]}]}))
  }
  assert.throws(() => parse({...fixture, profiles: [{...profile, entries: [...profile.entries, ...profile.entries]}]}))
})
function storage(failAt) {
  const values = new Map([[keys.sitter, "{}"], [recoveryKey, "old"]])
  let writes = 0
  return {
    values, getItem: key => values.get(key) ?? null, removeItem: key => values.delete(key),
    setItem(key, value) {
      if (++writes === failAt) throw Error("quota")
      values.set(key, value)
    },
  }
}
test("a failed write at any step restores all original keys", () => {
  for (const i of [1,2,3,4]) {
    const store = storage(i)
    const before = new Map(store.values)
    assert.throws(() => replaceBackup(store, fixture, snapshot(store, [profile])), /quota/)
    assert.deepEqual(store.values, before)
  }
})
test("recovery swaps all three records and preserves a reverse copy", () => {
  const store = storage()
  const previous = snapshot(store, [{...profile, name: "Luna"}])
  replaceBackup(store, fixture, previous)
  const copy = parseBackup(store.getItem(recoveryKey))
  assert.deepEqual(copy, previous)
  replaceBackup(store, copy, fixture)
  for (const [field,key] of Object.entries(keys)) assert.deepEqual(JSON.parse(store.getItem(key)), previous[field])
  assert.deepEqual(parseBackup(store.getItem(recoveryKey)), fixture)
})
