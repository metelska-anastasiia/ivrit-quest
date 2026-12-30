import type { SceneProps } from '../../registry.ts'

/**
 * A land that lost its colours. Each colour the child learns paints its part of the picture.
 * Drawn in 390×780, the same box the level stones are placed in.
 */
export default function ColorsScene({ painted, complete }: SceneProps) {
  const p = (id: string, color: string, blank = '#D9E2E5') => ({ className: 'paintable', fill: painted.has(`colors.${id}`) ? color : blank })
  const outline = painted.has('colors.white') ? 'none' : '#C2CFD4'
  const trees: [number, number, number][] = [[42, 470, 1], [350, 610, 0.9]]
  return (
    <>
    <svg viewBox="0 0 390 780" className="scene" aria-hidden="true">
      <rect width="390" height="780" {...p('blue', '#AEE1F5', '#EDF2F3')} />
      {complete && (
        <g fill="none" strokeWidth="11" className="rainbow">
          {['#E5352F', '#FF8A1C', '#FFD230', '#33A648', '#2468DB', '#8A45CC'].map((c, i) => <circle key={c} cx="195" cy="300" r={196 - i * 11} stroke={c} />)}
        </g>
      )}
      <circle cx="322" cy="78" r="38" {...p('yellow', '#FFD230')} />
      <g stroke={outline} strokeWidth="2.500" strokeDasharray="6 5">
        <path d="M34 112c0-20 26-24 33-9 12-13 34-4 32 10 15 1 15 22 0 22H36c-16 0-17-21-2-23z" {...p('white', '#fff', 'transparent')} />
        <path d="M250 158c0-15 20-18 26-7 9-10 27-3 25 8 12 1 12 17 0 17h-50c-13 0-13-16-1-18z" {...p('white', '#fff', 'transparent')} />
      </g>
      <path d="M0 268l66-84 52 56 74-92 88 104 52-44 58 58v90H0z" {...p('purple', '#A877DB', '#CFDADD')} />
      <path d="M192 148l30 35-17 10-13-9-14 10-14-12z" {...p('white', '#fff', '#E3EAEC')} />
      <path d="M0 290c70-34 150-30 210-8s120 20 180-4v502H0z" {...p('green', '#86CF6D', '#DEE6E8')} />
      <path d="M390 330c-44-8-94 4-96 26s46 26 96 20z" {...p('blue', '#2F8FE0', '#C4D1D6')} />
      <path d="M0 430c90-26 130 22 230 14 70-6 110-22 160-10v346H0z" {...p('green', '#6FC05A', '#D3DDE0')} />
      <path d="M0 640c80-34 170-6 240 6 60 10 110 0 150-14v148H0z" {...p('green', '#58AB49', '#C8D4D8')} />
      <g transform="translate(292 414)">
        <path d="M10 38h66v44H10z" {...p('white', '#fff', '#EDF2F3')} /><path d="M0 42L43 4l43 38z" {...p('red', '#E5352F', '#BFCCD1')} />
        <path d="M36 82V58h15v24z" {...p('black', '#3A3036', '#C4D1D6')} /><path d="M18 50h11v11H18zM58 50h11v11H58z" {...p('yellow', '#FFD230', '#C4D1D6')} />
      </g>
      {trees.map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M-5 20h10v44H-5z" fill="#A98467" /><circle r="34" {...p('green', '#2F8B3E', '#B4C3C9')} />
          {[[-15, -8], [8, -17], [15, 6], [-6, 13]].map(([a, b]) => <circle key={a} cx={a} cy={b} r="7" {...p('orange', '#FF8A1C', '#E3EAEC')} />)}
        </g>
      ))}
      {[[318, 726], [342, 742], [366, 722], [294, 748], [350, 700]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 0v18" stroke="#3F8637" strokeWidth="3" opacity={painted.has('colors.green') ? 1 : 0.2} />
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy="-7" rx="5" ry="7" transform={`rotate(${a})`} {...p('purple', '#8A45CC', '#E9EFF1')} />)}
          <circle r="4" {...p('yellow', '#FFD230', '#B4C3C9')} />
        </g>
      ))}
      <g transform="translate(36 690)">
        <path d="M34 54c16 2 16-18 8-24" fill="none" stroke={painted.has('colors.black') ? '#2A2A30' : '#B4C3C9'} strokeWidth="6" strokeLinecap="round" />
        <path d="M4 56c-4-22 4-30 16-30s20 8 16 30zM2 2l9 7c6-2 12-2 18 0l9-7 1 17c1 12-8 18-19 18S0 31 1 19z" {...p('black', '#2A2A30', '#B4C3C9')} />
        <circle cx="13" cy="19" r="3" {...p('yellow', '#FFD230', '#EDF2F3')} /><circle cx="27" cy="19" r="3" {...p('yellow', '#FFD230', '#EDF2F3')} />
      </g>
    </svg>
    <div className="scene-ground" style={{ background: painted.has('colors.green') ? '#58AB49' : '#C8D4D8' }} />
    </>
  )
}
