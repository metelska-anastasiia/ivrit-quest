import { useState } from 'react'
import type { Exercise } from '../../engine/exercises.ts'
import type { Phase } from '../../engine/session.ts'
import { Fox } from '../../ui/Fox.tsx'
import { Hebrew, ListenPair } from '../../ui/Hebrew.tsx'

const praise = ['Чудово!', 'Так!', 'Супер!', 'Клас!', 'Є!']
const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)]

export function Feedback({ phase, exercise, combo, onNext }: { phase: Phase; exercise: Exercise; combo: number; onNext: () => void }) {
  const [cheer] = useState(() => pick(praise))
  if (phase === 'answering' || phase === 'intro') return <footer className="play-foot is-waiting" />
  if (phase === 'retrying')
    return <footer className="play-foot is-retry" role="status"><Fox mood="think" className="peek" /><p className="bubble">Майже! Спробуй ще раз</p></footer>
  const solved = phase === 'solved'
  const { solution } = exercise
  return (
    <footer className={`play-foot is-over ${solved ? 'is-solved' : 'is-shown'}`} role="status">
      <Fox mood={solved ? 'cheer' : 'think'} className="peek" />
      <p className="bubble">{!solved ? 'Ось правильна відповідь. Запам’ятаймо!' : combo > 0 && combo % 5 === 0 ? `${combo} поспіль! +5 XP` : cheer}</p>
      {exercise.ui !== 'pairs' && (
        <div className="solution"><div><Hebrew text={solution.he} size="s" /><p>{solution.uk}</p></div><ListenPair text={solution.he} /></div>
      )}
      <button type="button" className={`btn btn-wide ${solved ? 'btn-green' : 'btn-sun'}`} onClick={onNext} autoFocus>Далі</button>
    </footer>
  )
}
