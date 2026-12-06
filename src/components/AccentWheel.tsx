import { useLenis } from 'lenis/react'
import { useEffect, useId, useRef, useState } from 'react'
import OptionWheel from '@/components/react-bits/option-wheel'
import { accents, getAccentIndex, setAccent, useAccent } from '@/lib/accent'
import { gsap } from '@/lib/gsap'
import { useMediaQuery } from '@/lib/useMediaQuery'
import { prefersReducedMotion } from '@/lib/utils'

const names = accents.map((a) => a.name)

/**
 * Signal tuner: a tab on the left edge that opens a scroll wheel of accent colours.
 * The page dims behind it and recolours live as the wheel turns; click outside or Esc to close.
 */
export function AccentWheel() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const accent = useAccent()
  const lenis = useLenis()
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const backdrop = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const compact = useMediaQuery('(max-width: 639px)')

  const show = () => {
    setMounted(true)
    setOpen(true)
  }

  // Opening mounts the panel straight away (show); closing animates out, then unmounts.
  useEffect(() => {
    if (open || !mounted) return
    const done = () => {
      setMounted(false)
      trigger.current?.focus({ preventScroll: true })
    }
    if (prefersReducedMotion()) return done()
    gsap
      .timeline({ onComplete: done })
      .to(panel.current, { xPercent: -18, opacity: 0, filter: 'blur(6px)', duration: 0.28, ease: 'power2.in' })
      .to(backdrop.current, { opacity: 0, duration: 0.28, ease: 'power2.in' }, 0)
  }, [open, mounted])

  useEffect(() => {
    if (!mounted || !open) return
    lenis?.stop()
    panel.current?.querySelector<HTMLElement>('[role="listbox"]')?.focus({ preventScroll: true })
    if (!prefersReducedMotion()) {
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .fromTo(backdrop.current, { opacity: 0 }, { opacity: 1, duration: 0.5 })
        .fromTo(
          panel.current,
          { xPercent: -24, opacity: 0, filter: 'blur(10px)', scale: 0.96 },
          { xPercent: 0, opacity: 1, filter: 'blur(0px)', scale: 1, duration: 0.7, clearProps: 'filter' },
          0.05,
        )
    }
    return () => {
      lenis?.start()
    }
  }, [mounted, open, lenis])

  // Esc closes; Tab stays inside the panel while it is open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
      } else if (e.key === 'Tab' && panel.current) {
        const items = panel.current.querySelectorAll<HTMLElement>('[role="listbox"], button')
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Change accent colour (now ${accent.name})`}
        onClick={show}
        className="group fixed top-1/2 left-0 z-30 hidden -translate-x-1 -translate-y-1/2 flex-col items-center gap-3 border border-l-0 border-amber/60 bg-ink px-2 py-4 transition-[translate,border-color,box-shadow] duration-300 ease-(--ease-out-quart) hover:translate-x-0 hover:border-amber hover:shadow-[0_0_24px_color-mix(in_srgb,var(--amber)_35%,transparent)] focus-visible:translate-x-0 md:flex"
      >
        <span aria-hidden className="size-2.5 bg-amber shadow-[0_0_10px_var(--amber)]" />
        <span aria-hidden className="label rotate-180 text-bone/80 [writing-mode:vertical-rl] group-hover:text-amber">
          Signal
        </span>
      </button>

      {mounted && (
        <>
          <div ref={backdrop} aria-hidden onClick={() => setOpen(false)} className="fixed inset-0 z-[60] bg-ink/85" />
          <div
            ref={panel}
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Accent colour"
            aria-describedby={`${panelId}-hint`}
            data-lenis-prevent
            className="fixed top-1/2 left-0 isolate z-[61] flex h-[min(50svh,420px)] w-[min(78vw,330px)] -translate-y-1/2 flex-col"
          >
            {/* Edgeless shade so the names read over the dimmed page: no frame, it just fades out. */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-y-[60%] -right-[45%] left-0 -z-10 bg-[radial-gradient(ellipse_70%_40%_at_0%_50%,var(--ink)_45%,transparent_100%)]"
            />
            <div className="relative min-h-0 flex-1">
              {/* Centre rule: the tuned line. */}
              <span
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-0 h-px w-6 bg-amber shadow-[0_0_8px_var(--amber)]"
              />
              <OptionWheel
                items={names}
                ariaLabel="Accent colour"
                defaultSelected={getAccentIndex()}
                onChange={(i) => setAccent(i)}
                loop
                draggable={false}
                side="left"
                inset={compact ? 32 : 36}
                fontSize={compact ? 1 : 1.3}
                spacing={1.5}
                tilt={7}
                blur={1.5}
                fade={0.24}
                minOpacity={0}
                textColor="rgb(241 237 230 / 0.55)"
                activeColor="var(--amber)"
                className="cursor-default! overflow-visible! font-display uppercase [font-stretch:125%] focus-visible:outline-none"
              />
            </div>

            {/* Instructions for screen readers only; the wheel speaks for itself visually. */}
            <p id={`${panelId}-hint`} className="sr-only">
              Scroll or use the arrow keys to change the colour. Press Escape to close.
            </p>
          </div>
        </>
      )}
    </>
  )
}
