import { useState } from 'react'
import { effects } from '../../audio/effects.ts'
import { speak } from '../../audio/speech.ts'
import type { BuildExercise, Token } from '../../engine/exercises.ts'
import { Art } from '../../ui/art/index.tsx'
import { Hebrew, ListenPair } from '../../ui/Hebrew.tsx'
import { FaceView, isOver, type ViewProps } from './ExerciseView.tsx'

/** Tap words into the slots. The sentence is checked as soon as the last slot is filled. */
export function Build({ exercise: e, phase, onAnswer }: ViewProps<BuildExercise>) {
  const [slots, setSlots] = useState<(string | undefined)[]>(() => e.answer.map(() => undefined))
  const [wrong, setWrong] = useState<string[]>([])
  const over = isOver(phase)
  const shown = over ? e.answer : slots
  const token = (id: string) => e.bank.find((t) => t.id === id)!
  // Two slots may hold equal words, so compare what is written, not the token.
  const label = (t: Token) => t.uk ?? t.he!.he
  const fits = (id: string, i: number) => label(token(id)) === label(token(e.answer[i]))

  const place = (t: Token) => {
    if (over || wrong.length || slots.includes(t.id)) return
    if (t.he) void speak(t.he.he)
    effects.tap()
    const at = slots.indexOf(undefined)
    if (at < 0) return
    const filled = slots.map((s, i) => (i === at ? t.id : s))
    setSlots(filled)
    if (filled.some((s) => !s)) return
    if (filled.every((id, i) => fits(id!, i))) { onAnswer(true); return }
    // Right words stay where they are; the others go back.
    setWrong(filled.filter((id, i) => !fits(id!, i)) as string[])
    onAnswer(false)
    setTimeout(() => { setSlots(filled.map((id, i) => (fits(id!, i) ? id : undefined))); setWrong([]) }, 750)
  }
  const takeBack = (i: number) => { if (!over && !wrong.length) setSlots(slots.map((s, j) => (j === i ? undefined : s))) }

  return (
    <>
      <div className="prompt prompt-build">
        <Art art={e.art} className="art-m" />
        <div><FaceView face={e.prompt} size="s" />{e.prompt.kind === 'he' && <ListenPair text={e.prompt.text} />}</div>
      </div>
      <div className="slots" dir={e.rtl ? 'rtl' : 'ltr'}>
        {shown.map((id, i) => (
          <button type="button" key={i} disabled={!id || over} onClick={() => takeBack(i)} aria-label={id ? undefined : 'Порожнє місце'}
            className={`slot ${id ? 'token' : ''} ${id && wrong.includes(id) ? 'is-shaking is-wrong' : ''} ${over ? 'is-right' : ''}`}>
            {id && <TokenFace token={token(id)} />}
          </button>
        ))}
      </div>
      {!over && <div className="bank" dir={e.rtl ? 'rtl' : 'ltr'}>
        {e.bank.map((t) => (
          <button type="button" key={t.id} data-token={t.id} className="token" disabled={shown.includes(t.id) || over} onClick={() => place(t)}><TokenFace token={t} /></button>
        ))}
      </div>}
    </>
  )
}

const TokenFace = ({ token }: { token: Token }) => (token.he ? <Hebrew text={token.he} size="s" /> : <span className="uk-text">{token.uk}</span>)
