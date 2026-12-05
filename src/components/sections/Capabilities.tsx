import { lazy, Suspense, useRef } from 'react'
import type { TerminalStep } from '@/components/react-bits/terminal-replay'
import { capabilities } from '@/lib/content'
import { gsap, MOTION, riseIn, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

const TerminalReplay = lazy(() => import('@/components/react-bits/terminal-replay'))

// Illustrative session against example.com (not a real result for any site of mine): the kind of check I run.
const hardening: TerminalStep[] = [
  { type: 'command', text: 'curl -sI https://example.com | grep -iE "strict|content-sec|x-frame"' },
  {
    type: 'output',
    lines: [
      'strict-transport-security: max-age=63072000; includeSubDomains; preload',
      "content-security-policy: default-src 'self'; frame-ancestors 'none'",
      'x-frame-options: DENY',
    ],
  },
  { type: 'command', text: 'dig +short example.com CAA' },
  { type: 'output', lines: ['0 issue "letsencrypt.org"'] },
  { type: 'spinner', text: 'TLS handshake', duration: 900, done: 'TLSv1.3 · X25519 · AES_256_GCM', status: 'success' },
  { type: 'pause', duration: 1200 },
]

/** Act IV: what I do. Two rows sit on the grid; the third tilts onto the page's angle and glows. */
export function Capabilities() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.utils.toArray<HTMLElement>('[data-cap]').forEach((row) => {
          gsap.from(row.querySelector('[data-cap-title]'), {
            xPercent: -10,
            opacity: 0.18,
            ease: 'none',
            scrollTrigger: { trigger: row, start: 'top 92%', end: 'top 55%', scrub: true },
          })
          riseIn(row.querySelectorAll('[data-cap-copy]'), row, 'top 75%')
        })
        // The one angle: the network row tilts into place as it arrives.
        gsap.fromTo(
          '[data-tilt]',
          { rotate: 0 },
          {
            rotate: -8,
            ease: 'none',
            scrollTrigger: { trigger: '[data-tilt]', start: 'top 95%', end: 'top 45%', scrub: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section
      id="capabilities"
      ref={root}
      aria-labelledby="cap-title"
      className="bg-ink px-5 py-28 md:px-12 md:pt-40 md:pb-20"
    >
      <h2 id="cap-title" className="sr-only">
        Capabilities
      </h2>
      {capabilities.map((c, i) => {
        const hot = i === capabilities.length - 1
        return (
          <div
            key={c.title}
            data-cap
            className={cn(
              'grid gap-6 border-t border-bone/15 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16',
              hot && 'border-b',
            )}
          >
            <div className={cn(hot && 'lg:pt-12')}>
              <h3
                data-cap-title
                className={cn('slab text-[clamp(2.4rem,6.8vw,7rem)]', hot ? 'glow-text text-amber' : 'text-bone')}
              >
                <span data-tilt={hot ? '' : undefined} className="inline-block origin-left">
                  {c.title}
                </span>
              </h3>
            </div>
            <div className={cn('lg:pt-4', hot && 'lg:pt-12')}>
              <p data-cap-copy className="max-w-[46ch] text-lg leading-relaxed text-bone/80">
                {c.body}
              </p>
              <p data-cap-copy className={cn('mt-4 font-mono text-[0.8125rem]', hot ? 'text-amber' : 'text-bone/50')}>
                &gt; {c.tags}
              </p>
            </div>
            {hot && (
              <div data-cap-copy className="lg:col-span-2 lg:mt-6">
                <Suspense fallback={<div className="h-[236px] max-w-[720px] bg-[#0d0d0d]" />}>
                  <TerminalReplay
                    script={hardening}
                    title="hardening check · illustrative"
                    prompt="$"
                    directory="~"
                    chrome="minimal"
                    theme="dark"
                    accentColor="var(--amber)"
                    windowColor="#0d0d0d"
                    textColor="#f1ede6"
                    fontFamily="'Geist Mono Variable', ui-monospace, monospace"
                    fontSize={13}
                    height={236}
                    radius={0}
                    loop
                    typingSpeed={38}
                    className="max-w-[720px]"
                  />
                </Suspense>
              </div>
            )}
          </div>
        )
      })}
    </section>
  )
}
