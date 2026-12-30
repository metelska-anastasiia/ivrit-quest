import type { ReactNode } from 'react'
import type { Drawing } from '../../../ui/art/index.tsx'
import { tint } from '../../../ui/art/tints.ts'

const leaf = '#4C9B3F'
const stem = '#7A4A25'

/** The same friendly paint drop for every colour, so colour is the only thing that changes. */
const paint: Drawing = ({ tint: t }) => {
  const c = tint(t)
  const face = t === 'black' ? '#fff' : '#2B2320'
  return (
    <>
      <path d="M50 8c8 0 10 9 17 11 8 2 15-3 20 4 5 8-3 14-1 22 2 7 9 10 7 18-2 9-13 7-18 12-5 6-3 16-13 18-8 2-10-7-17-7s-12 7-20 3c-8-5-3-13-7-19-4-5-14-5-15-14-1-8 8-10 10-17 2-8-4-14 2-21 6-6 12-1 19-3 7-3 8-7 16-7z" fill={c.main} stroke={c.shade} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="39" cy="47" r="5.2" fill={face} /><circle cx="61" cy="47" r="5.2" fill={face} />
      <circle cx="40.6" cy="45.2" r="1.7" fill={t === 'black' ? '#2B2320' : '#fff'} /><circle cx="62.6" cy="45.2" r="1.7" fill={t === 'black' ? '#2B2320' : '#fff'} />
      <path d="M41 60q9 9 18 0" fill="none" stroke={face} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M27 30q4-7 11-6" fill="none" stroke="#fff" strokeOpacity=".65" strokeWidth="4.5" strokeLinecap="round" />
    </>
  )
}

const apple: Drawing = ({ tint: t }) => {
  const c = tint(t)
  return (
    <>
      <path d="M50 30c-9-8-34-7-36 18-2 24 16 44 27 44 5 0 6-2 9-2s4 2 9 2c11 0 29-20 27-44-2-25-27-26-36-18z" fill={c.main} stroke={c.shade} strokeWidth="2.5" />
      <path d="M50 32c0-9 1-15 6-22" fill="none" stroke={stem} strokeWidth="5" strokeLinecap="round" />
      <path d="M57 21c5-12 18-13 25-11-2 9-12 17-25 11z" fill={leaf} />
      <path d="M25 48c1-7 5-10 10-11" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
    </>
  )
}

const orangeFruit: Drawing = ({ tint: t }) => {
  const c = tint(t)
  return (
    <>
      <circle cx="50" cy="55" r="37" fill={c.main} stroke={c.shade} strokeWidth="2.5" />
      <path d="M50 19c6-11 19-13 27-9-3 10-14 16-27 9z" fill={leaf} />
      <path d="M44 22l6 5 6-5" fill="none" stroke={stem} strokeWidth="4" strokeLinecap="round" />
      <g fill={c.shade} opacity=".55"><circle cx="38" cy="70" r="1.8" /><circle cx="50" cy="77" r="1.8" /><circle cx="63" cy="70" r="1.8" /><circle cx="70" cy="57" r="1.8" /><circle cx="56" cy="64" r="1.8" /></g>
      <path d="M24 49c2-9 7-13 13-15" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
    </>
  )
}

const ball: Drawing = ({ tint: t }) => {
  const c = tint(t)
  return (
    <>
      <circle cx="50" cy="52" r="40" fill={c.main} stroke={c.shade} strokeWidth="2.5" />
      <g fill="none" stroke={c.shade} strokeWidth="4"><path d="M12 42c22 14 54 14 76 0" /><path d="M36 14c-12 24-10 52 4 76" /><path d="M66 16c10 22 9 50-5 74" /></g>
      <path d="M22 34c3-6 7-9 11-11" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="5" strokeLinecap="round" />
    </>
  )
}

const banana: Drawing = ({ tint: t }) => {
  const c = tint(t)
  return (
    <>
      <path d="M74 12c5 34-12 60-56 62-7 1-8 9-2 12 34 13 82-6 74-68-1-5-3-9-6-10z" fill={c.main} stroke={c.shade} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M81 22c4 32-13 54-55 58" fill="none" stroke={c.shade} strokeWidth="3" strokeLinecap="round" />
      <path d="M73 14l3-10 9 2-1 9z" fill={stem} /><path d="M18 74c-7 1-8 9-2 12l4 1 2-13z" fill={stem} />
    </>
  )
}

const cat: Drawing = ({ tint: t }) => {
  const c = tint(t)
  const eye = t === 'yellow' || t === 'white' ? '#3B7F5C' : '#FFE27A'
  return (
    <>
      <path d="M74 82c18 2 20-18 12-28" fill="none" stroke={c.shade} strokeWidth="11" strokeLinecap="round" />
      <path d="M74 82c18 2 20-18 12-28" fill="none" stroke={c.main} strokeWidth="7" strokeLinecap="round" />
      <path d="M30 94c-6-18 0-36 20-36s28 18 22 36z" fill={c.main} stroke={c.shade} strokeWidth="2.5" />
      <path d="M20 10l16 12c9-3 19-3 28 0L80 10l3 28c3 22-13 33-33 33S14 60 17 38z" fill={c.main} stroke={c.shade} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M25 20l8 7-7 6zM75 20l-8 7 7 6z" fill="#F29BA5" />
      <ellipse cx="37" cy="42" rx="7" ry="8" fill={eye} /><ellipse cx="63" cy="42" rx="7" ry="8" fill={eye} />
      <ellipse cx="37" cy="42" rx="2.6" ry="6.5" fill="#17171B" /><ellipse cx="63" cy="42" rx="2.6" ry="6.5" fill="#17171B" />
      <path d="M46 53h8l-4 5z" fill="#F29BA5" />
      <path d="M50 58c-2 5-7 5-9 2M50 58c2 5 7 5 9 2M27 53l-15-2M27 58l-14 4M73 53l15-2M73 58l14 4" fill="none" stroke={t === 'black' ? '#A9B4BA' : c.shade} strokeWidth="2.2" strokeLinecap="round" />
    </>
  )
}

const sheep: Drawing = ({ tint: t }) => {
  const c = tint(t)
  return (
    <>
      <g stroke="#4A3D3A" strokeWidth="7" strokeLinecap="round"><path d="M38 74v17M50 76v16M64 76v16M75 72v18" /></g>
      <path d="M34 34c3-12 18-14 24-6 7-8 21-5 23 5 11 1 15 13 9 20 5 9-2 19-12 18-5 9-17 9-22 3-7 6-18 4-21-4-11 1-17-9-12-18-5-8 1-18 11-18z" fill={c.main} stroke={c.shade} strokeWidth="3" strokeLinejoin="round" />
      <path d="M56 45c4 5 10 4 12-1M66 60c4 4 9 3 11-2M44 62c3 4 8 3 10-1" fill="none" stroke={c.shade} strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="12" cy="42" rx="7" ry="4" transform="rotate(-20 12 42)" fill="#6B5852" /><ellipse cx="42" cy="42" rx="7" ry="4" transform="rotate(20 42 42)" fill="#6B5852" />
      <path d="M16 38c3-7 20-7 23 0 2 9-1 27-11 27S14 47 16 38z" fill="#6B5852" />
      <circle cx="22" cy="45" r="3.6" fill="#fff" /><circle cx="33" cy="45" r="3.6" fill="#fff" /><circle cx="22.6" cy="45.6" r="1.9" fill="#17171B" /><circle cx="32.4" cy="45.6" r="1.9" fill="#17171B" />
      <path d="M24 57q3.500 3 7 0" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 36c0-8 8-7 10-10 4 4 11 2 12 10-6 4-16 4-22 0z" fill={c.main} stroke={c.shade} strokeWidth="2.5" strokeLinejoin="round" />
    </>
  )
}

const flower: Drawing = ({ tint: t }) => {
  const c = tint(t)
  return (
    <>
      <path d="M50 52c2 16 1 30-1 43" fill="none" stroke={leaf} strokeWidth="6" strokeLinecap="round" />
      <path d="M50 80c4-13 16-17 26-15-2 11-13 18-26 15zM49 88c-4-12-14-15-23-13 1 10 11 16 23 13z" fill={leaf} />
      <g fill={c.main} stroke={c.shade} strokeWidth="2.5">
        {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx="50" cy="19" rx="11.500" ry="15" transform={`rotate(${a} 50 37)`} />)}
      </g>
      <circle cx="50" cy="37" r="10.500" fill={t === 'yellow' ? '#B8692A' : '#FFC93C'} stroke={t === 'yellow' ? '#8C4C1A' : '#DF9F0C'} strokeWidth="2.5" />
    </>
  )
}

/** Several copies of one object, for plural nouns. */
const group = (draw: Drawing): Drawing => (props) => {
  const at: [number, number][] = [[24, 0], [0, 42], [47, 44]]
  return at.map(([x, y], i): ReactNode => <g key={i} transform={`translate(${x} ${y}) scale(.53)`}>{draw(props)}</g>)
}

const drawings: Record<string, Drawing> = {
  paint, apple, orangeFruit, ball, banana, cat, sheep, flower, apples: group(apple), bananas: group(banana),
}
export default drawings
