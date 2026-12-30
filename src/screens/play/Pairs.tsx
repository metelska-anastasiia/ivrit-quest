import { useState } from 'react'
import { effects } from '../../audio/effects.ts'
import { speak } from '../../audio/speech.ts'
import type { PairsExercise } from '../../engine/exercises.ts'
import { shuffle } from '../../engine/random.ts'
import { Art } from '../../ui/art/index.tsx'
import { Hebrew, Listen } from '../../ui/Hebrew.tsx'
import type { ViewProps } from './ExerciseView.tsx'

type Side = 'art' | 'he'

/**
 * Four pictures, four words. The first mix-up counts as a miss; after a second one the
 * right partner lights up, and the child still finishes the board.
 */
export function Pairs({ exercise, onAnswer }: ViewProps<PairsExercise>) {
  const [columns] = useState(() => ({ art: shuffle(exercise.pairs, Math.random), he: shuffle(exercise.pairs, Math.random) }))
  const [picked, setPicked] = useState<{ side: Side; id: string }>()
  const [matched, setMatched] = useState<string[]>([])
  const [mistakes, setMistakes] = useState(0)
  const [shake, setShake] = useState<string>()

  const tap = (side: Side, id: string) => {
    if (matched.includes(id)) return
    if (side === 'he') void speak(exercise.pairs.find((p) => p.id === id)!.he.he)
    if (!picked || picked.side === side) { effects.tap(); setPicked({ side, id }); return }
    if (picked.id === id) {
      const now = [...matched, id]
      setMatched(now)
      setPicked(undefined)
      setMistakes(Math.min(mistakes, 1))
      if (now.length === exercise.pairs.length) onAnswer(true)
      else effects.correct()
      return
    }
    setMistakes(mistakes + 1)
    setShake(`${side}-${id}`)
    setTimeout(() => setShake(undefined), 450)
    if (mistakes === 0) { onAnswer(false, picked.side === 'he' ? picked.id : id); setPicked(undefined) } else effects.almost()
  }

  const cls = (side: Side, id: string) => [
    'pair', matched.includes(id) && 'is-right', picked?.side === side && picked.id === id && 'is-picked',
    shake === `${side}-${id}` && 'is-shaking', mistakes > 1 && picked && picked.side !== side && picked.id === id && 'is-hinted',
  ].filter(Boolean).join(' ')

  return (
    <div className="pairs">
      <div>{columns.art.map((p) => <button type="button" key={p.id} data-pair={`art-${p.id}`} className={cls('art', p.id)} disabled={matched.includes(p.id)} onClick={() => tap('art', p.id)} aria-label="Малюнок"><Art art={p.art} /></button>)}</div>
      <div>
        {columns.he.map((p) => (
          <div key={p.id} className={`${cls('he', p.id)} pair-word`}>
            <button type="button" data-pair={`he-${p.id}`} disabled={matched.includes(p.id)} onClick={() => tap('he', p.id)}><Hebrew text={p.he} size="m" /></button>
            <Listen text={p.he} />
          </div>
        ))}
      </div>
    </div>
  )
}
