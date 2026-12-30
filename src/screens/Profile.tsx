import { useState } from 'react'
import { useVoiceStatus } from '../audio/speech.ts'
import { allWords } from '../content/registry.ts'
import { awards } from '../engine/awards.ts'
import { totalStars } from '../state/journey.ts'
import { emptyProgress, rank, update, useProgress, type Progress } from '../state/progress.ts'
import { FoxHead } from '../ui/Fox.tsx'
import { Listen } from '../ui/Hebrew.tsx'
import { Icon } from '../ui/Icon.tsx'
import { isApple, isInstalled, useInstallPrompt } from '../ui/install.ts'

const hello = { he: 'שלום', nikud: 'שָׁלוֹם', tr: 'шало́м' }

export default function Profile() {
  const p = useProgress()
  const r = rank(p.xp)
  const voice = useVoiceStatus()
  const install = useInstallPrompt()
  const [asking, setAsking] = useState(false)
  const setting = (key: keyof Progress['settings']) => () => update((q) => ({ ...q, settings: { ...q.settings, [key]: !q.settings[key] } }))
  return (
    <main className="profile">
      <div className="profile-top">
        <FoxHead />
        <input aria-label="Твоє ім’я" placeholder="Твоє ім’я" maxLength={16} autoComplete="off" value={p.name}
          onChange={(e) => { const name = e.target.value; update((q) => ({ ...q, name })) }} />
        <p>Мандрівник {r.level}-го рівня</p>
        <div className="bar" role="progressbar" aria-valuenow={r.into} aria-valuemax={r.need} aria-label="XP до наступного рівня"><i style={{ width: `${(r.into / r.need) * 100}%` }} /></div>
        <small>{r.into} / {r.need} XP</small>
      </div>
      <ul className="facts">
        <li><Icon name="star" /><b>{totalStars(p)}</b>зірочок</li>
        <li><Icon name="book" /><b>{Object.keys(p.words).length}/{allWords.length}</b>слів</li>
        <li><Icon name="flame" /><b>{p.bestCombo}</b>поспіль</li>
      </ul>
      <h2>Нагороди</h2>
      <ul className="awards">
        {awards.map((a) => <li key={a.id} className={p.awards.includes(a.id) ? 'on' : ''}><span><Icon name={a.icon} /></span>{a.title}</li>)}
      </ul>
      <section className="grown-ups">
        <h2>Для дорослих</h2>
        <Switch label="Вимова українськими літерами" on={p.settings.hints} flip={setting('hints')} />
        <Switch label="Звуки гри" on={p.settings.effects} flip={setting('effects')} />
        <div className="row">
          <span>{voice === 'files' ? 'Озвучення: записані файли' : voice === 'device' ? 'Озвучення: голос цього пристрою' : 'Голосу івритом немає'}</span>
          <Listen text={hello} />
        </div>
        {voice === 'none' && (
          <p>{isApple()
            ? 'Щоб увімкнути: Параметри → Доступність → Вимова → Голоси → Іврит. Завантажте голос і відкрийте гру знову.'
            : 'Щоб увімкнути: Налаштування → знайдіть «Синтез мовлення» → Google → Встановити голосові дані → Іврит. Потім відкрийте гру знову.'}
            {' '}До того часу завдання на слух не з’являтимуться.</p>
        )}
        {!isInstalled() && (install
          ? <button type="button" className="btn btn-teal" onClick={() => void install.prompt()}>Встановити на телефон</button>
          : <p>{isApple()
            ? 'Щоб додати гру на головний екран: у Safari натисніть «Поділитися», потім «На початковий екран».'
            : 'Щоб додати гру на головний екран: меню браузера ⋮, потім «Встановити додаток».'}</p>)}
        <p>Прогрес зберігається лише на цьому пристрої.</p>
        {asking ? (
          <div className="row">
            <button type="button" className="btn btn-red" onClick={() => { update(() => emptyProgress()); setAsking(false) }}>Стерти все</button>
            <button type="button" className="btn btn-white" onClick={() => setAsking(false)}>Залишити</button>
          </div>
        ) : <button type="button" className="link" onClick={() => setAsking(true)}>Почати гру спочатку</button>}
      </section>
    </main>
  )
}

const Switch = ({ label, on, flip }: { label: string; on: boolean; flip: () => void }) => (
  <button type="button" className="row switch" role="switch" aria-checked={on} onClick={flip}><span>{label}</span><i /></button>
)
