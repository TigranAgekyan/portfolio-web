import { useRef } from 'react'
import { NetworkArt } from '@/components/NetworkArt'
import { floodIn, gsap, MOTION, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

type Props = { title: string; note: string; id?: string; className?: string }

/**
 * The signature beat: the second ink floods the screen along the page's -8° axis,
 * and the slab rides through it. One per act.
 */
export function InkSwap({ title, note, id, className }: Props) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        floodIn('[data-flood]', root.current, 'top 15%')
        gsap.fromTo(
          '[data-ride]',
          { xPercent: 7 },
          {
            xPercent: -7,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section
      id={id}
      ref={root}
      data-ink="amber"
      aria-label={title}
      className={cn('relative h-[62svh] min-h-[380px] overflow-clip bg-ink md:h-[70svh]', className)}
    >
      <div data-flood className="absolute inset-0 bg-amber">
        <NetworkArt
          seed={3}
          nodes={40}
          width={1440}
          height={620}
          color="var(--ink)"
          className="absolute inset-0 size-full opacity-30"
        />
        <p className="label absolute right-5 bottom-8 font-medium text-ink md:right-12">{note}</p>
        {/* Centring lives on the wrapper so GSAP's ride transform on the h2 can't overwrite it. */}
        <div className="absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2">
          <h2 data-ride className="slab -rotate-[8deg] text-[clamp(2.5rem,11.6vw,14rem)] whitespace-nowrap text-ink">
            {title}
          </h2>
        </div>
      </div>
    </section>
  )
}
