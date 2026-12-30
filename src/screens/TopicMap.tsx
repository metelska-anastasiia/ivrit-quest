import { findTopic, mapPlaces } from '../content/registry.ts'
import { nextStep, starsIn } from '../state/journey.ts'
import { useProgress } from '../state/progress.ts'
import { Art } from '../ui/art/index.tsx'
import { FoxHead } from '../ui/Fox.tsx'
import { Icon } from '../ui/Icon.tsx'
import { trailPath } from '../ui/trail.ts'

const STEP = 40
const XS = [50, 24, 62, 76, 38, 22, 58, 76, 42, 24, 56]

export default function TopicMap() {
  const p = useProgress()
  const height = mapPlaces.length * STEP + 8
  const points = mapPlaces.map((_, i) => ({ x: XS[i % XS.length], y: ((i * STEP + 24) / height) * 100 }))
  const current = nextStep(p)?.topic.id ?? mapPlaces.findLast((m) => m.ready)?.id
  return (
    <main className="topics">
      <header className="top"><h1>Карта пригод</h1></header>
      <div className="topic-road" style={{ aspectRatio: `100 / ${height}` }}>
        <svg viewBox={`0 0 100 ${height}`} aria-hidden="true">
          <path d={trailPath(points, height)} className="road" />
          <path d={trailPath(points, height)} className="road-dots" />
        </svg>
        {mapPlaces.map((m, i) => {
          const topic = findTopic(m.id)
          const style = { left: `${points[i].x}%`, top: `${points[i].y}%` }
          const inside = <><span className="place-art"><Art art={{ kind: m.icon }} /></span><b>{m.title}</b></>
          return topic ? (
            <a key={m.id} className="place" style={style} href={`#/topic/${m.id}`}>
              {m.id === current && <FoxHead />}
              {inside}
              <span className="place-stars"><Icon name="star" />{starsIn(topic, p)}/{topic.levels.length * 3}</span>
            </a>
          ) : (
            <div key={m.id} className="place is-soon" style={style}>{inside}<span className="soon">Скоро</span></div>
          )
        })}
      </div>
    </main>
  )
}
