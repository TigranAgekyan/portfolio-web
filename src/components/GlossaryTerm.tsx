import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { ScrambleText } from '@/components/ScrambleText'
import type { GlossaryTerm as Term } from '@/lib/content'
import { cn } from '@/lib/utils'

type Props = { item: Term; active?: boolean; className?: string; reveal?: boolean }

/** A margin glossary box: a term, its definition, and where it leads. The whole box is the link. */
export function GlossaryTerm({ item, active, className, reveal = true }: Props) {
  const [replay, setReplay] = useState(0)
  const external = item.href.startsWith('mailto:')
  const Icon = external ? ArrowUpRight : ArrowRight
  return (
    <a
      href={item.href}
      onPointerEnter={() => reveal && setReplay((n) => n + 1)}
      className={cn(
        'group block border px-[18px] py-4 transition-[background-color,color,box-shadow] duration-300 ease-(--ease-out-quart)',
        active
          ? 'border-amber bg-amber text-ink shadow-[0_0_32px_color-mix(in_srgb,var(--amber)_45%,transparent)] hover:border-bone hover:bg-bone hover:shadow-none'
          : 'border-amber/60 text-bone hover:border-bone hover:bg-bone hover:text-ink',
        className,
      )}
    >
      <span className={cn('label block font-medium', active ? 'text-ink' : 'text-amber group-hover:text-ink')}>
        {reveal ? (
          <ScrambleText text={item.term.toUpperCase()} delay={500} replayKey={replay} />
        ) : (
          item.term.toUpperCase()
        )}
      </span>
      <span
        className={cn(
          'mt-2 block text-sm leading-[1.45]',
          active ? 'text-ink/80' : 'text-bone/70 group-hover:text-ink/75',
        )}
      >
        {item.definition}
      </span>
      <span className="mt-2 flex items-center gap-1.5 font-mono text-xs">
        <Icon
          className="size-3.5 transition-transform duration-300 ease-(--ease-out-quart) group-hover:translate-x-0.5"
          aria-hidden
        />
        {item.cta}
      </span>
    </a>
  )
}
