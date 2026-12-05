import { useSyncExternalStore } from 'react'

/** The signal colours a visitor can tune the site to. Every one keeps ink text readable on it (≥ 6:1). */
export const accents = [
  { name: 'Signal Amber', hex: '#ff8a1f' },
  { name: 'Ember Red', hex: '#ff4d3a' },
  { name: 'Hot Magenta', hex: '#ff3fa4' },
  { name: 'Ultraviolet', hex: '#a77bff' },
  { name: 'Electric Blue', hex: '#4f8cff' },
  { name: 'Ion Cyan', hex: '#22d3ee' },
  { name: 'Phosphor Green', hex: '#3dff8f' },
  { name: 'Acid Lime', hex: '#c4ff3a' },
  { name: 'Sodium Gold', hex: '#ffcc33' },
] as const

const KEY = 'accent'
const listeners = new Set<() => void>()

function storedIndex() {
  try {
    const i = accents.findIndex((a) => a.name === localStorage.getItem(KEY))
    return i < 0 ? 0 : i
  } catch {
    return 0
  }
}

let current = typeof window === 'undefined' ? 0 : storedIndex()

function paint(i: number) {
  document.documentElement.style.setProperty('--amber', accents[i].hex)
}

/** Call once before first render so a returning visitor never sees the default flash. */
export function initAccent() {
  paint(current)
}

export function setAccent(i: number) {
  if (i === current) return
  current = i
  paint(i)
  try {
    localStorage.setItem(KEY, accents[i].name)
  } catch {
    /* private mode: the choice just isn't remembered */
  }
  listeners.forEach((l) => l())
}

export function getAccentIndex() {
  return current
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

/** Current accent for components that need a literal colour (WebGL). */
export function useAccent() {
  const i = useSyncExternalStore(subscribe, getAccentIndex, () => 0)
  return accents[i]
}

/** Mix a hex colour toward white, for the hot highlight tone. */
export function lighten(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16)
  const ch = (s: number) => Math.round(((n >> s) & 255) + (255 - ((n >> s) & 255)) * amount)
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`
}
