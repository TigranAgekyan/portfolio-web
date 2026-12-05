import { ArrowRight } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { ScrambleText } from '@/components/ScrambleText'
import { useAccent } from '@/lib/accent'
import { site } from '@/lib/content'
import { cn, prefersReducedMotion } from '@/lib/utils'

// three.js: load the floor after first paint so the slab and the copy land immediately.
const PerspectiveGrid = lazy(() => import('@/components/react-bits/perspective-grid'))

/** The trace to the missing page: every hop answers except the last. */
function hops(path: string) {
  return [
    { host: 'gateway.local', ms: '1.2 ms' },
    { host: 'edge.cloudflare', ms: '8.4 ms' },
    { host: 'tigranagekyan.com', ms: '14.1 ms' },
    { host: path, ms: null },
  ]
}

/**
 * 404: a packet that never arrived. Same two inks, the -8° slab, and a traceroute
 * that dies on the requested path. Served by Cloudflare Pages for any unknown URL.
 */
export function NotFound() {
  // Shown as text only (React escapes it), clipped so a very long URL can't break the layout.
  const raw = decodeURIComponentSafe(window.location.pathname)
  const path = raw.length > 42 ? `${raw.slice(0, 41)}…` : raw
  const route = hops(path)

  // Hops arrive one by one, like a real trace; all at once under reduced motion.
  const [reduced] = useState(prefersReducedMotion)
  const [shown, setShown] = useState(() => (reduced ? route.length : 0))
  const accent = useAccent()
  useEffect(() => {
    if (shown >= route.length) return
    const t = window.setTimeout(() => setShown((n) => n + 1), shown === 0 ? 600 : 420)
    return () => window.clearTimeout(t)
  }, [shown, route.length])

  return (
    <main className="relative flex min-h-svh flex-col overflow-clip bg-ink px-5 py-5 md:px-12 md:py-7">
      {/* The floor: the accent grid running to the horizon, where the packet went. Still under reduced motion. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 isolate">
        <Suspense fallback={null}>
          <PerspectiveGrid
            height="100%"
            color={accent.hex}
            speed={0.35}
            autoPlay={!reduced}
            gridScale={1.2}
            lineThickness={0.8}
            antialiasQuality={32}
            opacity={0.85}
            perspective={12}
            gridLength={14}
            curve={0.6}
            bottomFade="#070707"
          />
        </Suspense>
        {/* Scrim: keeps the copy on the left legible where the grid is densest. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_7_7/0.8)_0%,rgb(7_7_7/0.35)_55%,transparent_100%)]" />
      </div>

      <header className="relative flex items-center justify-between">
        <a href="/" className="label font-medium hover:text-amber">
          {site.name}
        </a>
        <p className="label flex items-center gap-2.5 text-bone/70">
          <span className="size-2 bg-amber shadow-[0_0_10px_var(--amber)]" aria-hidden />
          Err 404
        </p>
      </header>

      <div className="relative flex flex-1 flex-col justify-center gap-12 py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="min-w-0">
          <p className="label text-amber">No route to host</p>
          <h1 className="mt-8 origin-left -rotate-[8deg] md:mt-12">
            <span className="slab glow-text block text-[clamp(7rem,min(34vw,32svh),22rem)] text-amber">
              <ScrambleText text="404" delay={150} duration={900} />
            </span>
            <span className="slab -mt-[0.1em] block text-[clamp(2.2rem,min(9vw,9svh),6.5rem)] whitespace-nowrap text-bone">
              Packet lost.
            </span>
          </h1>
          <p className="mt-14 max-w-[42ch] text-lg text-bone/80 md:mt-20">
            The page you asked for never reached its destination. It was moved, renamed, or never existed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/"
              className="label inline-flex min-h-12 items-center gap-2.5 bg-amber px-5 py-3.5 font-medium text-ink transition-[background-color,transform] duration-200 ease-(--ease-out-quart) hover:bg-bone active:scale-[0.97]"
            >
              Back to home <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href="/#work"
              className="label inline-flex min-h-12 items-center gap-2.5 border border-bone/25 px-5 py-3.5 text-bone transition-[background-color,color,border-color,transform] duration-200 ease-(--ease-out-quart) hover:border-bone hover:bg-bone hover:text-ink active:scale-[0.97]"
            >
              See the work
            </a>
          </div>
        </div>

        {/* The trace: decorative detail, so screen readers get one summary line instead. */}
        <figure className="w-full max-w-md shrink-0 border border-amber/60 bg-ink/90 lg:w-[380px]">
          <figcaption className="label flex items-center justify-between border-b border-amber/30 px-4 py-3 text-bone/55">
            <span>traceroute</span>
            <span className="text-amber">{shown < route.length ? 'tracing…' : 'failed'}</span>
          </figcaption>
          <p className="sr-only">Trace to {path}: the site answered, the page did not.</p>
          <ol aria-hidden className="px-4 py-4 font-mono text-[0.8125rem] leading-relaxed">
            {route.map((hop, i) => {
              const lost = hop.ms === null
              return (
                <li
                  key={i}
                  className={cn(
                    'flex gap-4 transition-opacity duration-300',
                    i < shown ? 'opacity-100' : 'opacity-0',
                    lost && 'text-amber',
                  )}
                >
                  <span className="w-4 shrink-0 text-bone/40">{i + 1}</span>
                  <span className={cn('min-w-0 flex-1 truncate', !lost && 'text-bone/85')}>{hop.host}</span>
                  <span className={cn('shrink-0 tabular-nums', lost ? 'glow-text' : 'text-bone/50')}>
                    {lost ? '* * *' : hop.ms}
                  </span>
                </li>
              )
            })}
          </ol>
        </figure>
      </div>

      <footer className="relative flex flex-wrap items-center justify-between gap-4">
        <p className="label text-bone/55">Request timed out at hop 4</p>
        <a href={`mailto:${site.email}`} className="label text-bone/70 hover:text-amber">
          Report a broken link
        </a>
      </footer>
    </main>
  )
}

function decodeURIComponentSafe(s: string) {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}
