import { useState } from 'react'
import { effects } from '../../audio/effects.ts'
import type { ChoiceExercise } from '../../engine/exercises.ts'
import { Listen } from '../../ui/Hebrew.tsx'
import { FaceView, isOver, Prompt, type ViewProps } from './ExerciseView.tsx'

function useChoice({ exercise, phase, onAnswer }: ViewProps<ChoiceExercise>) {
  const [wrong, setWrong] = useState<string[]>([])
  const over = isOver(phase)
  return {
    over,
    pick(id: string) {
      if (over || wrong.includes(id)) return
      const correct = id === exercise.answerId
      if (!correct) setWrong([...wrong, id])
      onAnswer(correct)
    },
    state: (id: string) => (over && id === exercise.answerId ? 'is-right' : wrong.includes(id) ? 'is-wrong' : over ? 'is-rest' : ''),
    disabled: (id: string) => over || wrong.includes(id),
  }
}

export function Choice(props: ViewProps<ChoiceExercise>) {
  const { exercise } = props
  const c = useChoice(props)
  const pictures = exercise.options[0].face.kind === 'art'
  return (
    <>
      <Prompt exercise={exercise} over={c.over} />
      <div className={pictures ? 'options-art' : 'options-text'}>
        {exercise.options.map((o) => (
          <div key={o.id} className={`option ${c.state(o.id)}`}>
            <button type="button" className="option-main" disabled={c.disabled(o.id)} onClick={() => c.pick(o.id)}
              aria-label={o.face.kind === 'art' ? 'Малюнок' : undefined} data-option={o.id}>
              <FaceView face={o.face} />
            </button>
            {o.face.kind === 'he' && <Listen text={o.face.text} />}
          </div>
        ))}
      </div>
    </>
  )
}

/** The same question as a small action game: pop the bubble with the right picture. */
export function Pop(props: ViewProps<ChoiceExercise>) {
  const { exercise } = props
  const c = useChoice(props)
  return (
    <>
      <Prompt exercise={exercise} over={c.over} />
      <div className="bubbles">
        {exercise.options.map((o, i) => (
          <button type="button" key={o.id} className={`soap soap-${i} ${c.state(o.id)}`} disabled={c.disabled(o.id)} aria-label="Бульбашка"
            data-option={o.id} onClick={() => { effects.pop(); c.pick(o.id) }}>
            <span><FaceView face={o.face} /></span>
          </button>
        ))}
      </div>
    </>
  )
}
