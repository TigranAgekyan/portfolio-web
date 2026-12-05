import { useRef } from 'react'
import { GlossaryTerm } from '@/components/GlossaryTerm'
import portrait from '@/assets/img/portrait.webp'
import { ProjectVisual } from '@/components/ProjectVisual'
import { about, site } from '@/lib/content'
import { gsap, MOTION, riseIn, useGSAP } from '@/lib/gsap'

/** Act: who is behind the work. The portrait tilts onto the page's -8° axis as it arrives. */
export function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.from('[data-about-line]', {
          yPercent: 105,
          duration: 1.1,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: { trigger: '[data-about-title]', start: 'top 82%' },
        })
        // The one angle: the portrait swings onto the axis and drifts against the scroll.
        gsap.fromTo(
          '[data-portrait]',
          { rotate: 0, yPercent: 8 },
          {
            rotate: -8,
            yPercent: -4,
            ease: 'none',
            scrollTrigger: { trigger: '[data-portrait]', start: 'top 95%', end: 'bottom 30%', scrub: true },
          },
        )
        riseIn('[data-about-copy]', '[data-about-copy]')
        gsap.from('[data-fact-rule]', {
          scaleX: 0,
          stagger: 0.07,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: { trigger: '[data-facts]', start: 'top 85%' },
        })
      })
    },
    { scope: root },
  )

  return (
    <section
      id="about"
      ref={root}
      aria-labelledby="about-title"
      className="relative overflow-clip bg-ink px-5 py-28 md:px-12 md:py-40"
    >
      <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="order-2 lg:order-none lg:col-start-1 lg:row-start-1 lg:pt-24">
          {/* Static tilt for reduced motion; the scroll animation drives it otherwise. */}
          <div className="mx-auto max-w-[300px] motion-reduce:-rotate-[8deg] sm:max-w-[380px] lg:mx-0 lg:max-w-[460px]">
            <div data-portrait className="glow-edge">
              <ProjectVisual
                seed={29}
                kind="Portrait"
                label={site.name}
                image={{ src: portrait, alt: `Portrait of ${site.name}`, frame: 'photo' }}
                className="aspect-[4/5] w-full border-0"
              />
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-none lg:col-start-2 lg:row-start-1">
          <h2
            id="about-title"
            data-about-title
            className="slab text-[clamp(1.9rem,7.9vw,4.5rem)] text-bone md:text-[clamp(2.4rem,7.4vw,4.5rem)] lg:text-[clamp(3rem,4.4vw,6rem)]"
          >
            {about.titleLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.04em]">
                <span data-about-line className={i === 1 ? 'block text-amber' : 'block'}>
                  {line}
                </span>
              </span>
            ))}
          </h2>

          <div className="mt-10 grid max-w-[62ch] gap-5">
            {about.bio.map((p) => (
              <p key={p.slice(0, 24)} data-about-copy className="text-lg leading-relaxed text-bone/80">
                {p}
              </p>
            ))}
          </div>

          <dl data-facts className="mt-12 max-w-[720px]">
            {about.facts.map(([k, v]) => (
              <div key={k} className="relative grid grid-cols-[8.5rem_1fr] gap-4 py-3.5 sm:grid-cols-[10rem_1fr]">
                <span data-fact-rule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-bone/15" />
                <dt className="label text-amber">{k}</dt>
                <dd className="font-mono text-[0.8125rem] text-bone/85">{v}</dd>
              </div>
            ))}
          </dl>

          <div data-about-copy className="mt-12 w-[min(100%,272px)]">
            <GlossaryTerm item={about.host} reveal={false} />
          </div>
        </div>
      </div>
    </section>
  )
}
