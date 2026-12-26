export type Action = number
export type Status = 'live' | 'won' | 'lost'

export const limit = 10
export type Scenario = { life: number; gates: number[][] }
export type State = { c: Scenario; t: number; charges: number[]; trace: number; life: number; status: Status }
export const masks = ['Fox', 'Owl', 'Stag', 'Hare', 'Lynx']
export const runes = ['Sun', 'Tide', 'Leaf', 'Moon', 'Fire']
// The first rune of each mask lingers for one more crossing.
export const pair = (a: number) => [a, (a + 1) % 5]
export function initial(c: Scenario): State {
  return { c, t: 1, charges: masks.map(() => 2), trace: -1, life: c.life, status: 'live' }
}
export const legal = (s: State) =>
  s.status === 'live' ? s.charges.flatMap((n, i) => (n > 0 ? [i] : [])) : []
export function missing(s: State, a: Action) {
  const keys = pair(a).concat(s.trace)
  return s.c.gates[s.t - 1]!.filter((i) => !keys.includes(i))
}
export function apply(s: State, a: Action): State {
  if (!legal(s).includes(a)) throw Error('Mask spent or crossing over')
  const life = s.life - missing(s, a).length
  const charges = s.charges.slice()
  charges[a]!--
  const status: Status = life <= 0 ? 'lost' : s.t === limit ? 'won' : 'live'
  return { ...s, charges, life, trace: a, t: s.t + Number(status === 'live'), status }
}
