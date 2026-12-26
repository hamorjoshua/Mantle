import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { cases } from './content.ts'
import { initial, legal, apply, type State, type Scenario } from './rules.ts'

const chapter = cases.slice(24)

test('chapter and independent sample stay distinct and solvable', () => {
  const rows = (name: string) =>
    (
      JSON.parse(readFileSync(new URL('../audit/' + name + '.json', import.meta.url), 'utf8')) as {
        rows: { c: Scenario; path: number[] }[]
      }
    ).rows
  const shipped = rows('build')
  const audit = rows('blind')
  assert.deepEqual(
    shipped.map((x) => x.c),
    chapter,
  )
  assert.equal(audit.length, 24)
  const all = cases.concat(audit.map((x) => x.c))
  assert.equal(new Set(all.map((x) => JSON.stringify(x))).size, all.length)
  for (const { c, path } of audit) assert.equal(path.reduce(apply, initial(c)).status, 'won')
})

import { binds } from './rules.ts'
test('some sequences require early binding, some late, and some never', () => {
  for (const [i, c] of chapter.entries()) {
    let layer = [{ s: initial(c), at: 0 }]
    const times = new Set<number>()
    for (let t = 1; t <= 10; t++) {
      const next = new Map<string, { s: State; at: number }>()
      for (const { s, at } of layer)
        for (const a of legal(s)) {
          const u = apply(s, a),
            when = binds(a) ? t : at
          if (u.status === 'won') times.add(when)
          if (u.status === 'live')
            next.set([u.life, ...u.charges, u.bound, u.trace, when].join(), { s: u, at: when })
        }
      layer = [...next.values()]
    }
    assert.ok(times.size > 0)
    for (const t of times) assert.equal(t === 0 ? 2 : t <= 4 ? 0 : 1, i % 3)
  }
})
