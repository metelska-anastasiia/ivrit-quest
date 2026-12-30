import { Icon, type IconName } from './Icon.tsx'

const tabs: { route: string; label: string; icon: IconName }[] = [
  { route: '', label: 'Дім', icon: 'home' },
  { route: 'topics', label: 'Карта', icon: 'map' },
  { route: 'words', label: 'Слова', icon: 'book' },
  { route: 'me', label: 'Я', icon: 'user' },
]

export const TabBar = ({ current = '' }: { current?: string }) => (
  <nav className="tabs">
    <span className="tab-spot" style={{ transform: `translateX(${Math.max(0, tabs.findIndex((t) => t.route === current)) * 100}%)` }} />
    {tabs.map((t) => (
      <a key={t.route} href={`#/${t.route}`} aria-current={t.route === current ? 'page' : undefined}>
        <Icon name={t.icon} /><span>{t.label}</span>
      </a>
    ))}
  </nav>
)
