import { lazy, Suspense, useRef, useState } from 'react'
import { glossary, site } from '@/lib/content'
import { ScrollTrigger, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { useMediaQuery } from '@/lib/useMediaQuery'

// Phones only, and Text Morph brings three.js: keep it out of the main bundle.
const MobileMenu = lazy(() => import('@/components/MobileMenu').then((m) => ({ default: m.MobileMenu })))

/**
 * Fixed masthead. The nav is the glossary itself. Over amber sections the masthead
 * swaps inks (ink on amber) so it never reads as bone-on-orange.
 */
export function Header() {
  const ref = useRef<HTMLElement>(null)
  const [amber, setAmber] = useState(false)
  const phone = useMediaQuery('(max-width: 767px)')

  useGSAP(() => {
    // Get out of the way while reading down; come back the moment the visitor scrolls up.
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const hide = self.direction === 1 && self.scroll() > 240
        ref.current?.classList.toggle('-translate-y-full', hide)
      },
    })
    const sections = document.querySelectorAll<HTMLElement>('[data-ink="amber"]')
    sections.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 36px',
        end: 'bottom 36px',
        // Created before the pinned sections below it: refresh last so pin spacing is counted.
        refreshPriority: -10,
        onToggle: (self) => setAmber(self.isActive),
      })
    })
  })

  return (
    <>
      <header
        ref={ref}
        data-amber={amber ? '' : undefined}
        className={cn(
          'fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 pt-5 pb-8 transition-[color,background-color,translate] duration-300 ease-(--ease-out-quart) md:px-12 md:pt-7 md:pb-10',
          amber
            ? 'bg-transparent text-ink'
            : 'bg-[linear-gradient(to_bottom,rgb(7_7_7/0.92)_30%,transparent)] text-bone',
        )}
      >
        <a
          href="#top"
          className={cn('label font-medium', amber ? 'hover:underline' : 'hover:text-amber')}
          aria-label={`${site.name}, back to top`}
        >
          {site.name}
        </a>
        <nav aria-label="Glossary" className="hidden items-center gap-8 md:flex">
          {glossary.map((g) => {
            const hot = g.term === 'Handshake'
            return (
              <a
                key={g.term}
                href={g.href}
                className={cn(
                  'label transition-colors duration-200',
                  hot
                    ? amber
                      ? 'bg-ink px-3 py-2.5 text-amber'
                      : 'bg-amber px-3 py-2.5 text-ink hover:bg-bone'
                    : amber
                      ? 'hover:underline'
                      : 'text-bone/70 hover:text-bone',
                )}
              >
                {g.term}
              </a>
            )
          })}
        </nav>
      </header>
      {/* Phones get the Staggered Menu instead of the glossary nav. */}
      {phone && (
        <Suspense fallback={null}>
          <MobileMenu overAmber={amber} />
        </Suspense>
      )}
    </>
  )
}
