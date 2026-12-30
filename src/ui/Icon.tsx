import type { ReactNode } from 'react'

const line = (d: string) => <path d={d} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
const solid = (d: string) => <path d={d} fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />

const icons = {
  home: solid('M3 11.500L12 4l9 7.500V20a1 1 0 0 1-1 1h-5.500v-6h-5v6H4a1 1 0 0 1-1-1z'),
  map: line('M9 5L3.500 7.500v12L9 17l6 2.500 5.500-2.500V5L15 7.500zM9 5v12M15 7.500v12'),
  book: line('M12 6.500C9.500 4.500 6 4.500 3 5.500v13c3-1 6.500-1 9 1 2.500-2 6-2 9-1v-13c-3-1-6.500-1-9 1zM12 6.500v13'),
  user: <><circle cx="12" cy="8" r="4.500" fill="currentColor" /><path d="M3.500 21c.6-5 4-7 8.500-7s7.900 2 8.500 7z" fill="currentColor" /></>,
  sound: <>{solid('M3.500 9.500v5h4l5 4.500V5l-5 4.500z')}{line('M16 9c1.500 1.800 1.500 4.200 0 6M18.800 6.500c3 3.200 3 7.800 0 11')}</>,
  turtle: <><path d="M3.500 15c0-6 3.600-9 7.800-9s7.700 3 7.700 9z" fill="currentColor" /><path d="M18 15.500h1.500c2.200 0 3-1.600 3-3.200 0-1.500-1-2.300-2.200-2.300-1.300 0-1.800 1-1.800 2M6 15.500V18M15.500 15.500V18" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" /></>,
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
