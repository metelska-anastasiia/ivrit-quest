import type { ReactNode } from 'react'
import type { ArtRef } from '../../content/types.ts'
import { places } from './places.tsx'

/** A drawing returns the inside of a 100×100 svg. */
export type Drawing = (props: { tint?: string }) => ReactNode

/** Each topic may bring its own drawings in topics/<name>/art.tsx. Any topic can reuse them. */
const topicArt = import.meta.glob<{ default: Record<string, Drawing> }>('../../content/topics/*/art.tsx', { eager: true })

const drawings: Record<string, Drawing> = Object.assign({}, places, ...Object.values(topicArt).map((m) => m.default))

export const hasArt = (kind: string) => kind in drawings

export function Art({ art, className }: { art: ArtRef; className?: string }) {
  const draw = drawings[art.kind]
  return (
    <svg viewBox="0 0 100 100" className={`art ${className ?? ''}`} aria-hidden="true">
      {draw?.({ tint: art.tint })}
    </svg>
  )
}
