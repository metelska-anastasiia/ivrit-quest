import type { ExerciseType, Level, Sentence, Topic, Word } from '../content/types.ts'
import { formats, type Exercise, type Pool } from './exercises.ts'
import { shuffle, weighted, type Rng } from './random.ts'

export const PASS_ACCURACY = 0.8
export const MAX_STRENGTH = 5
const ROUNDS_BEFORE_REPEAT = 2
const MAX_REPEATS_PER_TARGET = 2
export const XP = { firstTry: 10, secondTry: 5, shown: 2, comboBonus: 5, comboEvery: 5, levelBonus: 20 }

export type Strength = (wordId: string) => number

export type Step =
  | { kind: 'intro'; words: Word[] }
  | { kind: 'exercise'; exercise: Exercise; repeat: boolean }

export interface SessionPlan {
  steps: Step[]
  pool: Pool
  formats: ExerciseType[]
}

/** answering → (mistake) retrying → (mistake) shown; or → solved. */
export type Phase = 'intro' | 'answering' | 'retrying' | 'solved' | 'shown'

export interface Session extends SessionPlan {
  index: number
  phase: Phase
  /** Exercises that count towards the result; repeats are extra practice. */
  counted: number
  firstTry: number
  combo: number
  bestCombo: number
  xp: number
  repeats: Record<string, number>
  missed: string[]
  done: boolean
}

export interface WordResult { wordId: string; correct: boolean }

// ---------------------------------------------------------------- planning

interface PickState {
  pool: Pool
  formats: ExerciseType[]
  queue: ExerciseType[]
  used: Map<string, number>
  last?: { type: ExerciseType; targetId: string }
  fresh: ReadonlySet<string>
  strength: Strength
  rng: Rng
}

/** New and weak words come up more often; each use makes a word less likely to come up again. */
function weightOf(wordIds: string[], id: string, s: PickState): number {
  const need = Math.max(...wordIds.map((w) => (s.fresh.has(w) ? 2.5 : 1) * (MAX_STRENGTH + 1 - s.strength(w))))
  return need / (1 + (s.used.get(id) ?? 0)) ** 2
}

function pickExercise(s: PickState): Exercise | null {
  for (let tries = 0; tries < s.formats.length * 3; tries++) {
    if (!s.queue.length) s.queue = shuffle(s.formats, s.rng)
    let at = s.queue.findIndex((t) => t !== s.last?.type)
    if (at < 0) at = 0
    const [type] = s.queue.splice(at, 1)
    const format = formats[type]
    const items: (Word | Sentence)[] = format.unit === 'word' ? s.pool.words : s.pool.sentences
    const others = items.filter((i) => i.id !== s.last?.targetId)
    const item = weighted(others.length ? others : items, (i) => weightOf('wordIds' in i ? i.wordIds : [i.id], i.id, s), s.rng)
    const exercise = item && (format.make as (i: Word | Sentence, p: Pool, r: Rng) => Exercise | null)(item, s.pool, s.rng)
    if (!exercise) continue
    s.used.set(exercise.targetId, (s.used.get(exercise.targetId) ?? 0) + 1)
    s.last = { type, targetId: exercise.targetId }
    return exercise
  }
  return null
}

const usable = (list: ExerciseType[], audio: boolean) => list.filter((t) => audio || !formats[t].needsAudio)

export function planLevel(topic: Topic, level: Level, opts: { strength: Strength; audio: boolean; rng: Rng }): SessionPlan {
  const known = new Set<string>()
  for (const l of topic.levels) {
    if (l.id === level.id) break
    for (const st of l.stages) st.introduce?.forEach((id) => known.add(id))
  }
  const state: PickState = {
    pool: { words: [], sentences: [] }, formats: usable(level.formats, opts.audio), queue: [],
    used: new Map(), fresh: new Set(), strength: opts.strength, rng: opts.rng,
  }
  const fresh = new Set<string>()
  const steps: Step[] = []
  for (const stage of level.stages) {
    const intro = (stage.introduce ?? []).map((id) => topic.words.find((w) => w.id === id)!)
    if (intro.length) steps.push({ kind: 'intro', words: intro })
    intro.forEach((w) => { known.add(w.id); fresh.add(w.id) })
    state.fresh = fresh
    state.pool = {
      words: topic.words.filter((w) => known.has(w.id)),
      sentences: topic.sentences.filter((s) => (level.sentences?.includes(s.id) ?? true) && s.wordIds.every((id) => known.has(id))),
    }
    for (let i = 0; i < stage.rounds; i++) {
      const exercise = pickExercise(state)
      if (exercise) steps.push({ kind: 'exercise', exercise, repeat: false })
    }
  }
  return { steps, pool: state.pool, formats: state.formats }
}

/** Free practice over everything learned so far, weakest words first. */
export function planReview(
  words: Word[], sentences: Sentence[],
  opts: { strength: Strength; audio: boolean; rng: Rng; rounds?: number },
): SessionPlan {
  const list: ExerciseType[] = ['heToArt', 'artToHe', 'listen', 'pop', 'heToUk', 'ukToHe', 'pairs']
  if (sentences.length > 2) list.push('gap', 'sentenceToArt', 'listenSentence', 'build')
  const state: PickState = {
    pool: { words, sentences }, formats: usable(list, opts.audio), queue: [],
    used: new Map(), fresh: new Set(), strength: opts.strength, rng: opts.rng,
  }
  const steps: Step[] = []
  for (let i = 0; i < (opts.rounds ?? 10); i++) {
    const exercise = pickExercise(state)
    if (exercise) steps.push({ kind: 'exercise', exercise, repeat: false })
  }
  return { steps, pool: state.pool, formats: state.formats }
}

// ---------------------------------------------------------------- playing

const phaseFor = (step?: Step): Phase => (step?.kind === 'intro' ? 'intro' : 'answering')

export function startSession(plan: SessionPlan): Session {
  return {
    ...plan, index: 0, phase: phaseFor(plan.steps[0]),
    counted: plan.steps.filter((s) => s.kind === 'exercise').length,
    firstTry: 0, combo: 0, bestCombo: 0, xp: 0, repeats: {}, missed: [], done: plan.steps.length === 0,
  }
}

/** Puts the missed target back a few steps later, as a different kind of exercise. */
function withRepeat(s: Session, exercise: Exercise, targetId: string, rng: Rng): Session {
  const times = s.repeats[targetId] ?? 0
  if (times >= MAX_REPEATS_PER_TARGET) return s
  const unit = formats[exercise.type].unit
  const at = Math.min(s.index + 1 + ROUNDS_BEFORE_REPEAT, s.steps.length)
  const item = (unit === 'word' ? s.pool.words : s.pool.sentences).find((i) => i.id === targetId)
  if (!item) return s
  const neighbours = [s.steps[at - 1], s.steps[at]].map((n) => (n?.kind === 'exercise' ? n.exercise.type : ''))
  const candidates = shuffle(s.formats.filter((t) => formats[t].unit === unit && t !== 'pairs'), rng)
    .sort((a, b) => penalty(a) - penalty(b))
  function penalty(t: ExerciseType) { return (t === exercise.type ? 1 : 0) + (neighbours.includes(t) ? 1 : 0) }
  for (const type of candidates) {
    const again = (formats[type].make as (i: Word | Sentence, p: Pool, r: Rng) => Exercise | null)(item, s.pool, rng)
    if (!again) continue
    const steps = [...s.steps]
    steps.splice(at, 0, { kind: 'exercise', exercise: again, repeat: true })
    return { ...s, steps, repeats: { ...s.repeats, [targetId]: times + 1 } }
  }
  return s
}

/** `missedId` names the word that was mixed up when an exercise asks about several at once. */
export function answer(s: Session, correct: boolean, rng: Rng, missedId?: string): Session {
  const step = s.steps[s.index]
  if (step?.kind !== 'exercise' || (s.phase !== 'answering' && s.phase !== 'retrying')) return s
  if (correct) {
    const first = s.phase === 'answering'
    const combo = first ? s.combo + 1 : 0
    const bonus = first && combo % XP.comboEvery === 0 ? XP.comboBonus : 0
    return {
      ...s, phase: 'solved', combo, bestCombo: Math.max(s.bestCombo, combo),
      firstTry: s.firstTry + (first && !step.repeat ? 1 : 0),
      xp: s.xp + (first ? XP.firstTry : XP.secondTry) + bonus,
    }
  }
  if (s.phase === 'answering') {
    const target = missedId ?? step.exercise.targetId
    const missed = [...new Set([...s.missed, target])]
    return withRepeat({ ...s, phase: 'retrying', combo: 0, missed }, step.exercise, target, rng)
  }
  return { ...s, phase: 'shown', xp: s.xp + XP.shown }
}

export function next(s: Session): Session {
  if (s.phase === 'answering' || s.phase === 'retrying' || s.done) return s
  const index = s.index + 1
  if (index >= s.steps.length) return { ...s, done: true }
  return { ...s, index, phase: phaseFor(s.steps[index]) }
}

export const accuracy = (s: Session) => (s.counted ? s.firstTry / s.counted : 1)
export const starsFor = (acc: number) => (acc >= 0.95 ? 3 : acc >= PASS_ACCURACY ? 2 : 1)
