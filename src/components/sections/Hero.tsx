import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import SignalType from '@/components/react-bits/signal-type'
import { GlossaryTerm } from '@/components/GlossaryTerm'
import { lighten, useAccent } from '@/lib/accent'
import { glossary, site } from '@/lib/content'
import { gsap, MOTION, useGSAP } from '@/lib/gsap'

// three.js is heavy: load the field after first paint so the slab lands immediately.
const CircuitFlash = lazy(() => import('@/components/react-bits/circuit-flash'))

export function Hero() {
  const root = useRef<HTMLElement>(null)
  // The WebGL field rebuilds when its colours change, so it follows the accent
  // only once the visitor settles on one instead of on every wheel tick.
  const accent = useAccent()
  const [fieldHex, setFieldHex] = useState(accent.hex)
  useEffect(() => {
    const t = window.setTimeout(() => setFieldHex(accent.hex), 350)
    return () => window.clearTimeout(t)
  }, [accent.hex])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        // Act I: the slab slides in along its own angle, then NAME. ignites.
        const intro = gsap.timeline({ defaults: { ease: 'expo.out' } })
        intro
          .from('[data-hero-bg]', { opacity: 0, duration: 1.6, ease: 'power2.out' })
          .from(
            '[data-slab-line]',
            { xPercent: -18, clipPath: 'inset(-30% 100% -30% 0%)', duration: 1.3, stagger: 0.14 },
            0.15,
          )
          .from('[data-hero-meta]', { y: 16, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.7)
          .from('[data-hero-term]', { x: 24, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.55)

        // Leaving: the slab keeps travelling along its angle and the field sinks.
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
          })
          .to('[data-slab]', { xPercent: -14, yPercent: -18, ease: 'none' }, 0)
          .to('[data-hero-bg]', { yPercent: 18, opacity: 0.25, ease: 'none' }, 0)
          .to('[data-hero-side]', { yPercent: -30, opacity: 0, ease: 'none' }, 0)
      })
    },
    { scope: root },
  )

  const [line1, line2] = site.nameLines
  const handshake = glossary[2]

  return (
    <section id="top" ref={root} aria-label="Intro" className="relative h-svh min-h-[640px] overflow-clip bg-ink">
      <div data-hero-bg className="absolute inset-0 opacity-80">
        <Suspense fallback={null}>
          <CircuitFlash
            colors={[fieldHex, lighten(fieldHex, 0.38)]}
            backgroundColor="#070707"
            target={[0.68, 0.42]}
            coverage={0.5}
            cellSize={10}
            labels={4}
            status={false}
            regions={false}
            glow={0.9}
            brightness={0.85}
            intro={false}
          />
        </Suspense>
      </div>
      {/* Scrim keeps the slab and copy legible over the field. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(7_7_7/0.85)_0%,rgb(7_7_7/0.35)_55%,rgb(7_7_7/0.75)_100%),linear-gradient(0deg,rgb(7_7_7/0.9)_0%,transparent_35%)]"
      />

      <p
        data-hero-meta
        className="label absolute top-[4.6rem] left-5 flex items-center gap-2.5 text-bone/70 md:top-[5.4rem] md:left-12"
      >
        <span className="size-2 bg-amber shadow-[0_0_10px_var(--amber)]" aria-hidden />
        {site.availability}
      </p>

      <h1
        data-slab
        className="slab absolute top-[40%] left-5 origin-left -translate-y-[36%] -rotate-[8deg] text-[min(calc((100vw-40px)/7.2),27svh,16.5rem)] md:top-1/2 md:left-12 md:text-[min(calc((100vw-96px)/7.2),27svh,16.5rem)] lg:text-[min(calc((100vw-420px)/7.1),27svh,16.5rem)]"
      >
        <span data-slab-line className="block text-bone">
          {line1}
        </span>
        <span data-slab-line className="-mt-[0.06em] block">
          <SignalType
            text={line2}
            color="var(--amber)"
            glowColor="var(--amber)"
            unlit="outline"
            glow={0.85}
            glowSize={1.1}
            flickers={4}
            delay={0.9}
            trigger="mount"
            clickCycle={false}
            interference={0.6}
          />
        </span>
        <span className="sr-only"> {site.role}</span>
      </h1>

      <div className="absolute bottom-8 left-5 md:bottom-12 md:left-12">
        <p data-hero-meta className="max-w-[22ch] text-xl font-medium text-bone md:max-w-none md:text-[1.75rem]">
          {site.role}
        </p>
        <p data-hero-meta className="label mt-3 text-bone/60">
          {site.disciplines.join('  /  ')}
        </p>
        <div data-hero-meta className="mt-6 w-[min(100%,22rem)] lg:hidden">
          <GlossaryTerm item={handshake} active />
        </div>
      </div>

      <aside
        data-hero-side
        aria-label="Glossary"
        className="absolute top-[19%] right-12 hidden w-[272px] flex-col gap-4 lg:flex"
      >
        {glossary.map((g) => (
          <div key={g.term} data-hero-term>
            <GlossaryTerm item={g} active={g.term === 'Handshake'} />
          </div>
        ))}
      </aside>

      <a
        href="#manifesto"
        data-hero-meta
        className="label absolute right-12 bottom-12 hidden items-center gap-4 text-bone/60 hover:text-bone lg:flex"
      >
        Scroll
        <span className="block h-px w-40 bg-bone/25" aria-hidden />
      </a>
    </section>
  )
}
