import assert from 'node:assert/strict'
import { test } from 'node:test'
import { guide, line } from './content.ts'
import { initial, apply, legal, missing } from './rules.ts'
test('a trace replaces the previous one and only the lead rune persists', () => {
  const s = apply(initial(guide), 2)
  assert.equal(s.trace, 2)
  const next = apply(s, 0)
  assert.equal(next.trace, 0)
  assert.deepEqual(missing(next, 1), [])
  assert.deepEqual(missing(next, 0), [2])
})
test('last charge leaves a trace but a broken mask cannot be worn', () => {
  const s = apply(apply(initial(guide), 1), 1)
  assert.equal(s.trace, 1)
  assert.ok(!legal(s).includes(1))
  assert.throws(() => apply(s, 1))
})
test('missing a single symbol with one life ends the run', () => {
  const s = apply(initial({ ...guide, life: 1 }), line[0]!)
  assert.equal(s.life, 0)
  assert.equal(s.status, 'lost')
})
test('a bond replaces later traces, costs a last charge and cannot be replaced', () => {
  const s = line.slice(0, 5).reduce(apply, initial(guide))
  assert.throws(() => apply(initial(guide), 7))
  assert.ok(legal(s).includes(7))
  const bound = apply(s, 7)
  const free = apply(s, 2)
  assert.equal(bound.life, free.life)
  assert.equal(bound.trace, free.trace)
  assert.ok(legal(bound).every((i) => i < 5))
  assert.equal(apply(bound, 3).trace, 2)
  assert.equal(apply(free, 3).trace, 3)
  assert.equal(bound.charges[2], 0)
  assert.throws(() => apply(bound, 8))
  assert.ok(legal({ ...s, t: 9 }).every((i) => i < 5))
})
