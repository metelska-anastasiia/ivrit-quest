import { topics } from '../content/registry.ts'
import type { Level, Topic } from '../content/types.ts'
import type { Progress } from './progress.ts'

/** A level opens as soon as the one before it has been played, whatever the result. */
export const isOpen = (topic: Topic, index: number, p: Progress) =>
  index === 0 || !!p.topics[topic.id]?.levels[topic.levels[index - 1].id]

export const nextLevel = (topic: Topic, p: Progress): Level | undefined =>
  topic.levels.find((l) => !p.topics[topic.id]?.levels[l.id])

export function nextStep(p: Progress): { topic: Topic; level: Level } | undefined {
  for (const topic of topics) {
    const level = nextLevel(topic, p)
    if (level) return { topic, level }
  }
}

export const starsIn = (topic: Topic, p: Progress) =>
  Object.values(p.topics[topic.id]?.levels ?? {}).reduce((sum, l) => sum + l.stars, 0)

export const totalStars = (p: Progress) => topics.reduce((sum, t) => sum + starsIn(t, p), 0)
