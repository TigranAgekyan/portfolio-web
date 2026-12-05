import { useLenis } from 'lenis/react'
import { useEffect, useRef } from 'react'
import StaggeredMenu from '@/components/react-bits/staggered-menu'
import TextMorph, { type TextMorphHandle } from '@/components/react-bits/text-morph'
import { accents, setAccent, useAccent } from '@/lib/accent'
import { site } from '@/lib/content'

const items = [
  { label: 'Work', ariaLabel: 'Selected work', link: '#work' },
  { label: 'About', ariaLabel: 'About me', link: '#about' },
  { label: 'Capabilities', ariaLabel: 'Capabilities', link: '#capabilities' },
  { label: 'Process', ariaLabel: 'Process', link: '#process' },
  { label: 'Contact', ariaLabel: 'Contact', link: '#contact' },
]

const socials = site.socials.map((s) => ({ label: s.label, link: s.href }))
// Rasterised by Text Morph, so pass the words already in the case they display in.
const words = accents.map((a) => a.name.toUpperCase())

/**
 * Phone navigation: the Staggered Menu, restyled to the two inks. Its layers sweep in
 * accent then ink, like the page's floods. Holds the colour switch on phones, where the
 * desktop Signal wheel is hidden.
 */
export function MobileMenu({ overAmber }: { overAmber: boolean }) {
  const lenis = useLenis()
  const accent = useAccent()
  const index = accents.findIndex((a) => a.name === accent.name)
  const morph = useRef<TextMorphHandle>(null)

  // Morph the label to whichever colour is current (also restores a saved choice on load).
  useEffect(() => {
    morph.current?.goTo(index)
  }, [index])

  return (
    <StaggeredMenu
      isFixed
      position="right"
      colors={['var(--amber)', 'var(--ink-2)']}
      accentColor="var(--amber)"
      menuButtonColor={overAmber ? '#070707' : '#f1ede6'}
      openMenuButtonColor="#f1ede6"
      changeMenuColorOnOpen
      items={items}
      socialItems={socials}
      displaySocials
      displayItemNumbering
      logo={<span className="label font-medium text-bone">{site.name}</span>}
      onMenuOpen={() => lenis?.stop()}
      onMenuClose={() => lenis?.start()}
    >
      <div className="mt-6 border-t border-bone/15 pt-5">
        <p className="label text-bone/55" id="accent-switch-label">
          Signal colour
        </p>
        <button
          type="button"
          onClick={() => setAccent((index + 1) % accents.length)}
          aria-labelledby="accent-switch-label accent-switch-value"
          className="mt-3 flex min-h-12 w-full items-center justify-between gap-4 border border-amber/60 px-4 py-3 text-left transition-[border-color,box-shadow] duration-200 active:scale-[0.98] active:border-amber active:shadow-[0_0_24px_color-mix(in_srgb,var(--amber)_35%,transparent)]"
        >
          <span className="flex min-w-0 items-center gap-3">
            <span aria-hidden className="size-3 shrink-0 bg-amber shadow-[0_0_10px_var(--amber)]" />
            <span id="accent-switch-value" className="sr-only">
              {accent.name}
            </span>
            <span aria-hidden>
              <TextMorph
                ref={morph}
                words={words}
                paused
                intro={false}
                align="left"
                color="currentColor"
                morphColor={accent.hex}
                className="font-display text-xl font-black text-amber"
              />
            </span>
          </span>
          <span aria-hidden className="label shrink-0 text-bone/60">
            Next ↻
          </span>
        </button>
      </div>
    </StaggeredMenu>
  )
}
