import { useEffect, useRef, useState } from 'react'
import { speak } from '../audio/speech.ts'
import { topics } from '../content/registry.ts'
import type { Word } from '../content/types.ts'
import { MAX_STRENGTH } from '../engine/session.ts'
import { useProgress } from '../state/progress.ts'
import { Art } from '../ui/art/index.tsx'
import { Hebrew, ListenPair } from '../ui/Hebrew.tsx'
import { Fox } from '../ui/Fox.tsx'

export default function Collection() {
  const p = useProgress()
  const [open, setOpen] = useState<Word>()
  const known = Object.keys(p.words).length
  return (
    <main className="collection">
      <header className="top"><h1>Мої слова</h1></header>
      {known > 0
        ? <a className="btn btn-teal" href="#/review">Повторити</a>
        : <div className="collection-empty"><Fox /><p>Тут з’являться слова, які ти знайдеш у грі.</p></div>}
      {topics.map((t) => (
        <section key={t.id} aria-label={t.title}>
          <h2>{t.title} <small>{t.words.filter((w) => p.words[w.id]).length}/{t.words.length}</small></h2>
          <ul className="stickers">
            {t.words.map((w) => {
              const mine = p.words[w.id]
              return (
                <li key={w.id}>
                  {mine ? (
                    <button type="button" onClick={() => { setOpen(w); void speak(w.he) }} aria-label={w.uk}>
                      <Art art={w.art} />
                      <span lang="he" dir="rtl" className="he">{w.nikud}</span>
                      <Strength value={mine.strength} />
                    </button>
                  ) : <span className="missing" aria-label="Ще не знайдено">?</span>}
                </li>
              )
            })}
          </ul>
        </section>
      ))}
      {open && <WordSheet word={open} close={() => setOpen(undefined)} />}
    </main>
  )
}

const Strength = ({ value }: { value: number }) => (
  <span className="strength" role="img" aria-label={`Запам’ятовано: ${value} з ${MAX_STRENGTH}`}>
    {Array.from({ length: MAX_STRENGTH }, (_, i) => <i key={i} className={i < value ? 'on' : ''} />)}
  </span>
)

function WordSheet({ word, close }: { word: Word; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return (
    <dialog ref={ref} className="sheet" onClose={close} onClick={(e) => { if (e.target === ref.current) ref.current?.close() }}>
      <div>
        <Art art={word.art} className="art-l" />
        <Hebrew text={word} size="xl" />
        <p className="uk">{word.uk}</p>
        <ListenPair text={word} big />
        <button type="button" className="btn btn-sun" onClick={() => ref.current?.close()}>Готово</button>
      </div>
    </dialog>
  )
}
