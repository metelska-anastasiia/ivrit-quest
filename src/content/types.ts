/** Everything a topic can contain. The engine only ever sees these shapes. */

export interface HebrewText {
  /** Plain spelling. Used for speech and as the key of the audio file. */
  he: string
  /** Spelling with vowel points, shown to the child. */
  nikud: string
  /** Pronunciation in Ukrainian letters. */
  tr: string
}

/** Points to a drawing in ui/art or in the topic's own art.tsx. */
export interface ArtRef {
  kind: string
  tint?: string
}

export interface Word extends HebrewText {
  /** Unique across the whole app: "<topicId>.<word>". */
  id: string
  uk: string
  /** Wrong answers are only picked from the same group. */
  group: string
  art: ArtRef
  /** Sentence shown under the word on the introduction screen. */
  exampleId?: string
}

export interface Sentence {
  id: string
  tokens: HebrewText[]
  /** The token to hide in "fill the gap", and the wrong answers for it. */
  gap: { index: number; distractors: HebrewText[] }
  uk: string[]
  ukDistractors: string[]
  /** Words this sentence practises. It appears once all of them are introduced. */
  wordIds: string[]
  art: ArtRef
  /** Extra wrong pictures, for example the same object in another colour. */
  altArt?: ArtRef[]
}

export type ExerciseType =
  | 'heToArt' | 'artToHe' | 'listen' | 'pop' | 'heToUk' | 'ukToHe' | 'pairs'
  | 'gap' | 'sentenceToArt' | 'listenSentence' | 'build' | 'translate'

export interface Stage {
  /** Words shown on the introduction screen before this stage's exercises. */
  introduce?: string[]
  rounds: number
}

export interface Level {
  id: string
  title: string
  stages: Stage[]
  formats: ExerciseType[]
  /** Ids of the sentences this level uses. Without it: every sentence made of known words. */
  sentences?: string[]
}

export interface Topic {
  id: string
  title: string
  order: number
  /** Drawing on the topic map. */
  icon: string
  words: Word[]
  sentences: Sentence[]
  levels: Level[]
}

export interface UpcomingTopic {
  id: string
  title: string
  order: number
  icon: string
}

export const joinHebrew = (tokens: HebrewText[]): HebrewText => ({
  he: tokens.map((t) => t.he).join(' '),
  nikud: tokens.map((t) => t.nikud).join(' '),
  tr: tokens.map((t) => t.tr).join(' '),
})

export const joinUkrainian = (words: string[]): string => {
  const text = words.join(' ')
  return text.charAt(0).toUpperCase() + text.slice(1) + '.'
}
