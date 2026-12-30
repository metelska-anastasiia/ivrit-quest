import { getProgress } from '../state/progress.ts'

/** Short game sounds, synthesised so there is nothing to download. */
let ctx: AudioContext | undefined

function note(freq: number, at: number, length: number, volume = 0.12, type: OscillatorType = 'triangle') {
  if (!ctx) return
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  const t = ctx.currentTime + at
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(volume, t + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t)
  osc.stop(t + length + 0.05)
}

function play(sound: () => void, buzz?: number) {
  if (!getProgress().settings.effects) return
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    sound()
    if (buzz) navigator.vibrate?.(buzz)
  } catch {
    // Sound effects are optional.
  }
}

export const effects = {
  tap: () => play(() => note(520, 0, 0.08, 0.05, 'sine')),
  pop: () => play(() => { note(700, 0, 0.06, 0.12, 'square'); note(300, 0.03, 0.08, 0.1) }),
  correct: () => play(() => { note(659, 0, 0.16); note(880, 0.1, 0.25) }, 25),
  almost: () => play(() => { note(392, 0, 0.18, 0.07, 'sine'); note(349, 0.14, 0.25, 0.07, 'sine') }),
  win: () => play(() => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => note(f, i * 0.12, 0.35)), 60),
}
