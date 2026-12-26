import { type Action, type State, masks, maskOf, missing, runes, limit } from './rules.ts'
import { cap } from './ui.ts'

const glyphs = [
  'M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
  'M2 9q5-6 10 0t10 0M2 15q5-6 10 0t10 0',
  'M4 20L15 9M6 18Q1 5 20 4Q20 22 6 18',
  'M15 3A9 9 0 1 0 21 15Q9 19 15 3Z',
  'M12 22Q1 20 7 9L10 12Q15 6 12 2C25 14 20 22 12 22Z',
]
export const glyph = (i: number) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${glyphs[i]}"/></svg>`

export function gateRunes(s: State, action?: Action) {
  const dark = action === undefined ? undefined : missing(s, action)
  return s.c.gates[s.t - 1]!.map((id) => ({
    id,
    source:
      id === s.trace ? (s.bound >= 0 ? 'bond' : 'trace') : dark && !dark.includes(id) ? 'mask' : 'unlit',
  }))
}

// Use the incoming trace even on the results screen. The new one belongs to the next gate.
export function gate(s: State, action?: Action, result?: State) {
  const seals = gateRunes(s, action)
  const lit = seals.filter((seal) => seal.source !== 'unlit').length
  const loss = seals.length - lit
  const life = Math.max(0, result?.life ?? s.life)
  const trace = s.trace < 0 ? 'None' : glyph(s.trace) + runes[s.trace]
  const crossed = result ? s.t : s.t - 1
  const outcome =
    action === undefined
      ? `${lit} of ${seals.length} lit`
      : masks[maskOf(action)] + ' · ' + (loss ? '−' + loss + ' life' : 'Safe')
  const runesAbove = seals
    .map(({ id, source }) => {
      const label = runes[id] + (source === 'unlit' ? ', unlit' : ', lit by ' + source)
      return `<span class="seal r${id}" role="img" aria-label="${label}" data-source="${source}">
      <i>${glyph(id)}</i><b>${runes[id]}</b></span>`
    })
    .join('')
  return `<section class="gate" aria-label="Gate ${s.t} of ${limit}" data-safe="${!loss}">
    <div class="vital">${cap('Life')}<strong>${life}</strong><div class="rail"><i style="width:${(100 * life) / s.c.life}%"></i></div></div>
    <div class="seals">${runesAbove}</div>
    <div class="carried">${cap(s.bound >= 0 ? 'Bound' : 'Trace')}<b>${trace}</b></div>
    <div class="crossing"><h1>Gate ${s.t} <span>/ ${limit}</span></h1><span>${outcome}</span></div>
    <div class="meter"><i style="width:${(crossed * 100) / limit}%"></i></div>
  </section>`
}

// A held press is inspection only. Normal taps, keyboard activation and assistive clicks
// continue through the game's existing move handler, including the binding choice.
export function connectGate(main: HTMLElement, s: State) {
  const stage = main.querySelector<HTMLElement>('.gate-stage')!
  const hint = main.querySelector<HTMLElement>('.preview-hint')!
  const idle = hint.textContent
  const holdMs = 320
  let inspecting: HTMLButtonElement | undefined
  let timer: ReturnType<typeof setTimeout>

  function inspect(button: HTMLButtonElement) {
    if (inspecting === button) return
    inspecting?.classList.remove('inspecting')
    inspecting = button
    stage.innerHTML = gate(s, Number(button.dataset.v))
    button.classList.add('inspecting')
  }

  for (const button of main.querySelectorAll<HTMLButtonElement>('.mask:enabled')) {
    let pressedAt = 0
    let held = false
    function reset() {
      if (inspecting !== button) return
      inspecting = undefined
      button.classList.remove('inspecting')
      stage.innerHTML = gate(s)
      hint.textContent = idle
    }
    button.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'mouse' && !event.buttons) inspect(button)
    })
    button.addEventListener('pointerleave', () => {
      clearTimeout(timer)
      reset()
    })
    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible')) inspect(button)
    })
    button.addEventListener('blur', reset)
    button.addEventListener('pointerdown', (event) => {
      if (!event.isPrimary || event.button !== 0) return
      clearTimeout(timer)
      held = false
      pressedAt = event.timeStamp
      // Only reveal a touch preview once lifting the finger can no longer spend a mask.
      timer = setTimeout(() => {
        held = true
        inspect(button)
        hint.textContent = 'Preview only'
      }, holdMs)
    })
    button.addEventListener('pointerup', (event) => {
      if (!event.isPrimary) return
      clearTimeout(timer)
      held ||=
        event.timeStamp - pressedAt >= holdMs ||
        !button.contains(document.elementFromPoint(event.clientX, event.clientY))
      reset()
    })
    button.addEventListener('pointercancel', () => {
      clearTimeout(timer)
      held = true
      reset()
    })
    button.addEventListener('contextmenu', (event) => event.preventDefault())
    button.addEventListener('click', (event) => {
      reset()
      if (held && event.detail > 0) event.stopPropagation()
      held = false
    })
  }
}

export function showCrossing(main: HTMLElement, s: State, action: Action) {
  const stage = main.querySelector('.gate-stage')
  if (!stage || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  stage.insertAdjacentHTML('beforeend', gate(s, action))
  const last = stage.lastElementChild!
  last.setAttribute('aria-hidden', 'true')
  const fade = last.animate([{ opacity: 1, offset: 0.56 }, { opacity: 0 }], { duration: 440 })
  fade.onfinish = () => last.remove()
}
