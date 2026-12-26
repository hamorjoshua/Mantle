import type { Action, Scenario } from './rules.ts'
export { limit } from './rules.ts'
export const id = 'mantle'
export const name = 'Mantle'
export const title = 'The Parasite'
export const unit = 'Gate'
export const goal = 'Slip between five animal masks. Carry one rune from each disguise to survive ten gates.'
export const help =
  '<h3>Cross ten gates</h3><p>Choose one mask per gate. Its two runes and the trace from your previous mask cover matching symbols. Each missing rune costs one life. You must finish with at least one life.</p>\n <h3>Borrow a trace</h3><p>The first rune printed on a mask stays for exactly one more gate, replacing the previous trace. A trace survives even if its mask breaks. Duplicate symbols offer no extra protection.</p>\n <h3>Two uses each</h3><p>Every mask breaks after its second use. You can wear it twice in a row. Read the gate list before spending the last use of a mask.</p>'
export const lessons = [
  'Wear Stag. Leaf matches, but Sun is missing. The first rune, Leaf, travels with you.',
  'Choose Fox. It costs one life now and carries Sun forward to the three-rune gate.',
  'Owl brings Tide and Leaf. Your borrowed Sun completes the gate without damage.',
  'Hare brings Moon and Fire. The Tide trace fills the gap.',
  'Use Lynx for Sun. Losing a life here keeps Fox available for a later gate.',
  'Take Stag’s final use. Fire from Lynx covers Fire here. Tide costs one life.',
  'Hare matches both runes. Its Moon trace will stay even though the mask breaks.',
  'Spend Fox on this perfect match. Only two masks remain.',
  'Choose Owl. The Tide trace it leaves is the key to the last gate.',
  'Lynx supplies Sun. The last trace supplies Tide, so you emerge safely.',
]
export const guide: Scenario = {
  life: 7,
  gates: [
    [0, 2],
    [0, 4],
    [0, 1, 2],
    [1, 3, 4],
    [0, 1],
    [1, 4],
    [3, 4],
    [0, 1],
    [1, 2],
    [0, 1],
  ],
}
export const line: Action[] = [2, 0, 1, 3, 4, 2, 3, 0, 1, 4]
// Practice starts partway through a separate scenario.
export const practice: { scenario: Scenario; prefix: Action[]; hint: string }[] = [
  {
    scenario: {
      life: 6,
      gates: [
        [2, 3],
        [3, 4],
        [0, 1],
        [1, 4],
        [0, 4],
        [1, 2, 3],
        [2, 4],
        [2, 4],
        [0, 1, 4],
        [0, 4],
      ],
    },
    prefix: [2, 1, 4, 0, 3, 1, 2, 4],
    hint: 'Two masks remain. Check which trace you want to carry into the last gate.',
  },
  {
    scenario: {
      life: 5,
      gates: [
        [0, 1],
        [2, 4],
        [2, 3],
        [0, 1, 3],
        [1, 2],
        [1, 2],
        [0, 4],
        [1, 4],
        [0, 1],
        [0, 2],
      ],
    },
    prefix: [4, 2, 3, 0, 1, 1],
    hint: 'Four gates remain. Compare the lead rune on each mask with the symbols one gate ahead.',
  },
]
// Keep these in order. Case numbers identify local saves and playtest records.
// prettier-ignore
export const cases: Scenario[] = [
  {"life":8,"gates":[[0,2],[1,4],[2,3,4],[1,4],[1,2,4],[0,1,4],[1,3],[1,4],[0,3],[0,3,4]]},
  {"life":5,"gates":[[1,2],[0,3],[2,4],[1,3],[0,2,3],[1,2],[1,2],[0,1],[1,2],[1,3]]},
  {"life":7,"gates":[[0,2],[3,4],[0,1],[0,1,4],[1,4],[1,2],[1,3,4],[0,3],[0,1,3],[1,3]]},
  {"life":8,"gates":[[0,1],[0,2],[1,3],[1,4],[1,3],[0,1],[0,2],[0,1,3],[0,1,4],[0,1,2]]},
  {"life":4,"gates":[[3,4],[1,3],[0,4],[1,4],[0,4],[0,4],[0,2,3],[2,3],[0,4],[2,3]]},
  {"life":7,"gates":[[0,2],[1,4],[0,2],[0,1],[0,2,3],[1,4],[2,4],[1,3],[0,2],[0,1,2]]},
  {"life":6,"gates":[[1,3],[1,4],[0,1],[1,2],[2,4],[1,4],[2,4],[0,4],[3,4],[1,2]]},
  {"life":5,"gates":[[0,2],[0,2,3],[3,4],[1,2],[0,2],[1,4],[0,3],[0,4],[2,4],[0,1]]},
  {"life":5,"gates":[[1,2],[0,2,3],[1,2],[0,3,4],[0,4],[0,2],[1,3],[0,2,4],[0,4],[1,2,4]]},
  {"life":7,"gates":[[1,2],[2,3],[0,3],[0,2],[1,4],[0,1,3],[1,2,4],[1,3],[1,2,3],[1,2,4]]},
  {"life":4,"gates":[[1,3],[0,3],[2,3],[0,4],[1,4],[1,3],[3,4],[1,4],[2,3,4],[1,2]]},
  {"life":5,"gates":[[1,3],[1,2],[1,2],[0,4],[0,4],[0,2],[1,3],[1,3],[1,4],[0,1,2]]},
  {"life":5,"gates":[[0,2],[0,3],[0,2,4],[1,4],[0,1],[3,4],[0,2],[2,4],[1,3,4],[0,2]]},
  {"life":4,"gates":[[0,1],[0,1],[0,1,4],[3,4],[1,2],[0,2],[0,2],[0,1,4],[0,4],[1,2,3]]},
  {"life":6,"gates":[[0,4],[1,3,4],[2,3,4],[1,2,4],[1,3],[0,3],[2,4],[1,4],[1,4],[0,1,4]]},
  {"life":6,"gates":[[0,2],[1,2,4],[0,3],[0,3,4],[1,3],[0,1],[0,3,4],[0,1],[2,4],[0,3]]},
  {"life":5,"gates":[[0,3],[0,2,3],[0,2,3],[2,3],[0,2,3],[0,3,4],[3,4],[1,4],[1,3,4],[1,3,4]]},
  {"life":4,"gates":[[1,2],[0,1,2],[0,4],[1,2,4],[2,4],[2,3],[3,4],[0,3,4],[2,3,4],[1,4]]},
  {"life":5,"gates":[[2,3],[1,2],[1,2,4],[1,4],[1,2,4],[0,1,2],[2,3],[0,1,2],[0,1,2],[1,3,4]]},
  {"life":5,"gates":[[0,3],[0,1,2],[0,3,4],[2,3,4],[0,1],[1,3],[0,4],[0,1],[0,2,4],[2,3,4]]},
  {"life":3,"gates":[[0,3],[0,4],[2,4],[0,1,4],[0,3],[3,4],[0,3],[0,2],[1,3,4],[1,3]]},
  {"life":5,"gates":[[1,3],[0,3,4],[1,3,4],[1,3],[0,1,2],[2,3,4],[1,2],[0,1,4],[2,3],[2,3]]},
  {"life":5,"gates":[[0,2],[0,1],[0,3,4],[0,2],[0,4],[0,1,2],[1,2,4],[0,4],[0,1,2],[1,3,4]]},
  {"life":4,"gates":[[0,4],[0,1,2],[0,2],[0,4],[1,2],[0,4],[0,2],[2,4],[1,2,3],[1,2,4]]}
]
