import { useSyncExternalStore } from 'react'
import manifest from './manifest.json'

/**
 * Hebrew speech. A recorded file is used when there is one; otherwise the phone's own
 * Hebrew voice. With neither, nothing is spoken: a non-Hebrew voice is never substituted.
 */
const files = manifest as Record<string, { normal: string; slow?: string }>
const base = new URL('./audio/he/', document.baseURI).href
const SLOW = 0.6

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

export function stopSpeaking() {
  turn++
  player.pause()
  window.speechSynthesis?.cancel()
}

/** Resolves when the phrase ends, is interrupted, or cannot be spoken. */
export function speak(he: string, slow = false): Promise<void> {
  stopSpeaking()
  const mine = turn
  const file = files[he]
  if (file) {
    return new Promise((resolve) => {
      player.onended = player.onpause = () => resolve()
      player.onerror = () => { if (mine === turn) void speakWithDevice(he, slow).then(resolve); else resolve() }
      player.src = base + (slow && file.slow ? file.slow : file.normal)
      player.playbackRate = slow && !file.slow ? 0.75 : 1
      player.play().catch(() => resolve())
    })
  }
  return speakWithDevice(he, slow)
}

function speakWithDevice(he: string, slow: boolean): Promise<void> {
  if (!voice) return Promise.resolve()
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(he)
    u.voice = voice!
    u.lang = 'he-IL'
    u.rate = slow ? SLOW : 0.9
    u.onend = u.onerror = () => resolve()
    // Safari drops an utterance queued in the same tick as cancel().
    setTimeout(() => speechSynthesis.speak(u), 60)
  })
}
