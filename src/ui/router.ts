import { useSyncExternalStore } from 'react'

/** Hash routes: they need no server setup and keep the phone's back button working. */
const listen = (l: () => void) => {
  addEventListener('hashchange', l)
  return () => removeEventListener('hashchange', l)
}
export const useRoute = () => useSyncExternalStore(listen, () => location.hash.replace(/^#\/?/, '')).split('/')
export const go = (path: string) => { location.hash = `/${path}` }
export const replace = (path: string) => location.replace(`#/${path}`)
