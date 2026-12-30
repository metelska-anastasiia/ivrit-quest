import { besideGap } from '../content/speech.ts'
import {
  joinHebrew, joinUkrainian, type ArtRef, type ExerciseType, type HebrewText, type Sentence, type Word,
} from '../content/types.ts'
import { sample, shuffle, type Rng } from './random.ts'

/** What an answer button or a prompt shows. Views render these; they know nothing about topics. */
export type Face =
  | { kind: 'he'; text: HebrewText }
  | { kind: 'uk'; text: string }
  | { kind: 'art'; art: ArtRef }

export interface Option { id: string; face: Face }

export interface Token { id: string; he?: HebrewText; uk?: string }

interface Base {
  type: ExerciseType
  /** Word or sentence being asked about. */
  targetId: string
  wordIds: string[]
  /** What to do, in a few words. */
  task: string
  /** Spoken when the exercise opens. */
  speakFirst?: HebrewText
  /** Spoken and shown once the exercise is over. */
  solution: { he: HebrewText; uk: string; art?: ArtRef }
}
export interface ChoiceExercise extends Base {
  ui: 'choice' | 'pop'
  prompt: Face | { kind: 'sound' } | { kind: 'gap'; tokens: HebrewText[]; index: number; art: ArtRef }
  options: Option[]
  answerId: string
}
export interface PairsExercise extends Base {
  ui: 'pairs'
  pairs: { id: string; he: HebrewText; art: ArtRef }[]
}
export interface BuildExercise extends Base {
  ui: 'build'
  rtl: boolean
  prompt: Face
  art: ArtRef
  bank: Token[]
  answer: string[]
}
export type Exercise = ChoiceExercise | PairsExercise | BuildExercise

export interface Pool { words: Word[]; sentences: Sentence[] }

interface Format<T> {
  unit: 'word' | 'sentence'
  /** Cannot be solved without sound, so it is skipped on phones with no Hebrew voice. */
  needsAudio?: boolean
  /** Returns null when there is not enough material yet. */
  make(item: T, pool: Pool, rng: Rng): Exercise | null
}

const he = (text: HebrewText): Face => ({ kind: 'he', text })
const uk = (text: string): Face => ({ kind: 'uk', text })
const art = (ref: ArtRef): Face => ({ kind: 'art', art: ref })

function wordChoice(
  type: ExerciseType, task: string,
  prompt: (w: Word) => ChoiceExercise['prompt'], face: (w: Word) => Face,
  extra: { speak?: boolean; ui?: 'pop' } = {},
): Format<Word>['make'] {
  return (word, pool, rng) => {
    const others = sample(pool.words.filter((w) => w.group === word.group && w.id !== word.id), 3, rng)
    if (!others.length) return null
    return {
      ui: extra.ui ?? 'choice', type, task, targetId: word.id, wordIds: [word.id],
      speakFirst: extra.speak ? word : undefined,
      solution: { he: word, uk: word.uk, art: word.art },
      prompt: prompt(word), answerId: word.id,
      options: shuffle([word, ...others], rng).map((w) => ({ id: w.id, face: face(w) })),
    }
  }
}

const solve = (s: Sentence) => ({ he: joinHebrew(s.tokens), uk: joinUkrainian(s.uk), art: s.art })
const artKey = (a: ArtRef) => `${a.kind}:${a.tint ?? ''}`

function sentencePictures(type: ExerciseType, task: string, sound: boolean): Format<Sentence>['make'] {
  return (s, pool, rng) => {
    const recoloured = sample(s.altArt ?? [], 1, rng)
    const other = shuffle(pool.sentences.filter((x) => x.id !== s.id), rng).map((x) => x.art)
    // Two sentences may share a picture; it must not be offered twice.
    const seen = new Set([artKey(s.art)])
    const wrong = [...recoloured, ...other].filter((a) => !seen.has(artKey(a)) && seen.add(artKey(a))).slice(0, 3)
    if (wrong.length < 2) return null
    const solution = solve(s)
    return {
      ui: 'choice', type, task, targetId: s.id, wordIds: s.wordIds, speakFirst: solution.he, solution,
      prompt: sound ? { kind: 'sound' } : he(solution.he), answerId: artKey(s.art),
      options: shuffle([s.art, ...wrong], rng).map((a) => ({ id: artKey(a), face: art(a) })),
    }
  }
}

function bank(tokens: Omit<Token, 'id'>[], wrong: Omit<Token, 'id'>[], rng: Rng) {
  const right = tokens.map((t, i) => ({ ...t, id: `t${i}` }))
  const answer = right.map((t) => t.id)
  const all = [...right, ...wrong.map((t, i) => ({ ...t, id: `x${i}` }))]
  let mixed = shuffle(all, rng)
  // Never hand over the sentence already in order.
  if (answer.every((id, i) => mixed[i].id === id)) mixed = [...mixed.slice(1), mixed[0]]
  return { bank: mixed, answer }
}

/** Every kind of exercise. To add one: a new entry here, plus a view if none of the three fits. */
export const formats: { [K in ExerciseType]: Format<Word> | Format<Sentence> } = {
  heToArt: { unit: 'word', make: wordChoice('heToArt', 'Знайди', (w) => he(w), (w) => art(w.art), { speak: true }) },
  artToHe: { unit: 'word', make: wordChoice('artToHe', 'Як це івритом?', (w) => art(w.art), (w) => he(w)) },
  listen: { unit: 'word', needsAudio: true, make: wordChoice('listen', 'Послухай і знайди', () => ({ kind: 'sound' }), (w) => art(w.art), { speak: true }) },
  pop: { unit: 'word', make: wordChoice('pop', 'Лопни бульбашку', (w) => he(w), (w) => art(w.art), { speak: true, ui: 'pop' }) },
  heToUk: { unit: 'word', make: wordChoice('heToUk', 'Що це означає?', (w) => he(w), (w) => uk(w.uk), { speak: true }) },
  ukToHe: { unit: 'word', make: wordChoice('ukToHe', 'Як це івритом?', (w) => uk(w.uk), (w) => he(w)) },
  pairs: {
    unit: 'word',
    make: (word: Word, pool: Pool, rng: Rng) => {
      const others = sample(pool.words.filter((w) => w.group === word.group && w.id !== word.id), 3, rng)
      if (others.length < 3) return null
      const chosen = [word, ...others]
      return {
        ui: 'pairs', type: 'pairs', task: 'Знайди пари', targetId: word.id, wordIds: chosen.map((w) => w.id),
        solution: { he: word, uk: word.uk, art: word.art },
        pairs: chosen.map((w) => ({ id: w.id, he: w, art: w.art })),
      }
    },
  } satisfies Format<Word>,
  gap: {
    unit: 'sentence',
    make: (s: Sentence, _pool: Pool, rng: Rng) => {
      const right = s.tokens[s.gap.index]
      return {
        ui: 'choice', type: 'gap', task: 'Яке слово сховалося?', targetId: s.id, wordIds: s.wordIds,
        speakFirst: besideGap(s.tokens, s.gap.index), solution: solve(s),
        prompt: { kind: 'gap', tokens: s.tokens, index: s.gap.index, art: s.art }, answerId: right.he,
        options: shuffle([right, ...sample(s.gap.distractors, 2, rng)], rng).map((t) => ({ id: t.he, face: he(t) })),
      }
    },
  } satisfies Format<Sentence>,
  sentenceToArt: { unit: 'sentence', make: sentencePictures('sentenceToArt', 'Знайди малюнок', false) },
  listenSentence: { unit: 'sentence', needsAudio: true, make: sentencePictures('listenSentence', 'Послухай і знайди', true) },
  build: {
    unit: 'sentence',
    make: (s: Sentence, _pool: Pool, rng: Rng) => {
      const solution = solve(s)
      return {
        ui: 'build', type: 'build', rtl: true, task: 'Склади речення', targetId: s.id, wordIds: s.wordIds, solution,
        prompt: uk(solution.uk), art: s.art,
        ...bank(s.tokens.map((t) => ({ he: t })), sample(s.gap.distractors, 1, rng).map((t) => ({ he: t })), rng),
      }
    },
  } satisfies Format<Sentence>,
  translate: {
    unit: 'sentence',
    make: (s: Sentence, _pool: Pool, rng: Rng) => {
      const solution = solve(s)
      return {
        ui: 'build', type: 'translate', rtl: false, task: 'Переклади', targetId: s.id, wordIds: s.wordIds,
        speakFirst: solution.he, solution, prompt: he(solution.he), art: s.art,
        ...bank(s.uk.map((t) => ({ uk: t })), sample(s.ukDistractors, 2, rng).map((t) => ({ uk: t })), rng),
      }
    },
  } satisfies Format<Sentence>,
}
