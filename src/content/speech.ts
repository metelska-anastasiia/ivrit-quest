import { joinHebrew, type HebrewText, type Topic } from './types.ts'

/** Phrases spoken outside the topics: the sound check in the profile. */
export const greeting: HebrewText = { he: 'שלום', nikud: 'שָׁלוֹם', tr: 'шало́м' }
export const extraSpeech = [greeting]

/** The part of a sentence before the gap: safe to play without giving the answer away. */
export const beforeGap = (tokens: HebrewText[], index: number) => joinHebrew(tokens.slice(0, index))

/** Every Hebrew string the app may speak for a topic. The audio script records exactly this list. */
export function collectSpeech(topic: Topic): string[] {
  const all = new Set<string>()
  for (const w of topic.words) all.add(w.he)
  for (const s of topic.sentences) {
    all.add(joinHebrew(s.tokens).he)
    if (s.gap.index > 0) all.add(beforeGap(s.tokens, s.gap.index).he)
    for (const t of [...s.tokens, ...s.gap.distractors]) all.add(t.he)
  }
  return [...all]
}
