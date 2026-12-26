export type Action = number
export type Status = 'live' | 'won' | 'lost'

export const limit = 10
export type Scenario = { life: number; gates: number[][] }
export type State = { c: Scenario; t: number; charges: number[]; trace: number; bound: number; life: number; status: Status }
export const masks = ['Fox', 'Owl', 'Stag', 'Hare', 'Lynx']
export const runes = ['Sun', 'Tide', 'Leaf', 'Moon', 'Fire']
// The first rune of each mask lingers for one more crossing.
export const pair = (a: number) => [a, (a + 1) % 5]
export function initial(c: Scenario): State {
  return { c, t: 1, charges: masks.map(() => 2), trace: -1, bound: -1, life: c.life, status: 'live' }
}
// Actions 0–4 wear the mask normally. Add five to bind its last charge.
// Old saves still replay as a sequence of unbound choices.
export const maskOf = (a: Action) => a % masks.length
export const binds = (a: Action) => a >= masks.length
export function canBind(s: State, i: number) {
  return s.status === 'live' && s.bound < 0 && s.charges[i] === 1 && s.t < limit - 1
}
export const legal = (s: State) => {
  if (s.status !== 'live') return []
  const ids = s.charges.flatMap((n, i) => n > 0 ? [i] : [])
  return ids.concat(ids.filter(i => canBind(s,i)).map(i => i + masks.length))
}
export function missing(s: State, a: Action) {
  const keys = pair(maskOf(a)).concat(s.trace)
  return s.c.gates[s.t - 1]!.filter((i) => !keys.includes(i))
}
export function apply(s: State, a: Action): State {
  if (!legal(s).includes(a)) throw Error('Mask spent or binding unavailable')
  const life = s.life - missing(s, a).length
  const charges = s.charges.slice()
  const i = maskOf(a)
  charges[i]!--
  const status: Status = life <= 0 ? 'lost' : s.t === limit ? 'won' : 'live'
  const bound = binds(a) ? i : s.bound
  return { ...s, charges, life, bound, trace: bound < 0 ? i : bound, t: s.t + Number(status === 'live'), status }
}
