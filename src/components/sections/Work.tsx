import { ArrowRight } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { lazy, Suspense, useRef, useState } from 'react'
import { HomelabMonitor } from '@/components/HomelabMonitor'
import { ProjectSheet } from '@/components/ProjectSheet'
import { ProjectVisual } from '@/components/ProjectVisual'
import { lighten, useAccent } from '@/lib/accent'
import { projects, type Project } from '@/lib/content'
import { CINEMA, gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { pad2 } from '@/lib/utils'

// WebGL: load after first paint, it's background only.
const GhostFibers = lazy(() => import('@/components/react-bits/ghost-fibers'))

/** Act III: the files travel past horizontally while the section is pinned. */
export function Work() {
  const root = useRef<HTMLElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState<Project | null>(null)
  const travelST = useRef<ScrollTrigger | null>(null)
  const lenis = useLenis()
  const accent = useAccent()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(CINEMA, () => {
        const track = root.current!.querySelector<HTMLElement>('[data-track]')!
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
        let last = -1
        const travel = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.min(projects.length - 1, Math.floor(self.progress * projects.length))
              if (i !== last && counter.current) {
                last = i
                counter.current.textContent = pad2(i + 1)
              }
            },
          },
        })

        travelST.current = travel.scrollTrigger ?? null

        // Leader lines draw out to their call-outs as each file reaches centre stage.
        gsap.utils.toArray<HTMLElement>('[data-card]').forEach((card, i) => {
          gsap
            .timeline({
              // The first file is already centre stage when the pin starts: draw it on arrival.
              scrollTrigger:
                i === 0
                  ? { trigger: root.current, start: 'top 45%', toggleActions: 'play none none reverse' }
                  : {
                      trigger: card,
                      containerAnimation: travel,
                      start: 'left 70%',
                      toggleActions: 'play none none reverse',
                    },
            })
            .from(card.querySelectorAll('[data-leader]'), { scaleX: 0, duration: 0.6, stagger: 0.1, ease: 'expo.out' })
            .from(
              card.querySelectorAll('[data-callout]'),
              { opacity: 0, x: -10, duration: 0.5, stagger: 0.1, ease: 'expo.out' },
              0.2,
            )
        })
      })
    },
    { scope: root },
  )

  const openAt = (i: number) => setOpen(projects[(i + projects.length) % projects.length])

  // Keyboard users: bring an off-screen file into view when it receives focus.
  const revealCard = (i: number) => {
    const st = travelST.current
    if (!st) return
    const target = st.start + (st.end - st.start) * (i / Math.max(1, projects.length - 1))
    lenis?.scrollTo(target, { immediate: true })
  }

  return (
    <section
      id="work"
      ref={root}
      aria-label="Selected work"
      className="relative bg-ink cinema:h-svh cinema:overflow-clip"
    >
      <div className="flex items-center justify-between px-5 pt-14 md:px-12 cinema:absolute cinema:inset-x-12 cinema:top-24 cinema:z-10 cinema:p-0">
        <p className="label text-bone/60">
          <span className="text-amber">Latency</span> · {projects.length} files
          <span className="hidden cinema:inline"> · scroll to travel →</span>
        </p>
        <p className="label hidden text-amber cinema:block" aria-hidden>
          <span ref={counter}>01</span> — {pad2(projects.length)}
        </p>
      </div>

      {/* Ambient layer: faint fibers in the accent, so the act breathes without competing with the files. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60">
        <Suspense fallback={null}>
          <GhostFibers
            glowColor={accent.hex}
            secondaryColor={lighten(accent.hex, 0.3)}
            speed={0.3}
            rollSpeed={0.08}
            threads={56}
            particles={0.25}
            sparkle={0.2}
            glow={0.75}
            brightness={0.8}
            vignette={0.7}
            grain={0}
            mouseInteraction={false}
            pulseOnClick={false}
            intro={false}
          />
        </Suspense>
      </div>

      <div
        data-track
        className="relative flex flex-col gap-20 px-5 pt-10 pb-24 md:px-12 cinema:h-full cinema:w-max cinema:flex-row cinema:items-center cinema:gap-[calc(6rem+max(5vw,4rem))] cinema:pt-10 cinema:pr-[24vw] cinema:pb-0"
      >
        {projects.map((p, i) => (
          <article
            key={p.id}
            data-card
            className="@container relative md:max-w-[820px] cinema:w-[min(62vw,940px,calc(175svh-660px))] cinema:max-w-none cinema:pt-16"
          >
            <div className="relative">
              <button
                type="button"
                onClick={() => openAt(i)}
                onFocus={() => revealCard(i)}
                className="group block w-full text-left"
                aria-label={`Open ${p.title}`}
              >
                <ProjectVisual
                  seed={i + 11}
                  label={p.title}
                  image={p.image}
                  clearCallouts
                  className="aspect-[16/10] w-full transition-[border-color,box-shadow] duration-300 group-hover:border-amber group-hover:shadow-[0_0_40px_color-mix(in_srgb,var(--amber)_25%,transparent)]"
                >
                  {p.monitor && <HomelabMonitor />}
                </ProjectVisual>
              </button>
              {/* Call-outs annotate every file like a spec. On desktop they hang 6rem past the card's
                  right edge; the track gap is that overhang plus clear space. */}
              <ul className="mt-5 grid gap-2 lg:absolute lg:top-[10%] lg:right-4 lg:mt-0 lg:gap-[1.7vw] cinema:-right-24">
                {[
                  ['Stack', p.stack],
                  ['Role', p.role],
                  ['Highlight', p.highlight],
                ].map(([k, v]) => (
                  <li key={k} className="flex items-center">
                    <span aria-hidden className="relative hidden h-px w-12 shrink-0 lg:block">
                      <span
                        data-leader
                        className="absolute inset-0 origin-left bg-amber shadow-[0_0_6px_var(--amber)]"
                      />
                      <span className="absolute -top-[4px] -left-[4px] size-[9px] bg-amber" />
                    </span>
                    <span data-callout className="flex gap-3 border border-amber/60 bg-ink px-3 py-2 lg:block lg:w-48">
                      <span className="label block text-[0.68rem] text-amber">{k}</span>
                      <span className="block font-mono text-xs text-bone/85">{v}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 cinema:flex-nowrap">
              <h3 className="slab min-w-0 text-[min(clamp(2.4rem,4.6vw,4.6rem),calc(100cqi/11.6))] text-bone cinema:text-[min(calc((100cqi-190px)/10.8),4.6rem)]">
                {p.title}
              </h3>
              <button
                type="button"
                onClick={() => openAt(i)}
                onFocus={() => revealCard(i)}
                className="label inline-flex shrink-0 items-center gap-2.5 bg-bone px-5 py-3.5 font-medium text-ink transition-[background-color,color,transform] duration-200 ease-(--ease-out-quart) hover:bg-amber active:scale-[0.97]"
              >
                Open file <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
            <p className="label mt-3 text-bone/55">{[p.kind, p.year].filter(Boolean).join(' · ')}</p>
          </article>
        ))}
      </div>

      <ProjectSheet
        project={open}
        onOpenChange={(o) => !o && setOpen(null)}
        onNext={() => open && openAt(projects.findIndex((p) => p.id === open.id) + 1)}
      />
    </section>
  )
}
