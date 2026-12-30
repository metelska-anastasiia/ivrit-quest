import { useState } from 'react'
import { speak, useVoiceStatus } from '../audio/speech.ts'
import type { HebrewText } from '../content/types.ts'
import { useProgress } from '../state/progress.ts'
import { Icon } from './Icon.tsx'

/** Hebrew with vowel points and, if switched on, the pronunciation hint. */
export function Hebrew({ text, size = 'm' }: { text: HebrewText; size?: 's' | 'm' | 'l' | 'xl' }) {
  const { hints } = useProgress().settings
  return (
    <span className={`hebrew hebrew-${size} ${text.he.includes(' ') ? 'is-phrase' : ''}`}>
      <span lang="he" dir="rtl" className="he">{text.nikud}</span>
      {hints && <span className="hint">[{text.tr}]</span>}
    </span>
  )
}

export function Listen({ text, slow, big, className = '' }: { text: HebrewText; slow?: boolean; big?: boolean; className?: string }) {
  const [playing, setPlaying] = useState(false)
  const status = useVoiceStatus()
  return (
    <button
      type="button"
      className={`listen ${slow ? 'listen-slow' : ''} ${big ? 'listen-big' : ''} ${playing ? 'is-playing' : ''} ${className}`}
      aria-label={slow ? 'Послухати повільно' : 'Послухати'}
      disabled={status === 'none'}
      onClick={() => { setPlaying(true); void speak(text.he, slow).then(() => setPlaying(false)) }}
    >
      <Icon name={slow ? 'turtle' : 'sound'} />
    </button>
  )
}

export const ListenPair = ({ text, big }: { text: HebrewText; big?: boolean }) => (
  <span className="listen-pair"><Listen text={text} big={big} /><Listen text={text} slow big={big} /></span>
)
