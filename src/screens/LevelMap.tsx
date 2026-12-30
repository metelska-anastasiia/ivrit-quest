import { useEffect, useRef } from 'react'
import { findTopic, topicScene, type SceneProps } from '../content/registry.ts'
import { paintedWords } from '../engine/awards.ts'
import { isOpen, nextLevel } from '../state/journey.ts'
import { useProgress } from '../state/progress.ts'
import { FoxHead } from '../ui/Fox.tsx'
import { Icon } from '../ui/Icon.tsx'
import { Stars } from '../ui/Stars.tsx'
import { trail, trailPath } from '../ui/trail.ts'

/** Used by topics without their own Scene.tsx. */
const PlainScene = (_: SceneProps) => (
  <svg viewBox="0 0 390 780" className="scene" aria-hidden="true">
    <rect width="390" height="780" fill="#BDE7F3" />
    <path d="M0 260c70-50 160-40 220-8s120 20 170-14v542H0z" fill="#86CF6D" /><path d="M0 560c90-40 200-10 390-30v250H0z" fill="#6FC05A" />
  </svg>
)

export default function LevelMap({ topicId }: { topicId: string }) {
  const p = useProgress()
  const topic = findTopic(topicId)
  const here = useRef<HTMLAnchorElement>(null)
  useEffect(() => { here.current?.scrollIntoView({ block: 'center' }) }, [])
  if (!topic) return <main className="empty"><p>Такого місця немає на карті.</p><a className="btn btn-sun" href="#/topics">На карту</a></main>
  const Scene = topicScene(topic.id) ?? PlainScene
  const points = trail(topic.levels.length)
  const current = nextLevel(topic, p)
  const path = trailPath(points, 200)
  return (
    <main className="levels">
      <header className="top"><a className="round" href="#/topics" aria-label="Назад"><Icon name="back" /></a><h1>{topic.title}</h1></header>
      <div className="level-box">
        <Scene painted={paintedWords(topic.id, p)} complete={!current} />
        <svg viewBox="0 0 100 200" className="trail" aria-hidden="true"><path d={path} className="road" /><path d={path} className="road-dots" /></svg>
        {topic.levels.map((l, i) => {
          const done = p.topics[topic.id]?.levels[l.id]
          const open = isOpen(topic, i, p)
          const isCurrent = l === current
          const style = { left: `${points[i].x}%`, top: `${points[i].y}%` }
          const body = <><span className="stone-top">{open ? i + 1 : <Icon name="lock" />}</span><b>{l.title}</b></>
          return open ? (
            <a key={l.id} ref={isCurrent ? here : undefined} href={`#/play/${topic.id}/${l.id}`} style={style}
              className={`stone ${done ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}`} aria-label={`Рівень ${i + 1}. ${l.title}`}>
              {isCurrent && <FoxHead />}
              {body}
              {done && <Stars count={done.stars} />}
            </a>
          ) : <div key={l.id} className="stone is-locked" style={style} aria-label={`Рівень ${i + 1} ще закритий`}>{body}</div>
        })}
      </div>
    </main>
  )
}
