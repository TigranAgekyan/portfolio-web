import { useRef, useState } from 'react'
import { steps } from '@/lib/content'
import { CINEMA, gsap, useGSAP } from '@/lib/gsap'
import { cn, pad2 } from '@/lib/utils'

/** Act V: the protocol. Pinned on desktop; the amber dot walks the margin column step by step. */
export function Process() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(CINEMA, () => {
        let last = 0
        gsap.fromTo(
          '[data-rail-fill]',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: `+=${steps.length * 60}%`,
              pin: true,
              scrub: 0.4,
              onUpdate: (self) => {
                const i = Math.round(self.progress * (steps.length - 1))
                if (i !== last) {
                  last = i
                  setActive(i)
                }
              },
            },
          },
        )
      })
    },
    { scope: root },
  )

  // Swap the stage content with a short, already-visible-first transition.
  useGSAP(
    () => {
      if (!window.matchMedia(CINEMA).matches) return
      gsap.fromTo(
        '[data-stage] > *',
        { y: 18, opacity: 0, filter: 'blur(6px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, stagger: 0.05, ease: 'expo.out' },
      )
    },
    { scope: root, dependencies: [active] },
  )

  const s = steps[active]

  return (
    <section
      id="process"
      ref={root}
      aria-labelledby="process-title"
      className="relative bg-ink px-5 py-28 md:px-12 cinema:h-svh cinema:py-0"
    >
      <h2 id="process-title" className="sr-only">
        Process
      </h2>

      {/* Static list: mobile and reduced motion. */}
      <ol className="grid gap-12 cinema:hidden">
        {steps.map((st, i) => (
          <li key={st.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-bone/15 pt-6">
            <span className="label text-amber">{pad2(i + 1)}</span>
            <div>
              <h3 className="slab text-[clamp(2rem,7vw,3.5rem)] text-bone">{st.title}</h3>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-bone/80">{st.body}</p>
              <p className="mt-3 font-mono text-[0.8125rem] text-amber">&gt; deliverable: {st.deliverable}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* Pinned stage: desktop with motion. */}
      <div className="hidden h-full grid-cols-[280px_1fr] items-center gap-16 cinema:grid">
        <ol className="relative grid gap-12 pl-8">
          <span aria-hidden className="absolute top-1 bottom-1 left-[6px] w-px bg-bone/20" />
          <span
            aria-hidden
            data-rail-fill
            className="absolute top-1 bottom-1 left-[6px] w-px origin-top bg-amber shadow-[0_0_8px_var(--amber)]"
          />
          {steps.map((st, i) => (
            <li key={st.title} className="relative flex items-center gap-4">
              <span
                aria-hidden
                className={cn(
                  'absolute -left-8 size-[13px] border transition-[background-color,border-color,box-shadow] duration-300',
                  i === active
                    ? 'border-amber bg-amber shadow-[0_0_16px_var(--amber)]'
                    : i < active
                      ? 'border-amber bg-ink'
                      : 'border-bone/40 bg-ink',
                )}
              />
              <span
                className={cn('label transition-colors duration-300', i === active ? 'text-amber' : 'text-bone/60')}
              >
                {pad2(i + 1)}
              </span>
              <span className={cn('label transition-colors duration-300', i === active ? 'text-bone' : 'text-bone/60')}>
                {st.title}
              </span>
            </li>
          ))}
        </ol>

        <div data-stage key={active} className="max-w-[760px]">
          <p className="slab glow-text text-[clamp(7rem,15vw,14rem)] leading-[0.8] text-amber">{pad2(active + 1)}</p>
          <h3 className="slab mt-6 text-[clamp(3rem,7vw,6.5rem)] text-bone">{s.title}</h3>
          <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-bone/80">{s.body}</p>
          <p className="mt-5 font-mono text-[0.8125rem] text-amber">&gt; deliverable: {s.deliverable}</p>
        </div>
      </div>
    </section>
  )
}
