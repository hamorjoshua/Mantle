import {
  type State,
  type Scenario,
  type Action,
  apply,
  initial,
  limit,
  masks,
  runes,
  binds,
  maskOf,
  canBind,
  pair,
  missing,
} from './rules.ts'
import { gate, glyph } from './gate.ts'
import { box, small, cap, option, between, table } from './ui.ts'

export const labels = { unitSuffix: '', journal: 'Passage', reference: 'Gates', win: 'Beyond the veil' }
export const extraRules =
  '<h3>Read the gate</h3><p>Your trace lights any matching rune above the doors. Hold a mask until “Preview only” appears. Check marks show which runes it covers together with your trace. Release to keep your turn. A quick tap wears the mask. With a keyboard, tab to a mask to preview it and press Enter to wear it.</p>'
export const progress = (s: State) => 'Gate ' + s.t + ' / ' + limit
const actionName = (_: State, a: number) =>
  masks[maskOf(a)]! + (binds(a) ? ' · Bound ' + runes[maskOf(a)] : '')
const summary = (s: State, a: number, u: State) =>
  'Needed ' +
  s.c.gates[s.t - 1]!.map((i) => runes[i]).join(', ') +
  ' · ' +
  (s.life - u.life) +
  ' lost · ' +
  u.life +
  ' life left'
const rune = (i: number) => `<span class="rune r${i}">${glyph(i)}${runes[i]}</span>`
const symbols = (ids: number[]) => box(ids.map(rune).join(''), 'symbols')
export function board(s: State, target?: Action) {
  const next = s.c.gates[s.t]
  const hint = s.bound >= 0 ? runes[s.bound] + ' stays bound' : s.t < 9 ? 'Bind on last use' : 'No new bonds'
  return (
    box(gate(s), 'gate-stage') +
    box(
      (next ? cap('Next') + symbols(next) : cap('Last gate')) +
        '<span class="preview-hint">Hold to preview</span>',
      'forecast',
    ) +
    box(
      masks
        .map((m, i) => {
          const loss = missing(s, i).length
          const off = !s.charges[i]
          const info = off ? 'Broken' : loss ? '−' + loss + ' life' : 'Safe'
          return option(
            i,
            '<i class="token t' +
              i +
              '" aria-hidden="true"></i>' +
              box(
                between('<strong>' + m + '</strong>', cap(off ? '' : s.charges[i] + ' left')) +
                  symbols(pair(i)) +
                  '<b class="' +
                  (loss && !off ? 'danger' : 'reward') +
                  '">' +
                  info +
                  '</b>' +
                  (canBind(s, i) && loss < s.life ? '<small>Bind ' + runes[i] + '?</small>' : ''),
                'mask-text',
              ),
            target === undefined ? undefined : maskOf(target),
            off,
            'pick mask',
          )
        })
        .join(''),
      'grid',
    ) +
    box(cap(hint), 'bond-note')
  )
}
export function reference(s: State) {
  return (
    '<p>A broken mask leaves its lead rune for one gate. Binding that rune keeps it forever and blocks future traces. Only one bond is possible, on gates 2–8.</p>' +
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
        : 'Gate ' +
          s.t +
          ' took your last life. ' +
          (s.bound < 0
            ? 'Try carrying a different rune.'
            : 'Your bond with ' + runes[s.bound] + ' stopped new traces. Try a different bond or stay free.'),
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
