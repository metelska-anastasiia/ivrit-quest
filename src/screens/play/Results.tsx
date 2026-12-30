import { allWords, findTopic } from '../../content/registry.ts'
import { awards } from '../../engine/awards.ts'
import { accuracy, PASS_ACCURACY, starsFor, XP, type Session } from '../../engine/session.ts'
import { Art } from '../../ui/art/index.tsx'
import { Confetti } from '../../ui/Confetti.tsx'
import { Fox } from '../../ui/Fox.tsx'
import { Icon } from '../../ui/Icon.tsx'
import { Stars } from '../../ui/Stars.tsx'

interface Props {
  session: Session
  awardIds: string[]
  newWordIds: string[]
  topicId?: string
  levelId?: string
  exit: string
  again: () => void
}

export function Results({ session, awardIds, newWordIds, topicId, levelId, exit, again }: Props) {
  const acc = accuracy(session)
  const passed = acc >= PASS_ACCURACY
  const levels = topicId ? findTopic(topicId)!.levels : []
  const following = levels[levels.findIndex((l) => l.id === levelId) + 1]
  const words = allWords.filter((w) => newWordIds.includes(w.id))
  const nextHref = topicId && following ? `#/play/${topicId}/${following.id}` : exit
  const nextLabel = !topicId ? 'Готово' : following ? 'Наступний рівень' : 'Подивитися на карту'
  return (
    <main className="results">
      {passed && <Confetti />}
      <Stars count={starsFor(acc)} className="stars-big" />
      <h1>{passed ? 'Рівень пройдено!' : 'Ти на шляху!'}</h1>
      <Fox mood={passed ? 'cheer' : 'wave'} className="results-fox" />
      <ul className="facts">
        <li><Icon name="bolt" /><b>+{session.xp + XP.levelBonus}</b>XP</li>
        <li><Icon name="check" /><b>{session.firstTry}/{session.counted}</b>з першої спроби</li>
        <li><Icon name="flame" /><b>{session.bestCombo}</b>поспіль</li>
      </ul>
      {words.length > 0 && <div className="new-words" aria-label="Нові слова">{words.map((w) => <Art key={w.id} art={w.art} />)}</div>}
      {awardIds.length > 0 && (
        <ul className="awards">{awards.filter((a) => awardIds.includes(a.id)).map((a) => <li key={a.id} className="on"><span><Icon name={a.icon} /></span>{a.title}</li>)}</ul>
      )}
      <div className="results-actions">
        {passed ? (
          <>
            <a className="btn btn-sun btn-wide" href={nextHref}>{nextLabel}</a>
            <div className="row"><button type="button" className="btn btn-white" onClick={again}>Ще раз</button>{topicId && following && <a className="btn btn-white" href={exit}>На карту</a>}</div>
          </>
        ) : (
          <>
            <button type="button" className="btn btn-sun btn-wide" onClick={again}>Потренуватися ще</button>
            <a className="btn btn-white" href={nextHref}>{nextLabel}</a>
          </>
        )}
      </div>
    </main>
  )
}
