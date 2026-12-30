import type { SceneProps } from '../../registry.ts'
import type { Drawing } from '../../../ui/art/index.tsx'
import { tint } from '../../../ui/art/tints.ts'
import colorsArt from '../colors/art.tsx'
import art from './art.tsx'

/** [animal, coat, x, y, size], placed beside the level stones. */
const places: [string, string, number, number, number][] = [
  ['dog', 'brown', 300, 684, 78], ['dogShe', 'brown', 14, 696, 74],
  ['cat', 'tabby', 300, 594, 72], ['catShe', 'tabby', 10, 508, 70],
  ['horse', 'brown', 312, 506, 72], ['horseShe', 'brown', 314, 432, 70],
  ['bull', 'dark', 4, 344, 68], ['cow', 'spotted', 292, 250, 84],
  ['mouse', 'grey', 16, 196, 62], ['parrot', 'bright', 296, 146, 74],
]
const flags = ['dogShe-white', 'cat-orange', 'parrot-green', 'dog-black', 'catShe-black', 'horse-white', 'cow-purple', 'mouse-blue']
const drawings: Record<string, Drawing> = { cat: colorsArt.cat, ...art }

/** A farm in 390×780. Animals step out of the shadows and flags get their colours as the child learns. */
export default function AnimalsScene({ painted }: SceneProps) {
  const has = (id: string) => painted.has(`animals.${id}`)
  return (
    <>
      <svg viewBox="0 0 390 780" className="scene" aria-hidden="true">
        <rect width="390" height="780" fill="#AEE1F5" />
        <path d="M0 128c80-46 160-30 230-10s110 10 160-8v670H0z" fill="#9BD67F" />
        <path d="M0 300c90-34 170-6 240-10s110-20 150-8v498H0z" fill="#86CF6D" />
        <path d="M0 470c90-30 150 14 240 6s110-20 150-8v312H0z" fill="#6FC05A" />
        <path d="M0 650c80-30 170-4 240 4 60 8 110-4 150-14v140H0z" fill="#58AB49" />
        <g transform="translate(178 62)">
          <path d="M0 40L14 14 46 0l32 14 14 26v44H0z" fill="#C9432F" stroke="#8E2A1B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M-5 42L12 11 46-4l34 15 17 31" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 84V48h36v36zM28 48l36 36M64 48L28 84" fill="#A83322" stroke="#fff" strokeWidth="4" strokeLinejoin="round" /><circle cx="46" cy="25" r="8" fill="#5B2217" stroke="#fff" strokeWidth="3" />
        </g>
        <path d="M0 22c70 30 130 34 195 28s130-20 195-44" fill="none" stroke="#6B7F88" strokeWidth="2.500" />
        {flags.map((id, i) => {
          const x = 24 + i * 47
          const y = 30 + 20 * Math.sin((Math.PI * (x + 40)) / 440)
          const c = has(id) ? tint(id.split('-')[1]) : { main: '#D8EDF5', shade: '#A9C6D1' }
          return <path key={id} d={`M${x - 13} ${y - 2}h26l-13 26z`} className="paintable" fill={c.main} stroke={c.shade} strokeWidth="2" strokeLinejoin="round" />
        })}
        <g stroke="#E9D3A4" strokeWidth="6" strokeLinecap="round"><path d="M262 372h128M262 388h128M276 360v40M316 360v40M356 360v40" /><path d="M0 488h70M0 502h70M14 478v36M52 478v36" /></g>
        {[[150, 760], [268, 668], [128, 560], [204, 330], [120, 246], [232, 640]].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`} fill="#fff">{[0, 72, 144, 216, 288].map((a) => <circle key={a} cy="-5" r="3.600" transform={`rotate(${a})`} />)}<circle r="3" fill="#FFD230" /></g>
        ))}
        {places.map(([id, coat, x, y, size]) => (
          <svg key={id} x={x} y={y} width={size} height={size} viewBox="0 0 100 100" className={`farm-animal ${has(id) ? '' : 'is-shadow'}`}>
            {drawings[id]({ tint: coat })}
          </svg>
        ))}
      </svg>
      <div className="scene-ground" style={{ background: '#58AB49' }} />
    </>
  )
}
