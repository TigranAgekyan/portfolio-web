import type { ReactNode } from 'react'
import { NetworkArt } from '@/components/NetworkArt'
import { cn } from '@/lib/utils'

export type VisualImage = {
  src: string
  alt: string
  /** browser: wide screenshot in a window frame; phone: tall screenshot in a handset; photo: full-bleed. */
  frame: 'browser' | 'phone' | 'photo'
}

/**
 * A project's duotone "plate": a halftone field and topology in the second ink around a
 * framed screenshot. Images sit tinted in the accent (the page stays monochrome) and show
 * their real colour on hover. Children replace the frame's contents entirely (live panels).
 */
export function ProjectVisual({
  seed,
  label,
  kind = 'Screenshot',
  image,
  children,
  clearCallouts,
  className,
}: {
  seed: number
  label: string
  kind?: string
  image?: VisualImage
  children?: ReactNode
  /** On the project cards the call-outs cover the plate's right edge on desktop: keep content clear of them. */
  clearCallouts?: boolean
  className?: string
}) {
  if (image?.frame === 'photo') {
    return (
      <div className={cn('group/visual relative overflow-hidden border border-amber/35 bg-deep', className)}>
        <Tinted image={image} className="absolute inset-0 size-full object-cover object-[50%_20%]" />
        <div aria-hidden className="halftone pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay" />
      </div>
    )
  }

  return (
    <div
      className={cn(
        'group/visual @container/visual relative overflow-hidden border border-amber/35 bg-deep',
        className,
      )}
    >
      <div
        aria-hidden
        className="halftone absolute inset-0 [mask-image:radial-gradient(ellipse_70%_65%_at_62%_45%,black,transparent)] opacity-40"
      />
      <NetworkArt seed={seed} nodes={24} width={820} height={520} className="absolute inset-0 size-full opacity-80" />

      {image?.frame === 'phone' ? (
        <div className="absolute top-[9%] bottom-[-14%] left-1/2 aspect-[9/19] -translate-x-1/2 overflow-hidden rounded-[1.4rem] border border-amber/70 bg-ink p-[3px] shadow-[0_0_40px_color-mix(in_srgb,var(--amber)_18%,transparent)]">
          <Tinted image={image} className="size-full rounded-[1.2rem] object-cover object-top" />
        </div>
      ) : (
        <div
          className={cn(
            'absolute flex flex-col border border-amber/70 bg-ink/90',
            children ? 'inset-[9%_7%]' : image ? 'inset-[13%_10%_15%]' : 'inset-[18%_22%_20%]',
            (children || image) && clearCallouts && 'lg:right-[calc(16rem+3%)] cinema:right-[calc(9rem+4%)]',
          )}
        >
          <div className="flex h-6 shrink-0 items-center gap-1.5 border-b border-amber/40 px-2.5" aria-hidden>
            <span className="size-1.5 bg-amber/70" />
            <span className="size-1.5 bg-amber/40" />
            <span className="size-1.5 bg-amber/25" />
          </div>
          {children ? (
            <div className="min-h-0 flex-1">{children}</div>
          ) : image ? (
            <Tinted image={image} className="min-h-0 w-full flex-1 object-cover object-top" />
          ) : (
            <p className="label p-4 text-[0.65rem] text-amber/80">
              {kind}
              <br />
              {label} (placeholder)
            </p>
          )}
        </div>
      )}
    </div>
  )
}

/** Accent duotone: greyscale under an accent colour wash; hover (card or plate) reveals the original. */
function Tinted({ image, className }: { image: VisualImage; className?: string }) {
  return (
    <span className={cn('relative block overflow-hidden', className)}>
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className="size-full [object-fit:inherit] object-[inherit] grayscale-[0.85] transition-[filter] duration-500 ease-(--ease-out-quart) group-hover:grayscale-0 group-hover/visual:grayscale-0"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-amber opacity-55 mix-blend-color transition-opacity duration-500 ease-(--ease-out-quart) group-hover:opacity-0 group-hover/visual:opacity-0"
      />
    </span>
  )
}
