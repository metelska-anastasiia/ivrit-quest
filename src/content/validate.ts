import type { Topic } from './types.ts'

/** Returns human-readable content mistakes. Run by the tests for every topic. */
export function validateTopic(topic: Topic): string[] {
  const errors: string[] = []
  const words = new Map(topic.words.map((w) => [w.id, w]))
  const sentences = new Set(topic.sentences.map((s) => s.id))
  if (words.size !== topic.words.length) errors.push('duplicate word id')
  for (const w of topic.words) {
    if (!w.id.startsWith(`${topic.id}.`)) errors.push(`${w.id}: id must start with "${topic.id}."`)
    if (/[\u0591-\u05C7]/.test(w.he)) errors.push(`${w.id}: "he" must not contain vowel points`)
    if (w.exampleId && !sentences.has(w.exampleId)) errors.push(`${w.id}: unknown example ${w.exampleId}`)
  }
  for (const s of topic.sentences) {
    for (const id of s.wordIds) if (!words.has(id)) errors.push(`${s.id}: unknown word ${id}`)
    const gapToken = s.tokens[s.gap.index]
    if (!gapToken) errors.push(`${s.id}: gap index is out of range`)
    else if (s.gap.distractors.some((d) => d.he === gapToken.he)) errors.push(`${s.id}: a gap distractor equals the answer`)
    if (s.gap.distractors.length < 2) errors.push(`${s.id}: needs at least 2 gap distractors`)
    if (s.ukDistractors.some((d) => s.uk.includes(d))) errors.push(`${s.id}: a Ukrainian distractor equals an answer word`)
  }
  const introduced = new Set<string>()
  const levelIds = new Set<string>()
  for (const level of topic.levels) {
    if (levelIds.has(level.id)) errors.push(`duplicate level ${level.id}`)
    levelIds.add(level.id)
    for (const id of level.sentences ?? []) if (!sentences.has(id)) errors.push(`level ${level.id}: unknown sentence ${id}`)
    for (const stage of level.stages)
      for (const id of stage.introduce ?? []) {
        if (!words.has(id)) errors.push(`level ${level.id}: unknown word ${id}`)
        if (introduced.has(id)) errors.push(`level ${level.id}: ${id} is introduced twice`)
        introduced.add(id)
      }
  }
  for (const id of words.keys()) if (!introduced.has(id)) errors.push(`${id} is never introduced in a level`)
  return errors
}
