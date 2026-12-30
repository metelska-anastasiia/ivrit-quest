import type { ReactNode } from 'react'

const line = (d: string) => <path d={d} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
const solid = (d: string) => <path d={d} fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />

const icons = {
  home: solid('M3 11.500L12 4l9 7.500V20a1 1 0 0 1-1 1h-5.500v-6h-5v6H4a1 1 0 0 1-1-1z'),
  map: solid('M2.500 7.300v11.900c0 .7.7 1.200 1.400.9l4.300-1.800V4.900L3.300 6.200c-.5.2-.8.6-.8 1.100zM9.800 4.900v13.400l4.400 1.800V6.700zM15.800 6.700v13.400l4.900-1.900c.5-.2.8-.6.8-1.100V5.200c0-.7-.7-1.200-1.400-.9z'),
  book: solid('M11.200 6.300C8.900 4.600 6 4.200 3.100 4.800c-.6.1-1.100.6-1.100 1.300v11.300c0 .8.7 1.400 1.500 1.300 2.700-.4 5.500 0 7.700 1.500zM12.800 6.300c2.300-1.700 5.200-2.100 8.100-1.500.6.1 1.100.6 1.100 1.300v11.300c0 .8-.7 1.400-1.500 1.300-2.700-.4-5.500 0-7.700 1.500z'),
  user: <><circle cx="12" cy="8" r="4.500" fill="currentColor" /><path d="M3.500 21c.6-5 4-7 8.500-7s7.900 2 8.500 7z" fill="currentColor" /></>,
  sound: <>{solid('M3.500 9.500v5h4l5 4.500V5l-5 4.500z')}{line('M16 9c1.500 1.800 1.500 4.200 0 6M18.800 6.500c3 3.200 3 7.800 0 11')}</>,
  turtle: (
    <>
      <g fill="#6cc04a" stroke="#2f6b2a" strokeWidth=".9" strokeLinejoin="round">
        <path d="M2.600 16.300L.8 18.100l3.300.3z" />
        <path d="M5 15.500h3.600v3.300a1.100 1.100 0 0 1-1.100 1.100H6.100A1.100 1.100 0 0 1 5 18.800zM12.400 15.500H16v3.300a1.100 1.100 0 0 1-1.100 1.100h-1.400a1.100 1.100 0 0 1-1.100-1.100z" />
        <path d="M15.500 13.800c1.500-.2 1.700-1.700 1.700-3.300 0-2.200 1.400-3.700 3.200-3.700s3.100 1.400 3.100 3.200c0 1.900-1.300 2.700-2.500 3.100-.6 2.200-2 3.700-4.700 3.700z" />
      </g>
      <path d="M2.300 16.600C2.300 10 5.500 6 9.700 6s7.300 4 7.300 10.600z" fill="#0b8a7b" stroke="#07564c" strokeWidth=".9" strokeLinejoin="round" />
      <path d="M7.700 9h4l1.700 3.300-1.700 3.200h-4L6 12.300zM7.700 9L6.500 7.300M11.700 9l1.200-1.700M13.400 12.300h3M6 12.300H3" fill="none" stroke="#8fe0cf" strokeWidth=".9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20.900" cy="9.500" r=".95" fill="#17252a" /><path d="M20.600 11.700c.8.2 1.500 0 2-.6" fill="none" stroke="#17252a" strokeWidth=".7" strokeLinecap="round" />
    </>
  ),
  close: line('M6 6l12 12M18 6L6 18'),
  back: line('M14.500 5L8 12l6.500 7'),
  lock: <><rect x="5" y="10.500" width="14" height="10" rx="2.500" fill="currentColor" />{line('M8 10.500V8a4 4 0 0 1 8 0v2.500')}</>,
  star: solid('M12 2.800l2.800 5.900 6.400.8-4.700 4.500 1.200 6.400L12 17.300l-5.700 3.100 1.200-6.400L2.800 9.500l6.400-.8z'),
  flame: solid('M12.500 2.500c.6 4 5.500 6 5.500 11.500a6 6 0 0 1-12 0c0-2.500 1.200-4 2.300-5.300.3 1.500 1 2.300 1.900 2.700-.4-3.500.6-6.700 2.300-8.900z'),
  check: line('M5 12.500l4.500 4.500L19 7.500'),
  repeat: line('M4.500 12a7.500 7.500 0 0 1 13-5l2 2M19.500 4.500V9H15M19.500 12a7.500 7.500 0 0 1-13 5l-2-2M4.500 19.500V15H9'),
  flag: <>{line('M6 21V4')}{solid('M6.500 4.500c4-2 7 2 12 0v8c-5 2-8-2-12 0z')}</>,
  crown: solid('M3.500 8l4.500 4 4-7 4 7 4.500-4-2 11h-13z'),
  bolt: solid('M13.500 2.500L5 13.500h5.500L9.500 21.500 19 10h-6z'),
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof icons
export const Icon = ({ name }: { name: IconName }) => <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">{icons[name]}</svg>
