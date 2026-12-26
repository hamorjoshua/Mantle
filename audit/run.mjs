// Node 24. No dependencies. This file does not enter the production bundle.
import * as r from '../src/rules.ts'
import { cases, guide, practice } from '../src/content.ts'
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
const { apply, initial, legal, limit } = r
const all = (n, f = (i) => i) => Array.from({ length: n }, (_, i) => f(i))
let seed = Number(process.argv[2]) >>> 0
assert(seed, 'Supply a positive nonzero seed')
function rand(n) {
  seed ^= seed << 13
  seed ^= seed >>> 17
  seed ^= seed << 5
  return (seed >>> 0) % n
}
function sample(n, k) {
  const bag = all(n)
  return all(k, () => bag.splice(rand(bag.length), 1)[0])
}
const choose = (arr) => arr[rand(arr.length)]
const sum = (xs) => xs.reduce((x, y) => x + y, 0)
// Find the shortest opening for a particular suffix policy. Retain one
// representative for each future-equivalent state at the same depth.
function handoff(c, policy = greedy) {
  const cache = new Map()
  function succeeds(s) {
    if (s.status !== 'live') return s.status === 'won'
    const key = s.t + '|' + signature(s)
    if (!cache.has(key)) cache.set(key, succeeds(apply(s, policy(s))))
    return cache.get(key)
  }
  let frontier = [initial(c)]
  for (let t = 0; t < limit; t++) {
    const next = new Map()
    let finish = false
    for (const s of frontier) {
      if (succeeds(s)) return t
      for (const a of legal(s)) {
        const u = apply(s, a)
        if (u.status === 'won') finish = true
        if (u.status === 'live') next.set(signature(u), u)
      }
    }
    if (finish) return t + 1
    frontier = [...next.values()]
  }
  throw Error('Unsolvable')
}
function best(s, score) {
  let top = -Infinity,
    action
  for (const a of legal(s)) {
    const v = score(s, a)
    if (v > top) {
      action = a
      top = v
    }
  }
  return action
}
const greedy = (s) => best(s, value)
function ahead(s, a) {
  const u = apply(s, a)
  if (u.status !== 'live') return u.status === 'won' ? 1e5 : -1e5
  return (
    value(s, a) +
    Math.max(
      ...legal(u).map((b) => {
        const end = apply(u, b).status
        return end === 'won' ? 1e4 : end === 'lost' ? -1e4 : value(u, b)
      }),
    )
  )
}
function route(c, policy) {
  let s = initial(c)
  while (s.status === 'live') s = apply(s, policy(s))
  return +(s.status === 'won')
}
const signature = (s) => s.charges + ':' + s.trace + ':' + s.bound + ':' + s.life
const keyOf = (c) => JSON.stringify(c.gates)
const floor = 5
const value = (s, a) => -r.missing(s, a).length
function tactical(s) {
  const a = greedy(s)
  return r.canBind(s, a) ? a + 5 : a
}
function generate(i) {
  const anchor = rand(5),
    start = 2 + rand(5)
  const c = {
    life: 31,
    gates: all(10, (t) => {
      const g = sample(5, 2 + rand(2))
      if (t >= start && !g.includes(anchor) && rand(5) < 4) g[0] = anchor
      return g.sort()
    }),
  }
  // Cheapest damage per binding turn. A binding on gate 9 or 10 has no
  // future effect and is excluded by the engine.
  let layer = [{ s: initial(c), at: 0, path: [] }]
  for (let t = 1; t <= 10; t++) {
    const next = new Map()
    for (const { s, at, path } of layer)
      for (const a of legal(s)) {
        const u = apply(s, a),
          when = r.binds(a) ? t : at
        const k = u.charges + ':' + u.trace + ':' + u.bound + ':' + when
        if (!next.has(k) || next.get(k).s.life < u.life) next.set(k, { s: u, at: when, path: [...path, a] })
      }
    layer = [...next.values()]
  }
  const cost = Math.min(...layer.map((x) => 31 - x.s.life))
  if (cost < 1) return
  c.life = cost + 1
  const good = layer.filter((x) => x.s.life === 31 - cost)
  const turns = [...new Set(good.map((x) => x.at))].sort()
  const type = i % 3
  if (type === 0 && !(turns[0] >= 2 && turns.at(-1) <= 4)) return
  if (type === 1 && turns[0] < 5) return
  if (type === 2 && !(turns.length === 1 && turns[0] === 0)) return
  return { c, path: choose(good).path, turns }
}
const mode = process.argv[3] ?? 'blind'
assert(['build', 'blind'].includes(mode))
const rows = []
const seen = new Set(
  [...(mode === 'build' ? cases.slice(0, 24) : cases), guide, ...practice.map((x) => x.scenario)].map(keyOf),
)
const wanted = mode === 'blind' ? 24 : 12
let attempts = 0
while (rows.length < wanted) {
  if (++attempts > 200000) throw Error('Generation stalled')
  const x = generate(rows.length)
  if (!x || seen.has(keyOf(x.c))) continue
  const { c, path } = x
  assert.equal(path.reduce(apply, initial(c)).status, 'won')
  const cutoff = handoff(c)
  if (
    mode === 'build' &&
    (cutoff < floor ||
      route(c, tactical) ||
      route(c, (s) => best(s, ahead)) ||
      rows.some((y) => String(y.path) === String(path)))
  )
    continue
  seen.add(keyOf(c))
  rows.push({ ...x, cutoff })
}
// Selection is complete. All policies and suffix probes use identical cases.
for (const x of rows) {
  const { c, path } = x
  x.greedy = route(c, greedy)
  x.two = route(c, (s) => best(s, ahead))
  x.tactical = route(c, tactical)
  x.first = route(c, (s) => legal(s)[0])
  x.random = 0
  for (let i = 0; i < 100; i++) {
    const s = path.slice(0, -3).reduce(apply, initial(c))
    let u = s
    while (u.status === 'live') u = apply(u, choose(legal(u)))
    if (u.status === 'won') x.random++
  }
}
console.log({
  attempts,
  count: rows.length,
  hand: rows.map((x) => x.cutoff),
  wins: ['greedy', 'two', 'tactical', 'first', 'random'].map((k) => sum(rows.map((row) => row[k]))),
})
writeFileSync(
  new URL('./' + mode + '.json', import.meta.url),
  JSON.stringify({ seed: Number(process.argv[2]), attempts, rows }, null, 2) + '\n',
)
