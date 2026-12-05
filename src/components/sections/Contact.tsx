import { ArrowRight, Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { NetworkArt } from '@/components/NetworkArt'
import { mailto, site } from '@/lib/content'
import { floodIn, gsap, MOTION, useGSAP } from '@/lib/gsap'

const year = new Date().getFullYear()
const [mailbox, domain] = site.email.split('@')

/** Final act: the whole page swaps to the second ink and asks for one thing, an email. */
export function Contact() {
  const root = useRef<HTMLElement>(null)
  const btn = useRef<HTMLAnchorElement>(null)
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        floodIn('[data-flood]', root.current, 'top 10%')
        gsap.from('[data-close-line]', {
          xPercent: -14,
          clipPath: 'inset(-30% 100% -30% 0%)',
          duration: 1.2,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 35%' },
        })
      })

      // Magnetic pull on the primary action (fine pointers only).
      mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const el = btn.current!
        const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
        const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          x((e.clientX - (r.left + r.width / 2)) * 0.18)
          y((e.clientY - (r.top + r.height / 2)) * 0.3)
        }
        const leave = () => {
          x(0)
          y(0)
        }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        return () => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        }
      })
    },
    { scope: root },
  )

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = mailto
    }
  }

  return (
    <section id="contact" ref={root} data-ink="amber" aria-labelledby="contact-title" className="relative bg-ink">
      <div data-flood className="relative flex min-h-svh flex-col bg-amber text-ink">
        <NetworkArt
          seed={21}
          nodes={50}
          width={1440}
          height={900}
          color="var(--ink)"
          className="absolute inset-0 size-full opacity-25"
        />

        <div className="relative flex flex-1 flex-col justify-center px-5 pt-32 pb-16 md:px-12">
          <h2 id="contact-title" className="slab origin-left -rotate-[8deg] text-[clamp(2.2rem,9.4vw,11rem)] text-ink">
            <span data-close-line className="block">
              Start a
            </span>
            <span data-close-line className="block">
              Handshake.
            </span>
          </h2>

          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-5 md:mt-24">
            <a
              ref={btn}
              href={mailto}
              className="group inline-flex max-w-full min-w-0 items-center gap-4 bg-ink px-5 py-5 text-amber transition-[background-color,color] duration-200 hover:bg-bone hover:text-ink sm:px-6 md:px-9 md:py-6"
            >
              <span className="min-w-0 font-display text-[min(1.25rem,calc((100vw-90px)/13))] font-black [font-stretch:115%] [text-shadow:var(--glow)] group-hover:[text-shadow:none] sm:text-[clamp(1.25rem,2.6vw,2.25rem)]">
                {/* Long address: on narrow screens it breaks before the @ rather than overflowing. */}
                {mailbox}
                <wbr />@{domain}
              </span>
              <ArrowRight
                className="hidden size-7 shrink-0 transition-transform duration-300 ease-(--ease-out-quart) group-hover:translate-x-1.5 sm:block"
                aria-hidden
              />
            </a>
            <div className="flex flex-col gap-2">
              <p className="text-lg font-medium">One email is all it takes.</p>
              <button
                type="button"
                onClick={copy}
                className="label -ml-1 inline-flex min-h-11 w-fit items-center gap-2 px-1 text-ink/75 transition-colors hover:bg-ink hover:text-amber"
              >
                {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                <span aria-live="polite">{copied ? 'Copied to clipboard' : 'Copy address'}</span>
              </button>
            </div>
          </div>
        </div>

        <footer className="relative flex flex-wrap items-center justify-between gap-4 bg-ink px-5 py-5 text-bone md:px-12">
          <p className="label text-bone/55">
            © {year} {site.name}
          </p>
          <ul className="flex gap-6">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="label inline-flex min-h-11 items-center text-bone/80 hover:text-amber"
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="label text-amber">Served over TLS 1.3 · 0 trackers</p>
        </footer>
      </div>
    </section>
  )
}
