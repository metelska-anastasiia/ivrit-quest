import { useSyncExternalStore } from 'react'

interface InstallEvent extends Event { prompt(): Promise<void> }
let event: InstallEvent | undefined
const listeners = new Set<() => void>()
const set = (e?: InstallEvent) => { event = e; listeners.forEach((l) => l()) }

addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); set(e as InstallEvent) })
addEventListener('appinstalled', () => set())

export const useInstallPrompt = () => useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l) }, () => event)
export const isInstalled = () => matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
export const isApple = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.userAgent.includes('Mac') && navigator.maxTouchPoints > 1)
