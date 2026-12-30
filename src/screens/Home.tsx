import { useVoiceStatus } from '../audio/speech.ts'
import { nextStep, totalStars } from '../state/journey.ts'
import { useProgress } from '../state/progress.ts'
import { Fox } from '../ui/Fox.tsx'
import { Icon } from '../ui/Icon.tsx'

export default function Home() {
  const p = useProgress()
  const step = nextStep(p)
  const started = Object.keys(p.words).length > 0
  const voice = useVoiceStatus()
  const hello = p.name ? `Привіт, ${p.name}!` : 'Привіт!'
  return (
    <main className="home">
      <div className="counters">
        <span><Icon name="star" />{totalStars(p)}</span>
        <span className="xp"><Icon name="bolt" />{p.xp}</span>
      </div>
      <h1>Ivrit Quest</h1>
      <p className="bubble">{started ? `${hello} Рушаймо далі?` : `${hello} Я Шуалі. Світ загубив кольори! Допоможеш?`}</p>
      <Fox className="home-fox" />
      <svg className="hills" viewBox="0 0 390 260" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70c80-60 170-40 240-10s110 10 150-20v220H0z" fill="#86CF6D" /><path d="M0 130c90-40 200-20 390 10v120H0z" fill="#58AB49" />
      </svg>
      <div className="home-actions">
        {voice === 'none' && <a className="notice" href="#/me"><Icon name="sound" />На цьому пристрої немає голосу івритом. Як увімкнути?</a>}
        <a className="btn btn-sun btn-xl" href={step ? `#/play/${step.topic.id}/${step.level.id}` : '#/review'}>
          {!step ? 'Повторити слова' : started ? 'Продовжити гру' : 'Почати гру'}
        </a>
      </div>
    </main>
  )
}
