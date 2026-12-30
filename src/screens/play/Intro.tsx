import { useEffect, useState } from 'react'
import { speak } from '../../audio/speech.ts'
import { allSentences } from '../../content/registry.ts'
import { joinHebrew, joinUkrainian, type Word } from '../../content/types.ts'
import { Art } from '../../ui/art/index.tsx'
import { Hebrew, Listen, ListenPair } from '../../ui/Hebrew.tsx'

/** Meets new words one at a time. */
export function Intro({ words, onMeet, onDone }: { words: Word[]; onMeet: (id: string) => void; onDone: () => void }) {
  const [at, setAt] = useState(0)
  const word = words[at]
  const example = allSentences.find((s) => s.id === word.exampleId)
  useEffect(() => {
    onMeet(word.id)
    const id = setTimeout(() => void speak(word.he), 450)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word])
  return (
    <>
      <section className={`intro ${example ? 'has-example' : ''}`} key={word.id}>
        <Art art={word.art} className="art-xl" />
        <Hebrew text={word} size="xl" />
        <p className="uk">{word.uk}</p>
        <ListenPair text={word} big />
        {example && (
          <div className="example">
            <Listen text={joinHebrew(example.tokens)} />
            <div><Hebrew text={joinHebrew(example.tokens)} size="s" /><p>{joinUkrainian(example.uk)}</p></div>
            <Listen text={joinHebrew(example.tokens)} slow />
          </div>
        )}
      </section>
      <footer className="play-foot">
        <span className="dots" aria-hidden="true">{words.map((w, i) => <i key={w.id} className={i === at ? 'on' : ''} />)}</span>
        <button type="button" className="btn btn-sun btn-wide" onClick={() => (at + 1 < words.length ? setAt(at + 1) : onDone())}>
          {at + 1 < words.length ? 'Далі' : 'Граймо!'}
        </button>
      </footer>
    </>
  )
}
