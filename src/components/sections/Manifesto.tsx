import { useRef } from 'react'
import { GlossaryTerm } from '@/components/GlossaryTerm'
import { manifesto, manifestoHot, payload } from '@/lib/content'
import { gsap, MOTION, useGSAP } from '@/lib/gsap'

/** Act II: the statement is pinned and lights up word by word as you scroll. */
export function Manifesto() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: '+=140%',
            scrub: 0.6,
            pin: true,
          },
        })
        tl.from('[data-word]', { opacity: 0.14, stagger: 0.1, ease: 'none', duration: 0.4 })
          .from('[data-hot]', { opacity: 0.14, '--heat': 0, stagger: 0.12, duration: 0.5, ease: 'none' }, '>-0.1')
          .fromTo('[data-progress]', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: tl.duration() }, 0)
      })
    },
    { scope: root },
  )

  return (
    <section
      id="manifesto"
      ref={root}
      aria-label="Manifesto"
      className="relative flex min-h-svh items-center bg-ink px-5 py-24 md:h-svh md:px-12 md:py-20"
    >
      <div className="grid w-full gap-10 lg:grid-cols-[minmax(0,1fr)_272px] lg:gap-20">
        <p className="slab max-w-[23ch] text-[clamp(1.4rem,min(7vw,5svh),2.5rem)] leading-[1.02] tracking-[-0.025em] [font-stretch:110%] md:text-[clamp(1.75rem,min(5vw,7.6svh),5rem)]">
          {manifesto.split(' ').map((w, i) => (
            <span key={i} data-word className="inline-block whitespace-pre text-bone">
              {w}{' '}
            </span>
          ))}
          {manifestoHot.split(' ').map((w, i) => (
            <span key={`h${i}`} data-hot className="hot-word inline-block whitespace-pre">
              {w}{' '}
            </span>
          ))}
        </p>
        <div className="self-start lg:pt-3">
          <GlossaryTerm item={payload} reveal={false} />
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-10 md:inset-x-12" aria-hidden>
        <div className="h-px bg-bone/15" />
        <div data-progress className="-mt-px h-px origin-left bg-amber shadow-[0_0_8px_var(--amber)]" />
      </div>
    </section>
  )
}
