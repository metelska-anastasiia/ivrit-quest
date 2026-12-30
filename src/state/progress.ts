import { useSyncExternalStore } from 'react'
import { MAX_STRENGTH, PASS_ACCURACY, starsFor } from '../engine/session.ts'

const KEY = 'ivrit-quest'

export interface LevelProgress { stars: number; best: number; plays: number }
export interface WordProgress { strength: number; seen: number; correct: number }

export interface Progress {
  version: 1
  name: string
  xp: number
  bestCombo: number
  reviews: number
  answers: number
  firstTry: number
  topics: Record<string, { levels: Record<string, LevelProgress> }>
  words: Record<string, WordProgress>
  awards: string[]
  settings: { hints: boolean; effects: boolean }
}

export const emptyProgress = (): Progress => ({
  version: 1, name: '', xp: 0, bestCombo: 0, reviews: 0, answers: 0, firstTry: 0,
  topics: {}, words: {}, awards: [], settings: { hints: true, effects: true },
})

function load(): Progress {
  const empty = emptyProgress()
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Progress> | null
    if (!saved || saved.version !== 1) return empty
    return { ...empty, ...saved, settings: { ...empty.settings, ...saved.settings } }
  } catch {
    return empty
  }
}

let current: Progress | undefined
const listeners = new Set<() => void>()

export const getProgress = (): Progress => (current ??= load())

export function update(change: (p: Progress) => Progress) {
  current = change(getProgress())
  try {
    localStorage.setItem(KEY, JSON.stringify(current))
  } catch {
    // Private mode or full storage: the game still works until it is closed.
  }
  listeners.forEach((l) => l())
}

export function useProgress(): Progress {
  return useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l) }, getProgress)
}

// ---- changes (pure, so tests can call them directly)

export const meetWords = (ids: string[]) => (p: Progress): Progress => {
  const words = { ...p.words }
  for (const id of ids) words[id] ??= { strength: 0, seen: 0, correct: 0 }
  return { ...p, words }
}

export const recordAnswer = (r: { wordIds: string[]; firstTry: boolean; xp: number; combo: number }) => (p: Progress): Progress => {
  const words = { ...p.words }
  for (const id of r.wordIds) {
    const w = words[id] ?? { strength: 0, seen: 0, correct: 0 }
    words[id] = {
      strength: Math.max(0, Math.min(MAX_STRENGTH, w.strength + (r.firstTry ? 1 : -1))),
      seen: w.seen + 1,
      correct: w.correct + (r.firstTry ? 1 : 0),
    }
  }
  return {
    ...p, words, xp: p.xp + r.xp, bestCombo: Math.max(p.bestCombo, r.combo),
    answers: p.answers + 1, firstTry: p.firstTry + (r.firstTry ? 1 : 0),
  }
}

export const finishLevel = (topicId: string, levelId: string, acc: number, bonus: number) => (p: Progress): Progress => {
  const levels = p.topics[topicId]?.levels ?? {}
  const before = levels[levelId]
  const level: LevelProgress = {
    stars: Math.max(before?.stars ?? 0, starsFor(acc)),
    best: Math.max(before?.best ?? 0, acc),
    plays: (before?.plays ?? 0) + 1,
  }
  return { ...p, xp: p.xp + bonus, topics: { ...p.topics, [topicId]: { levels: { ...levels, [levelId]: level } } } }
}

export const isMastered = (l?: LevelProgress) => !!l && l.best >= PASS_ACCURACY

/** Each explorer rank needs a bit more XP than the one before. */
export function rank(xp: number) {
  let level = 1, need = 100, rest = xp
  while (rest >= need) { rest -= need; level++; need += 50 }
  return { level, into: rest, need }
}
