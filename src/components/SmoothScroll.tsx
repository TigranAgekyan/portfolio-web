import { type LenisRef, ReactLenis, useLenis } from 'lenis/react'
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update)
  return null
}

/**
 * In-page links. A pinned section's element sits at the END of its pin spacer once
 * you have scrolled past it, so measure the spacer (the pin's start) instead.
 */
function AnchorLinks() {
  const lenis = useLenis()
  useEffect(() => {
    if (!lenis) return
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return
      const id = a.getAttribute('href')!.slice(1)
      const el = id ? document.getElementById(id) : null
      if (!el) return
      e.preventDefault()
      const pinSpacer = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : null
      lenis.scrollTo((pinSpacer ?? el).getBoundingClientRect().top + window.scrollY, {
        duration: 1.4,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      })
      history.replaceState(null, '', `#${id}`)
      // Move focus with the view, so keyboard and screen-reader users land there too.
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
      el.focus({ preventScroll: true })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [lenis])
  return null
}

/** Lenis on the root scroller, advanced by GSAP's ticker so ScrollTrigger and Lenis share one frame. */
export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    // Fonts change line widths: re-measure triggers once they land.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => gsap.ticker.remove(update)
  }, [])

  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.09 }} ref={lenisRef}>
      <ScrollTriggerSync />
      <AnchorLinks />
    </ReactLenis>
  )
}
