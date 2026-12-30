import type { Exercise, Face } from '../../engine/exercises.ts'
import type { Phase } from '../../engine/session.ts'
import { Art } from '../../ui/art/index.tsx'
import { Fox } from '../../ui/Fox.tsx'
import { Hebrew, ListenPair } from '../../ui/Hebrew.tsx'
import { Build } from './Build.tsx'
import { Choice, Pop } from './Choice.tsx'
import { Pairs } from './Pairs.tsx'

export interface ViewProps<E extends Exercise = Exercise> {
  exercise: E
  phase: Phase
  onAnswer: (correct: boolean, missedId?: string) => void
}

export const isOver = (phase: Phase) => phase === 'solved' || phase === 'shown'

export function ExerciseView(props: ViewProps) {
  const { exercise: e, phase, onAnswer } = props
  return (
    <section className={`exercise exercise-${e.type}`}>
      <h2>{e.task}</h2>
      {e.ui === 'build' ? <Build exercise={e} phase={phase} onAnswer={onAnswer} />
        : e.ui === 'pairs' ? <Pairs exercise={e} phase={phase} onAnswer={onAnswer} />
        : e.ui === 'pop' ? <Pop exercise={e} phase={phase} onAnswer={onAnswer} />
        : <Choice exercise={e} phase={phase} onAnswer={onAnswer} />}
    </section>
  )
}

export function FaceView({ face, size = 'm' }: { face: Face; size?: 's' | 'm' | 'l' | 'xl' }) {
  if (face.kind === 'he') return <Hebrew text={face.text} size={size} />
  if (face.kind === 'art') return <Art art={face.art} />
  return <span className="uk-text">{face.text}</span>
}

/** Prompt with its own listen buttons whenever it holds Hebrew. */
export function Prompt({ exercise, over }: { exercise: Extract<Exercise, { ui: 'choice' | 'pop' }>; over: boolean }) {
  const p = exercise.prompt
  if (p.kind === 'sound') return <div className="prompt prompt-sound"><Fox mood="listen" /><ListenPair text={exercise.solution.he} big /></div>
  if (p.kind === 'gap') {
    return (
      <div className="prompt prompt-gap">
        <Art art={p.art} className="art-l" />
        <p dir="rtl" className="gap-line">
          {p.tokens.map((t, i) => i === p.index && !over
            ? <span key={i} className="gap" aria-label="пропущене слово">?</span>
            : <span key={i} lang="he" className={`he ${i === p.index ? 'gap-filled' : ''}`}>{t.nikud}</span>)}
        </p>
        {exercise.speakFirst && <ListenPair text={over ? exercise.solution.he : exercise.speakFirst} />}
      </div>
    )
  }
  if (p.kind === 'he') return <div className="prompt prompt-he"><Hebrew text={p.text} size={p.text.he.includes(' ') ? 'm' : 'xl'} /><ListenPair text={p.text} /></div>
  return <div className={`prompt prompt-${p.kind}`}><FaceView face={p} /></div>
}

