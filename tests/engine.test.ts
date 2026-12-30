import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import manifest from '../src/audio/manifest.json'
import { collectSpeech, extraSpeech } from '../src/content/speech.ts'
import { topics } from '../src/content/registry.ts'
import type { Topic } from '../src/content/types.ts'
import { validateTopic } from '../src/content/validate.ts'
import type { Exercise } from '../src/engine/exercises.ts'
import { seeded } from '../src/engine/random.ts'
import { accuracy, answer, next, planLevel, planReview, starsFor, startSession, type SessionPlan, type Step } from '../src/engine/session.ts'
import { emptyProgress, finishLevel, isMastered, meetWords, recordAnswer } from '../src/state/progress.ts'

const colors = topics.find((t) => t.id === 'colors')!
const animals = topics.find((t) => t.id === 'animals')!
const plan = (level: number, seed = 1, audio = true) =>
  planLevel(colors, colors.levels[level - 1], { strength: () => 0, audio, rng: seeded(seed) })
const exercises = (steps: Step[]) => steps.flatMap((s) => (s.kind === 'exercise' ? [s.exercise] : []))
const seeds = Array.from({ length: 60 }, (_, i) => i + 1)

/** Checks that every exercise can be solved in exactly one way. */
function check(e: Exercise) {
  if (e.ui === 'pairs') { expect(new Set(e.pairs.map((p) => p.id)).size).toBe(4); return }
  if (e.ui === 'build') {
    const label = (id: string) => { const t = e.bank.find((b) => b.id === id)!; return t.uk ?? t.he!.he }
    expect(e.bank.length).toBeGreaterThan(e.answer.length)
    expect(e.bank.slice(0, e.answer.length).map((t) => t.id)).not.toEqual(e.answer)
    expect(new Set(e.bank.map((t) => label(t.id))).size).toBe(e.bank.length)
    return
  }
  const ids = e.options.map((o) => o.id)
  expect(new Set(ids).size).toBe(ids.length)
  expect(ids.filter((id) => id === e.answerId)).toHaveLength(1)
}

describe('content', () => {
  it.each(topics.map((t) => [t.id, t] as const))('%s has no mistakes', (_, t) => expect(validateTopic(t)).toEqual([]))

  it('colours agree with the noun in gender and number', () => {
    const line = (id: string) => colors.sentences.find((s) => s.id === `colors.this-${id}`)!.tokens.map((t) => t.he).join(' ')
    expect(line('orangeFruit')).toBe('התפוז הזה כתום')
    expect(line('apple')).toBe('התפוח הזה אדום')
    expect(line('ball')).toBe('הכדור הזה כחול')
    expect(line('banana')).toBe('הבננה הזאת צהובה')
    expect(line('cat')).toBe('החתול הזה שחור')
    expect(line('sheep')).toBe('הכבשה הזאת לבנה')
    expect(line('apples')).toBe('התפוחים האלה ירוקים')
    expect(line('bananas')).toBe('הבננות האלה צהובות')
  })

  it('animals and their colours agree in gender', () => {
    const line = (id: string) => animals.sentences.find((s) => s.id === `animals.is-${id}`)!.tokens.map((t) => t.he).join(' ')
    expect(['cat', 'catShe', 'dog', 'dogShe', 'horse', 'horseShe', 'bull', 'cow', 'mouse', 'parrot'].map(line)).toEqual(
      ['זה חתול', 'זאת חתולה', 'זה כלב', 'זאת כלבה', 'זה סוס', 'זאת סוסה', 'זה שור', 'זאת פרה', 'זה עכבר', 'זה תוכי'])
    expect(['dogShe-white', 'cat-orange', 'parrot-green', 'dog-black', 'catShe-black', 'horse-white', 'cow-purple', 'mouse-blue'].map(line)).toEqual(
      ['זאת כלבה לבנה', 'זה חתול כתום', 'זה תוכי ירוק', 'זה כלב שחור', 'זאת חתולה שחורה', 'זה סוס לבן', 'זאת פרה סגולה', 'זה עכבר כחול'])
  })
})

describe('audio', () => {
  it('every phrase has a normal and a slow recording', () => {
    const files = manifest as Record<string, { normal: string; slow?: string }>
    for (const he of [...topics.flatMap(collectSpeech), ...extraSpeech.map((t) => t.he)])
      for (const name of [files[he]?.normal, files[he]?.slow]) expect(existsSync(`public/audio/he/${name}`), he).toBe(true)
  })
})

describe('planning', () => {
  it.each([1, 2, 3, 4, 5, 6])('level %i: solvable, varied, right length', (n) => {
    const rounds = colors.levels[n - 1].stages.reduce((a, s) => a + s.rounds, 0)
    for (const seed of seeds) {
      const list = exercises(plan(n, seed).steps)
      expect(list).toHaveLength(rounds)
      list.forEach(check)
      for (let i = 1; i < list.length; i++) {
        expect(`${list[i].type}:${list[i].targetId}`).not.toBe(`${list[i - 1].type}:${list[i - 1].targetId}`)
        expect(list[i].targetId).not.toBe(list[i - 1].targetId)
      }
    }
  })

  it.each(topics.flatMap((t) => t.levels.map((l) => [`${t.id} ${l.id}`, t, l] as const)))('%s: always solvable, with and without sound', (_, t, l) => {
    const rounds = l.stages.reduce((a, s) => a + s.rounds, 0)
    for (const seed of seeds) for (const audio of [true, false]) {
      const list = exercises(planLevel(t, l, { strength: () => 0, audio, rng: seeded(seed) }).steps)
      expect(list).toHaveLength(rounds)
      list.forEach(check)
      const allowed = l.sentences && new Set(l.sentences)
      for (const e of list) if (allowed && t.sentences.some((s) => s.id === e.targetId)) expect(allowed).toContain(e.targetId)
      for (let i = 1; i < list.length; i++) expect(list[i].targetId).not.toBe(list[i - 1].targetId)
    }
  })

  it('a review of everything never shows the same picture twice', () => {
    const words = topics.flatMap((t) => t.words), sentences = topics.flatMap((t) => t.sentences)
    for (const seed of seeds) exercises(planReview(words, sentences, { strength: () => 1, audio: true, rng: seeded(seed), rounds: 20 }).steps).forEach(check)
  })

  it('never asks about a word before introducing it', () => {
    for (const seed of seeds) {
      const seen = new Set<string>()
      for (const s of plan(5, seed).steps) {
        if (s.kind === 'intro') s.words.forEach((w) => seen.add(w.id))
        else s.exercise.wordIds.filter((id) => colors.words.find((w) => w.id === id)!.group === 'thing').forEach((id) => expect(seen).toContain(id))
      }
    }
  })

  it('new words come up more often than familiar ones', () => {
    const count = { fresh: 0, old: 0 }
    for (const seed of seeds)
      for (const e of exercises(plan(3, seed).steps))
        if (e.type !== 'pairs') count[['colors.orange', 'colors.purple'].includes(e.targetId) ? 'fresh' : 'old']++
    expect(count.fresh / 2).toBeGreaterThan(count.old / 4 * 1.3)
  })

  it('leaves out listening tasks when there is no Hebrew voice', () => {
    for (const n of [1, 2, 3, 4, 5, 6])
      expect(exercises(plan(n, 3, false).steps).filter((e) => e.type === 'listen' || e.type === 'listenSentence')).toEqual([])
  })

  it('review works with a single stage of words', () => {
    const p = planReview(colors.words.slice(0, 2), [], { strength: () => 1, audio: true, rng: seeded(2) })
    expect(exercises(p.steps)).toHaveLength(10)
  })
})

describe('playing', () => {
  const first = (p: SessionPlan) => { let s = startSession(p); while (s.phase === 'intro') s = next(s); return s }

  it('first mistake: another try and the word returns later in another form', () => {
    const rng = seeded(5)
    const s = first(plan(2))
    const target = exercises(s.steps)[0]
    const after = answer(s, false, rng)
    expect(after.phase).toBe('retrying')
    expect(after.steps.length).toBe(s.steps.length + 1)
    const again = after.steps[after.index + 3]
    expect(again).toMatchObject({ kind: 'exercise', repeat: true, exercise: { targetId: target.targetId } })
    expect(next(after)).toBe(after)
  })

  it('second mistake shows the answer and still lets the child go on', () => {
    const rng = seeded(5)
    const s = answer(answer(first(plan(2)), false, rng), false, rng)
    expect(s.phase).toBe('shown')
    expect(s.xp).toBeGreaterThan(0)
    expect(next(s).index).toBe(s.index + 1)
  })

  it('always wrong still reaches the end', () => {
    const rng = seeded(9)
    for (const n of [1, 5, 6]) {
      let s = first(plan(n)), guard = 0
      while (!s.done && guard++ < 500) s = s.phase === 'answering' || s.phase === 'retrying' ? answer(s, false, rng) : next(s)
      expect(s.done).toBe(true)
      expect(accuracy(s)).toBe(0)
    }
  })

  it('all correct: three stars and combo', () => {
    let s = first(plan(6))
    while (!s.done) s = s.phase === 'answering' ? answer(s, true, seeded(1)) : next(s)
    expect(accuracy(s)).toBe(1)
    expect(s.bestCombo).toBe(15)
    expect(s.xp).toBe(15 * 10 + 3 * 5)
  })

  it('stars follow the 80% rule', () => {
    expect([1, 0.95, 0.9, 0.8, 0.79, 0].map(starsFor)).toEqual([3, 3, 2, 2, 1, 1])
  })
})

describe('progress', () => {
  it('keeps the best result and marks mastery at 80%', () => {
    let p = finishLevel('colors', '1', 0.7, 20)(emptyProgress())
    expect(isMastered(p.topics.colors.levels['1'])).toBe(false)
    p = finishLevel('colors', '1', 0.8, 20)(p)
    p = finishLevel('colors', '1', 0.2, 20)(p)
    expect(p.topics.colors.levels['1']).toEqual({ stars: 2, best: 0.8, plays: 3 })
    expect(isMastered(p.topics.colors.levels['1'])).toBe(true)
  })
  it('strength goes up and down within limits', () => {
    let p = meetWords(['a'])(emptyProgress())
    p = recordAnswer({ wordIds: ['a'], firstTry: false, xp: 0, combo: 0 })(p)
    expect(p.words.a.strength).toBe(0)
    for (let i = 0; i < 9; i++) p = recordAnswer({ wordIds: ['a'], firstTry: true, xp: 10, combo: i })(p)
    expect(p.words.a).toEqual({ strength: 5, seen: 10, correct: 9 })
  })
})

describe('new topics', () => {
  it('a topic made only of data runs in the same engine', () => {
    const word = (id: string, he: string) => ({ id: `animals.${id}`, he, nikud: he, tr: id, uk: id, group: 'animal', art: { kind: id } })
    const animals: Topic = {
      id: 'animals', title: 'Тварини', order: 2, icon: 'topicAnimals', sentences: [],
      words: [word('dog', 'כלב'), word('fish', 'דג'), word('horse', 'סוס'), word('bear', 'דוב')],
      levels: [{ id: '1', title: 'x', stages: [{ introduce: ['animals.dog', 'animals.fish', 'animals.horse', 'animals.bear'], rounds: 8 }], formats: ['heToArt', 'heToUk', 'pairs'] }],
    }
    expect(validateTopic(animals)).toEqual([])
    const list = exercises(planLevel(animals, animals.levels[0], { strength: () => 0, audio: true, rng: seeded(1) }).steps)
    expect(list).toHaveLength(8)
    list.forEach(check)
  })
})
