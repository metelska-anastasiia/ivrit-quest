import type { ComponentType } from 'react'
import type { Level, Sentence, Topic, Word } from './types.ts'
import { upcoming } from './upcoming.ts'

/** Topics are discovered by folder: add topics/<name>/topic.ts and it appears on the map. */
const modules = import.meta.glob<{ default: Topic }>('./topics/*/topic.ts', { eager: true })

export interface SceneProps {
  /** Words introduced in levels the child has already finished. */
  painted: ReadonlySet<string>
  complete: boolean
}
const scenes = import.meta.glob<{ default: ComponentType<SceneProps> }>('./topics/*/Scene.tsx', { eager: true })

export const topics: Topic[] = Object.values(modules).map((m) => m.default).sort((a, b) => a.order - b.order)

const sceneByTopic = new Map(
  Object.entries(modules).map(([path, m]) => [m.default.id, scenes[path.replace('topic.ts', 'Scene.tsx')]?.default]),
)

export const topicScene = (id: string) => sceneByTopic.get(id)
export const findTopic = (id: string) => topics.find((t) => t.id === id)
export const allWords: Word[] = topics.flatMap((t) => t.words)
export const allSentences: Sentence[] = topics.flatMap((t) => t.sentences)

export const mapPlaces = [
  ...topics.map((t) => ({ id: t.id, title: t.title, order: t.order, icon: t.icon, ready: true })),
  ...upcoming.filter((u) => !topics.some((t) => t.id === u.id)).map((u) => ({ ...u, ready: false })),
].sort((a, b) => a.order - b.order)

export const introducedIn = (level: Level) => level.stages.flatMap((s) => s.introduce ?? [])
