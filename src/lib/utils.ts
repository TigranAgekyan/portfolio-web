export { cn } from 'cn'

/** 0 → "01": file and step numbers. */
export const pad2 = (n: number) => String(n).padStart(2, '0')

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
