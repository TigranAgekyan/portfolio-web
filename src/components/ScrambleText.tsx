import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/lib/utils'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>_'

/**
 * Decrypts a short label: characters resolve left to right out of noise.
 * Plays once on mount and again when `replayKey` changes. Static under reduced motion.
 */
export function ScrambleText({
  text,
  delay = 0,
  duration = 700,
  replayKey,
}: {
  text: string
  delay?: number
  duration?: number
  replayKey?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion()) {
      el.textContent = text
      return
    }
    let raf = 0
    let start = 0
    const tick = (t: number) => {
      if (!start) start = t
      const p = Math.min(1, (t - start - delay) / duration)
      if (p < 0) {
        el.textContent = text.replace(/\S/g, () => GLYPHS[(Math.random() * GLYPHS.length) | 0])
      } else {
        const solved = Math.floor(p * text.length)
        el.textContent =
          text.slice(0, solved) + text.slice(solved).replace(/\S/g, () => GLYPHS[(Math.random() * GLYPHS.length) | 0])
      }
      if (p < 1) raf = requestAnimationFrame(tick)
      else el.textContent = text
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      el.textContent = text
    }
  }, [text, delay, duration, replayKey])

  return (
    <span aria-label={text} className="tabular-nums">
      <span ref={ref} aria-hidden>
        {text}
      </span>
    </span>
  )
}
