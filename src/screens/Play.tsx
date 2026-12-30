import { useEffect, useMemo, useRef, useState } from 'react'
import { effects } from '../audio/effects.ts'
import { canSpeak, speak, stopSpeaking, voiceStatus } from '../audio/speech.ts'
import { allSentences, allWords, findTopic, introducedIn } from '../content/registry.ts'
import { awards } from '../engine/awards.ts'
import { accuracy, answer, next, planLevel, planReview, startSession, XP, type Session } from '../engine/session.ts'
import { finishLevel, getProgress, meetWords, recordAnswer, update } from '../state/progress.ts'
import { FoxHead } from '../ui/Fox.tsx'
import { Icon } from '../ui/Icon.tsx'
import { ExerciseView } from './play/ExerciseView.tsx'
import { Feedback } from './play/Feedback.tsx'
import { Intro } from './play/Intro.tsx'
import { Results } from './play/Results.tsx'

const rng = Math.random
const strength = (id: string) => getProgress().words[id]?.strength ?? 0

/** Runs a level, or a review of learned words when no level is given. */
export default function Play({ topicId, levelId }: { topicId?: string; levelId?: string }) {
  const topic = topicId ? findTopic(topicId) : undefined
  const level = topic?.levels.find((l) => l.id === levelId)
  const [round, setRound] = useState(0)

  const plan = useMemo(() => {
    const opts = { strength, audio: voiceStatus() !== 'none', rng }
    if (topic && level) return planLevel(topic, level, opts)
    const known = getProgress().words
    return planReview(allWords.filter((w) => known[w.id]), allSentences.filter((s) => s.wordIds.every((id) => known[id])), opts)
    // A new round makes a new plan.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId, levelId, round])

  const exit = topic ? `#/topic/${topic.id}` : '#/words'
  if ((topicId && !level) || !plan.steps.length)
    return <main className="empty"><p>{topicId ? 'Такого рівня немає.' : 'Спершу знайди кілька слів у грі.'}</p><a className="btn btn-sun" href="#/topics">На карту</a></main>

  return <Game key={round} plan={plan} exit={exit} topicId={topic?.id} levelId={level?.id} again={() => setRound(round + 1)} />
}

interface GameProps {
  plan: ReturnType<typeof planLevel>
  exit: string
  topicId?: string
  levelId?: string
  again: () => void
}

function Game({ plan, exit, topicId, levelId, again }: GameProps) {
  const [s, setS] = useState<Session>(() => startSession(plan))
  const [won, setWon] = useState<string[]>([])
  const [leaving, setLeaving] = useState(false)
  const step = s.steps[s.index]
  const exercise = step.kind === 'exercise' ? step.exercise : undefined
  const mounted = useRef(true)
  useEffect(() => { mounted.current = true; return () => { mounted.current = false } }, [])

  useEffect(() => {
    if (!s.done && exercise?.speakFirst) {
      const id = setTimeout(() => void speak(exercise.speakFirst!.he), 350)
      return () => clearTimeout(id)
    }
  }, [exercise, s.done])

  const onAnswer = (correct: boolean, missedId?: string) => {
    if (!exercise) return
    stopSpeaking()
    const after = answer(s, correct, rng, missedId)
    if (after === s) return
    const gained = after.xp - s.xp
    if (s.phase === 'answering')
      update(recordAnswer({ wordIds: !correct && missedId ? [missedId] : exercise.wordIds, firstTry: correct, xp: gained, combo: after.combo }))
    else update((p) => ({ ...p, xp: p.xp + gained }))
    if (correct) effects.correct()
    else effects.almost()
    if (after.phase !== 'retrying' && canSpeak(exercise.solution.he.he))
      setTimeout(() => { if (mounted.current) void speak(exercise.solution.he.he) }, correct ? 450 : 700)
    setS(after)
  }

  const onNext = () => {
    stopSpeaking()
    const after = next(s)
    if (after.done) finish(after)
    setS(after)
  }

  const finish = (after: Session) => {
    if (topicId && levelId) update(finishLevel(topicId, levelId, accuracy(after), XP.levelBonus))
    else update((p) => ({ ...p, reviews: p.reviews + 1, xp: p.xp + XP.levelBonus }))
    const p = getProgress()
    const fresh = awards.filter((a) => !p.awards.includes(a.id) && a.earned(p)).map((a) => a.id)
    if (fresh.length) update((q) => ({ ...q, awards: [...q.awards, ...fresh] }))
    setWon(fresh)
    effects.win()
  }

  if (s.done) {
    const level = topicId ? findTopic(topicId)?.levels.find((l) => l.id === levelId) : undefined
    return <Results session={s} awardIds={won} newWordIds={level ? introducedIn(level) : []} topicId={topicId} levelId={levelId} exit={exit} again={again} />
  }

  const progress = (s.index + (s.phase === 'solved' || s.phase === 'shown' ? 1 : 0)) / s.steps.length
  return (
    <main className={`play phase-${s.phase}`}>
      <header className="play-top">
        <button type="button" className="round" aria-label="Вийти з рівня" onClick={() => setLeaving(true)}><Icon name="close" /></button>
        <div className="walk" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-label="Пройдено">
          <i style={{ width: `${progress * 100}%` }} /><span style={{ left: `${progress * 100}%` }}><FoxHead /></span><Icon name="flag" />
        </div>
        <span className={`combo ${s.combo >= 2 ? 'on' : ''}`} key={s.combo} aria-label={`Поспіль: ${s.combo}`}><Icon name="flame" />{s.combo}</span>
      </header>
      {step.kind === 'intro'
        ? <Intro key={s.index} words={step.words} onMeet={(id) => update(meetWords([id]))} onDone={onNext} />
        : <ExerciseView key={s.index} exercise={step.exercise} phase={s.phase} onAnswer={onAnswer} />}
      {exercise && <Feedback key={`${s.index}-${s.phase}`} phase={s.phase} exercise={exercise} combo={s.combo} onNext={onNext} />}
      {leaving && (
        <div className="leave" role="dialog" aria-label="Вийти з рівня?">
          <div>
            <FoxHead />
            <p>Перепочинемо?</p>
            <button type="button" className="btn btn-sun" onClick={() => setLeaving(false)}>Грати далі</button>
            <a className="btn btn-white" href={exit}>Вийти</a>
          </div>
        </div>
      )}
    </main>
  )
}
