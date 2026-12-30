import { useSyncExternalStore } from 'react'
import manifest from './manifest.json'

/**
 * Hebrew speech. A recorded file is used when there is one; otherwise the phone's own
 * Hebrew voice. With neither, nothing is spoken: a non-Hebrew voice is never substituted.
 */
const files = manifest as Record<string, { normal: string; slow?: string }>
const base = new URL('./audio/he/', document.baseURI).href
/** The single-file build carries the recordings inside the page, as base64 by file name. */
const embedded = (globalThis as { __ivritAudio?: Record<string, string> }).__ivritAudio
const source = (name: string) => (embedded?.[name] ? `data:audio/mpeg;base64,${embedded[name]}` : base + name)
const SLOW = 0.45
const PAUSE_BETWEEN_WORDS = 280

let voice: SpeechSynthesisVoice | undefined
const listeners = new Set<() => void>()

/** Android reports "he_IL" and some engines still use the old code "iw". */
const isHebrew = (v: SpeechSynthesisVoice) => /^(he|iw)([-_]|$)/i.test(v.lang)

function findVoice() {
  const found = window.speechSynthesis?.getVoices().filter(isHebrew) ?? []
  const best = found.find((v) => v.localService && /enhanced|premium|natural/i.test(v.name)) ?? found.find((v) => v.localService) ?? found[0]
  if (best !== voice) {
    voice = best
    listeners.forEach((l) => l())
  }
}
if ('speechSynthesis' in window) {
  findVoice()
  speechSynthesis.addEventListener?.('voiceschanged', findVoice)
  // Some browsers load voices late and never fire the event.
  ;[300, 1200, 3000].forEach((ms) => setTimeout(findVoice, ms))
}

export const canSpeak = (he: string) => he in files || !!voice
export type VoiceStatus = 'files' | 'device' | 'none'
const hasFiles = Object.keys(files).length > 0
export const voiceStatus = (): VoiceStatus => (hasFiles ? 'files' : voice ? 'device' : 'none')

export const useVoiceStatus = () =>
  useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l) }, voiceStatus)

// One shared element: iOS allows later playback only on an element first played inside a tap.
const player = new Audio()
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='
let unlocked = false
export function unlockAudio() {
  if (unlocked) return
  unlocked = true
  if (hasFiles) {
    player.src = SILENCE
    player.play().catch(() => {})
  }
}

let turn = 0
let finish: (() => void) | undefined

export function stopSpeaking() {
  turn++
  player.pause()
  finish?.()
  window.speechSynthesis?.cancel()
}

/** Resolves when the phrase ends, is interrupted, or cannot be spoken. */
export function speak(he: string, slow = false): Promise<void> {
  stopSpeaking()
  const mine = turn
  const file = files[he]
  if (file) {
    return new Promise((resolve) => {
      finish = resolve
      player.onended = () => resolve()
      // A file that cannot be loaded falls back to the phone's Hebrew voice.
      player.onerror = () => { if (mine === turn) void speakWithDevice(he, slow).then(resolve) }
      player.src = source(slow && file.slow ? file.slow : file.normal)
      player.playbackRate = slow && !file.slow ? 0.8 : 1
      player.play().catch((e: Error) => { if (e.name === 'NotAllowedError') resolve() })
    })
  }
  return speakWithDevice(he, slow)
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/**
 * Some phone voices barely react to `rate`, so slow speech also says a sentence
 * word by word, with a pause after each word.
 */
async function speakWithDevice(he: string, slow: boolean): Promise<void> {
  const mine = turn
  // Safari drops an utterance queued in the same tick as cancel().
  await wait(60)
  for (const part of slow ? he.split(' ') : [he]) {
    if (mine !== turn) return
    const started = await utter(part, slow ? SLOW : 0.9)
    // A voice that refuses the slow rate still has to say the word.
    if (!started && slow && mine === turn) await utter(part, 0.8)
    if (slow) await wait(PAUSE_BETWEEN_WORDS)
  }
}

/** Kept here because some browsers drop an utterance nobody refers to, and its events with it. */
let speaking: SpeechSynthesisUtterance | undefined

/** Resolves to false when the voice did not start at all. */
function utter(text: string, rate: number): Promise<boolean> {
  if (!voice) return Promise.resolve(true)
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text)
    let started = false
    const mine = turn
    speaking = u
    u.voice = voice!
    u.lang = 'he-IL'
    u.rate = rate
    u.onstart = () => { started = true }
    u.onend = () => resolve(true)
    u.onerror = () => resolve(started || mine !== turn)
    speechSynthesis.speak(speaking)
    setTimeout(() => {
      if (started || mine !== turn || speechSynthesis.speaking) return
      speechSynthesis.cancel()
      resolve(false)
    }, 1500)
  })
}
