import { Icon } from './Icon.tsx'

export const Stars = ({ count, className = '' }: { count: number; className?: string }) => (
  <span className={`stars ${className}`} role="img" aria-label={`Зірочок: ${count} з 3`}>
    {[1, 2, 3].map((n) => <span key={n} className={n <= count ? 'on' : ''}><Icon name="star" /></span>)}
  </span>
)
