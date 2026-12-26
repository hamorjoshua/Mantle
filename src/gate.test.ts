import assert from 'node:assert/strict'
import { test } from 'node:test'
import { apply, initial, legal, type State } from './rules.ts'
import { cases, guide, line } from './content.ts'
import { gateRunes } from './gate.ts'

test('only required runes appear, with no light until a trace or mask matches', () => {
  const start = initial(guide)
  assert.deepEqual(gateRunes(start), [
    { id: 0, source: 'unlit' },
    { id: 2, source: 'unlit' },
  ])
  assert.equal(gateRunes(start, 2)[1]?.source, 'mask')
  assert.ok(gateRunes(apply(start, 2)).every((r) => r.source === 'unlit'))
})

test('a duplicate keeps the trace lit and a complementary mask lights all three', () => {
  const s = line.slice(0, 2).reduce(apply, initial(guide))
  const sources = (a?: number) => gateRunes(s, a).map((r) => r.source)
  assert.deepEqual(sources(), ['trace', 'unlit', 'unlit'])
  assert.deepEqual(sources(0), ['trace', 'mask', 'unlit'])
  assert.deepEqual(sources(1), ['trace', 'mask', 'mask'])
  assert.deepEqual(s, line.slice(0, 2).reduce(apply, initial(guide)))
})

test('binding takes effect on the next gate and survives later masks', () => {
  const s = line.slice(0, 5).reduce(apply, initial(guide))
  assert.deepEqual(gateRunes(s, 7), gateRunes(s, 2))
  const last = line.slice(5, 9).reduce(apply, s)
  assert.deepEqual(gateRunes(last, 4), [
    { id: 0, source: 'mask' },
    { id: 2, source: 'bond' },
  ])
})

test('the number of unlit runes matches life spent on each legal choice across the casebook', () => {
  for (const c of cases) {
    let s: State = initial(c)
    while (s.status === 'live') {
      const choices = legal(s).map((a) => {
        const next = apply(s, a)
        assert.equal(gateRunes(s, a).filter((r) => r.source === 'unlit').length, s.life - next.life)
        return next
      })
      s = choices.reduce((best, next) => (best.life >= next.life ? best : next))
    }
  }
})
