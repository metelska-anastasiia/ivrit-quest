import type { Drawing } from '../../../ui/art/index.tsx'
import { tint } from '../../../ui/art/tints.ts'
import colorsArt from '../colors/art.tsx'

const ink = '#221A18'
const pink = '#F29BA5'

const Eyes = ({ x, y, r = 5.6 }: { x: number; y: number; r?: number }) => (
  <>
    {[50 - x, 50 + x].map((cx) => (
      <g key={cx}><circle cx={cx} cy={y} r={r} fill="#fff" stroke={ink} strokeOpacity=".35" strokeWidth="1.2" /><circle cx={cx} cy={y + 0.6} r={r * 0.62} fill={ink} /><circle cx={cx + 1.3} cy={y - 1.2} r={r * 0.22} fill="#fff" /></g>
    ))}
  </>
)

/** The sign of "she": every female animal wears the same bow. */
const she = (draw: Drawing, x: number, y: number, turn = 14): Drawing => (props) => (
  <>
    {draw(props)}
    <g transform={`translate(${x} ${y}) rotate(${turn})`} fill="#FF4F9A" stroke="#A81C5E" strokeWidth="2" strokeLinejoin="round">
      <path d="M0 0c-5-9-15-10-16-6-1 5-1 9 0 13 1 4 11 3 16-7zM0 0c5-9 15-10 16-6 1 5 1 9 0 13-1 4-11 3-16-7z" /><circle r="4.600" fill="#FF8DBD" />
    </g>
  </>
)

const dog: Drawing = ({ tint: t }) => {
  const c = tint(t)
  return (
    <>
      <path d="M75 84c13-1 18-10 15-20" fill="none" stroke={c.shade} strokeWidth="10" strokeLinecap="round" /><path d="M75 84c13-1 18-10 15-20" fill="none" stroke={c.main} strokeWidth="6" strokeLinecap="round" />
      <path d="M27 95c-5-20 3-36 23-36s28 16 23 36z" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <path d="M50 8c20 0 30 13 30 29S68 66 50 66 20 53 20 37 30 8 50 8z" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <path d="M27 13C14 13 7 28 8 45c1 10 11 11 15 2 4-10 8-22 12-32zM73 13c13 0 20 15 19 32-1 10-11 11-15 2-4-10-8-22-12-32z" fill={c.shade} />
      <ellipse cx="50" cy="50" rx="16" ry="13" fill="#FFF3E2" stroke={c.shade} strokeOpacity=".5" strokeWidth="1.500" />
      <Eyes x={13} y={32} />
      <path d="M43 43c0-4 14-4 14 0s-4 6-7 6-7-2-7-6z" fill={ink} />
      <path d="M46 56c0 9 8 9 8 0z" fill="#EE6A7B" /><path d="M50 49v4M41 53c2 5 7 4 9 0 2 4 7 5 9 0" fill="none" stroke={ink} strokeWidth="2.400" strokeLinecap="round" />
    </>
  )
}

const horse: Drawing = ({ tint: t }) => {
  const c = tint(t)
  const mane = t === 'white' ? '#D9B36B' : t === 'black' ? '#6A6A76' : '#4A2A18'
  return (
    <>
      <path d="M66 10c14 6 20 20 19 38-1 10 3 16 6 22-12 2-22-4-26-12z" fill={mane} />
      <path d="M14 96c1-25 14-38 36-38s35 13 36 38z" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <path d="M31 20L26 3l15 10zM69 20l5-17-15 10z" fill={c.main} stroke={c.shade} strokeWidth="2.500" strokeLinejoin="round" />
      <path d="M50 9c15 0 22 10 21 24-1 12-6 18-6 30 0 13-6 19-15 19s-15-6-15-19c0-12-5-18-6-30C28 19 35 9 50 9z" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <path d="M34 63c0-10 32-10 32 0 1 14-6 20-16 20s-17-6-16-20z" fill="#F3D3B8" stroke={c.shade} strokeWidth="2" />
      <path d="M50 2c-10-1-14 6-13 13 0 8 5 9 5 17 6-3 8-7 9-12 1 4 3 7 7 9 3-9 5-13 4-19-1-5-6-8-12-8z" fill={mane} />
      <Eyes x={14} y={36} />
      <ellipse cx="43" cy="66" rx="2.600" ry="3.600" fill="#8A4F38" /><ellipse cx="57" cy="66" rx="2.600" ry="3.600" fill="#8A4F38" />
      <path d="M42 75q8 5 16 0" fill="none" stroke="#8A4F38" strokeWidth="2.600" strokeLinecap="round" />
    </>
  )
}

const cow: Drawing = ({ tint: t }) => {
  const c = tint(t)
  const spot = t === 'spotted' ? '#33303A' : c.shade
  return (
    <>
      <path d="M22 96c-2-22 8-36 28-36s30 14 28 36z" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <path d="M24 92c-1-12 3-21 11-25 6 8 3 20-3 28zM66 66c8 4 11 12 11 20-9 2-14-10-11-20z" fill={spot} />
      <path d="M33 17c-8-1-11-6-10-13 4 4 9 5 15 7zM67 17c8-1 11-6 10-13-4 4-9 5-15 7z" fill="#F2DDA8" stroke="#B99A55" strokeWidth="2" strokeLinejoin="round" />
      <path d="M28 27C18 20 9 22 5 29c5 9 16 11 24 6zM72 27c10-7 19-5 23 2-5 9-16 11-24 6z" fill={c.main} stroke={c.shade} strokeWidth="2.500" strokeLinejoin="round" />
      <path d="M50 10c17 0 25 10 24 25-1 12-4 18-5 26H31c-1-8-4-14-5-26-1-15 7-25 24-25z" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <path d="M53 11c13 0 21 9 20 22-1 9-6 12-13 10-9-3-8-19-7-32z" fill={spot} />
      <Eyes x={13} y={34} />
      <ellipse cx="50" cy="60" rx="23" ry="15" fill={pink} stroke="#C9707C" strokeWidth="2" />
      <ellipse cx="41" cy="57" rx="3" ry="4" fill="#A9505D" /><ellipse cx="59" cy="57" rx="3" ry="4" fill="#A9505D" />
      <path d="M42 67q8 5 16 0" fill="none" stroke="#A9505D" strokeWidth="2.600" strokeLinecap="round" />
      <path d="M50 77v5" stroke="#8A5A1E" strokeWidth="3" /><path d="M42 94c0-9 3-13 8-13s8 4 8 13z" fill="#FFC93C" stroke="#C98B10" strokeWidth="2" strokeLinejoin="round" /><circle cx="50" cy="95" r="2.600" fill="#8A5A1E" />
    </>
  )
}

const bull: Drawing = ({ tint: t }) => {
  const c = tint(t)
  return (
    <>
      <path d="M12 96c-2-24 12-40 38-40s40 16 38 40z" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <path d="M32 21C18 22 7 14 9 1c6 8 14 9 27 8zM68 21c14 1 25-7 23-20-6 8-14 9-27 8z" fill="#F7EBCB" stroke="#A98C55" strokeWidth="2.500" strokeLinejoin="round" />
      <path d="M28 31c-10-6-18-3-21 4 6 7 15 8 22 4zM72 31c10-6 18-3 21 4-6 7-15 8-22 4z" fill={c.main} stroke={c.shade} strokeWidth="2.500" strokeLinejoin="round" />
      <path d="M50 11c18 0 26 11 25 26-1 12-5 18-6 27H31c-1-9-5-15-6-27-1-15 7-26 25-26z" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <path d="M36 14c5-9 23-9 28 0-3 9-8 6-10 12-3-4-6-4-8 0-2-6-7-3-10-12z" fill={c.shade} />
      <Eyes x={13} y={38} />
      <path d="M29 30l13 4M71 30l-13 4" stroke={t === 'black' ? '#8C8C98' : c.shade} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="50" cy="63" rx="22" ry="14" fill="#E9C4A6" stroke={c.shade} strokeWidth="2" />
      <ellipse cx="42" cy="60" rx="3" ry="4" fill="#7A4A35" /><ellipse cx="58" cy="60" rx="3" ry="4" fill="#7A4A35" />
      <path d="M43 65c-2 14 16 14 14 0" fill="none" stroke="#E0A800" strokeWidth="3.400" strokeLinecap="round" />
    </>
  )
}

const mouse: Drawing = ({ tint: t }) => {
  const c = tint(t)
  return (
    <>
      <path d="M68 90c20 4 29-6 22-16-5-7-12-2-8 3" fill="none" stroke={pink} strokeWidth="4" strokeLinecap="round" />
      <path d="M30 95c-5-17 4-32 20-32s25 15 20 32z" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <ellipse cx="50" cy="84" rx="11" ry="11" fill="#fff" opacity=".75" />
      <circle cx="24" cy="26" r="19" fill={c.main} stroke={c.shade} strokeWidth="2.500" /><circle cx="76" cy="26" r="19" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <circle cx="24" cy="27" r="11.500" fill={pink} /><circle cx="76" cy="27" r="11.500" fill={pink} />
      <path d="M50 20c16 0 26 11 26 23 0 13-15 27-26 27S24 56 24 43c0-12 10-23 26-23z" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <Eyes x={12} y={42} />
      <path d="M33 56l-17-3M33 60l-15 4M67 56l17-3M67 60l15 4" stroke={t === 'black' ? '#A9B4BA' : c.shade} strokeWidth="2" strokeLinecap="round" />
      <path d="M45 62h10v6c0 3-10 3-10 0z" fill="#fff" stroke={c.shade} strokeWidth="1.500" /><path d="M50 62v6" stroke={c.shade} strokeWidth="1.500" />
      <ellipse cx="50" cy="57" rx="6" ry="4.600" fill="#E8647A" />
    </>
  )
}

const parrot: Drawing = ({ tint: t }) => {
  const c = tint(t)
  const own = t === 'bright'
  return (
    <>
      <path d="M44 76l-6 22 12-8 12 8-6-22z" fill={own ? '#2468DB' : c.shade} stroke={own ? '#174BA6' : c.shade} strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 85h80" stroke="#8A5A33" strokeWidth="6" strokeLinecap="round" />
      <path d="M50 15c21 0 27 16 26 36-1 19-11 31-26 31S25 70 24 51C23 31 29 15 50 15z" fill={c.main} stroke={c.shade} strokeWidth="2.500" />
      <path d="M25 44c-11 8-13 25-4 36 8-5 13-17 12-29zM75 44c11 8 13 25 4 36-8-5-13-17-12-29z" fill={own ? '#FFD230' : c.shade} stroke={own ? '#2468DB' : c.shade} strokeWidth="2.500" strokeLinejoin="round" />
      <path d="M50 17c-3-6-11-9-15-6 2 2 3 4 3 7M50 17c0-8 4-15 10-14-1 4-1 7 0 11M50 17c-2-7-2-12-5-15" fill="none" stroke={c.shade} strokeWidth="4" strokeLinecap="round" />
      <circle cx="38" cy="36" r="10.500" fill="#fff" /><circle cx="62" cy="36" r="10.500" fill="#fff" />
      <Eyes x={12} y={36} r={5} />
      <path d="M41 41c2-7 16-7 18 0 1 9-4 13-9 19-5-6-10-10-9-19z" fill="#FFB52E" stroke="#B87708" strokeWidth="2" strokeLinejoin="round" /><path d="M43 47q7 4 14 0" fill="none" stroke="#B87708" strokeWidth="2" />
      <path d="M41 80v8M46 81v7M54 81v7M59 80v8" stroke="#6B6470" strokeWidth="3.400" strokeLinecap="round" />
    </>
  )
}

const drawings: Record<string, Drawing> = {
  dog, dogShe: she(dog, 70, 13), catShe: she(colorsArt.cat, 74, 15, 24), horse, horseShe: she(horse, 70, 12, 20),
  cow: she(cow, 50, 9, 0), bull, mouse, parrot,
}
export default drawings
