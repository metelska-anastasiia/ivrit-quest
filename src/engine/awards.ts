import { introducedIn, topics } from '../content/registry.ts'
import type { Progress } from '../state/progress.ts'

export interface Award {
  id: string
  title: string
  icon: 'flag' | 'star' | 'flame' | 'book' | 'crown' | 'bolt' | 'repeat'
  earned(p: Progress): boolean
}

const levels = (p: Progress) => Object.values(p.topics).flatMap((t) => Object.values(t.levels))

export const awards: Award[] = [
  { id: 'first-level', title: 'Перший крок', icon: 'flag', earned: (p) => levels(p).length > 0 },
  { id: 'three-stars', title: 'Три зірочки', icon: 'star', earned: (p) => levels(p).some((l) => l.stars === 3) },
  { id: 'combo-5', title: '5 поспіль', icon: 'flame', earned: (p) => p.bestCombo >= 5 },
  { id: 'combo-10', title: '10 поспіль', icon: 'flame', earned: (p) => p.bestCombo >= 10 },
  { id: 'words-8', title: '8 нових слів', icon: 'book', earned: (p) => Object.keys(p.words).length >= 8 },
  { id: 'review', title: 'Я повторюю', icon: 'repeat', earned: (p) => p.reviews > 0 },
  { id: 'xp-500', title: '500 XP', icon: 'bolt', earned: (p) => p.xp >= 500 },
  { id: 'all-stars', title: 'Усі зірочки', icon: 'star', earned: (p) => topics.some((t) => t.levels.every((l) => p.topics[t.id]?.levels[l.id]?.stars === 3)) },
  // One crown per topic, so new topics bring their own award.
  ...topics.map((t): Award => ({
    id: `topic-${t.id}`, title: t.title, icon: 'crown',
    earned: (p) => t.levels.every((l) => p.topics[t.id]?.levels[l.id]),
  })),
]

export function paintedWords(topicId: string, p: Progress): Set<string> {
  const topic = topics.find((t) => t.id === topicId)
  return new Set(topic?.levels.filter((l) => p.topics[topicId]?.levels[l.id]).flatMap(introducedIn))
}
