/** The guide. All poses in assets/fox share one 900×1233 frame, so they swap without a jump. */
const poses = import.meta.glob<string>('../assets/fox/*.webp', { eager: true, import: 'default' })
const pose = (name: string) => poses[`../assets/fox/${name}.webp`]

export type Mood = 'wave' | 'cheer' | 'think' | 'listen'

/** Where the eyelids go when a pose blinks: [x, y, tilt] of each eye. */
const eyes: Record<Mood, [number, number, number][]> = {
  wave: [[445, 373, -10], [631, 330, -20]],
  cheer: [],
  think: [[446, 393, -10], [627, 331, -20]],
  listen: [[459, 342, 20], [655, 397, 12]],
}

export function Fox({ mood = 'wave', className = '' }: { mood?: Mood; className?: string }) {
  return (
    <div className={`fox fox-${mood} ${className}`} key={mood}>
      <img src={pose(mood)} alt="" draggable={false} />
      <svg viewBox="0 0 900 1233" className="blink" aria-hidden="true">
        {eyes[mood].map(([x, y, tilt]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}><ellipse rx="57" ry="51" fill="#EF8227" /><path d="M-54 13q54 38 108 0" /></g>
        ))}
      </svg>
    </div>
  )
}

export const FoxHead = ({ className = '' }: { className?: string }) => <img className={`fox-head ${className}`} src={pose('head')} alt="" draggable={false} />
