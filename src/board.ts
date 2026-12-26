import {
  type State,
  type Scenario,
  type Action,
  apply,
  initial,
  limit,
  masks,
  runes,
  pair,
  missing,
} from './rules.ts'
import { box, stat, small, cap, option, between, table } from './ui.ts'

export const labels = { unitSuffix: '', journal: 'Passage', reference: 'Gates', win: 'Beyond the veil' }
export const extraRules = ''
export const progress = (s: State) => 'Gate ' + s.t + ' / ' + limit
const actionName = (_: State, a: number) => masks[a]!
const summary = (s: State, a: number, u: State) =>
  'Needed ' +
  s.c.gates[s.t - 1]!.map((i) => runes[i]).join(', ') +
  ' · ' +
  (s.life - u.life) +
  ' lost · ' +
  u.life +
  ' life left'
const glyphs = [
  'M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
  'M2 9q5-6 10 0t10 0M2 15q5-6 10 0t10 0',
  'M4 20L15 9M6 18Q1 5 20 4Q20 22 6 18',
  'M15 3A9 9 0 1 0 21 15Q9 19 15 3Z',
  'M12 22Q1 20 7 9L10 12Q15 6 12 2C25 14 20 22 12 22Z',
]
const rune = (i: number) =>
  '<span class="rune r' +
  i +
  '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
  glyphs[i] +
  '"/></svg>' +
  runes[i] +
  '</span>'
const symbols = (ids: number[]) => box(ids.map(rune).join(''), 'symbols')
const life = (s: State) =>
  box(
    box(
      stat('Life', s.life, s.c.life) +
        box(cap('Trace') + (s.trace === -1 ? small('None') : symbols([s.trace])), 'trace'),
      'stats',
    ),
  )
export function board(s: State, target?: Action) {
  const next = s.c.gates[s.t]
  return (
    life(s) +
    box(
      between(cap('Gate ' + s.t), symbols(s.c.gates[s.t - 1]!)) +
        (next ? between(cap('Next'), symbols(next)) : ''),
      'callout',
    ) +
    cap('Wear a mask · First rune lingers') +
    box(
      masks
        .map((m, i) => {
          const loss = missing(s, i).length
          const off = !s.charges[i]
          const info = off ? 'Broken' : loss ? '−' + loss + ' life' : 'Safe'
          return option(
            i,
            between('<strong>' + m + '</strong>', cap(s.charges[i] + ' left')) +
              symbols(pair(i)) +
              '<b class="' +
              (loss && !off ? 'danger' : 'reward') +
              '">' +
              info +
              '</b>',
            target,
            off,
            'pick mask',
          )
        })
        .join(''),
      'grid',
    )
  )
}
export function reference(s: State) {
  return (
    '<p>The first rune of a mask joins you at the next gate, even when the mask breaks.</p>' +
    table(
      ['Gate', 'Required runes'],
      s.c.gates.map((g, i) => [i + 1, symbols(g)]),
      s.t - 1,
    )
  )
}
export function result(s: State) {
  return {
    reason:
      s.status === 'won'
        ? 'The ten gates close behind you. Even without a mask, you can still feel the wind.'
        : 'Gate ' + s.t + ' took your last life. Try carrying a different rune from the previous gate.',
    details: life(s),
  }
}

export function history(c: Scenario, path: Action[]) {
  let s = initial(c)
  const rows = path.map((a) => {
    const next = apply(s, a)
    const entry = box(
      between(cap(progress(s)), '<b>' + actionName(s, a) + '</b>') + small(summary(s, a, next)),
    )
    s = next
    return entry
  })
  return rows.reverse().join('')
}
