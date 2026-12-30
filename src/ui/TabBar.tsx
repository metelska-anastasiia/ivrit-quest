import { Icon, type IconName } from './Icon.tsx'

const tabs: { route: string; label: string; icon: IconName }[] = [
  { route: '', label: 'Дім', icon: 'home' },
  { route: 'topics', label: 'Карта', icon: 'map' },
  { route: 'words', label: 'Слова', icon: 'book' },
  { route: 'me', label: 'Я', icon: 'user' },
]

export const TabBar = ({ current = '' }: { current?: string }) => (
  <nav className="tabs">
    {tabs.map((t) => (
      <a key={t.route} href={`#/${t.route}`} aria-current={t.route === current ? 'page' : undefined}>
        <Icon name={t.icon} /><span>{t.label}</span>
      </a>
    ))}
  </nav>
)
