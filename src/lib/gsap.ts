import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Motion is allowed (the visitor has not asked to reduce it). */
export const MOTION = '(prefers-reduced-motion: no-preference)'
/** Desktop + motion: where the pinned, cinematic acts run. Mirrors the `cinema:` variant in index.css. */
export const CINEMA = '(min-width: 768px) and (prefers-reduced-motion: no-preference)'

/** The second ink floods the screen along the page's -8° axis as `trigger` scrolls in. */
export function floodIn(target: gsap.TweenTarget, trigger: Element | null, end: string) {
  return gsap.fromTo(
    target,
    { clipPath: 'polygon(0% 100%, 100% 86%, 100% 100%, 0% 100%)' },
    {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      ease: 'none',
      scrollTrigger: { trigger, start: 'top bottom', end, scrub: true },
    },
  )
}

/** Body copy rising into place once, when `trigger` reaches `start`. */
export function riseIn(target: gsap.TweenTarget, trigger: gsap.DOMTarget, start = 'top 82%') {
  return gsap.from(target, {
    y: 20,
    opacity: 0.3,
    stagger: 0.08,
    duration: 0.9,
    ease: 'expo.out',
    scrollTrigger: { trigger, start },
  })
}

export { gsap, ScrollTrigger, useGSAP }
