import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { useEffect } from 'react'
import { HomelabMonitor } from '@/components/HomelabMonitor'
import { ProjectVisual } from '@/components/ProjectVisual'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { projects, type Project } from '@/lib/content'
import { pad2 } from '@/lib/utils'

type Props = { project: Project | null; onOpenChange: (open: boolean) => void; onNext: () => void }

/** The "file" for a project: slides in from the right, keyboard and screen-reader friendly (Base UI dialog). */
export function ProjectSheet({ project, onOpenChange, onNext }: Props) {
  const lenis = useLenis()
  const open = project !== null

  useEffect(() => {
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
  }, [open, lenis])

  const index = project ? projects.findIndex((p) => p.id === project.id) : 0
  const rows = project
    ? [
        ['Role', project.role],
        ['Stack', project.stackFull],
        ['Infra', project.infra],
        ['Year', project.year],
      ].filter((row): row is [string, string] => Boolean(row[1]))
    : []
  const links = project
    ? [
        project.live && { label: 'Visit live site', href: project.live },
        project.source && { label: 'View source', href: project.source },
      ].filter((l): l is { label: string; href: string } => Boolean(l))
    : []

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        data-lenis-prevent
        className="w-full overflow-y-auto border-l border-amber/60 bg-ink text-bone sm:max-w-[620px]"
      >
        {project && (
          <div className="@container flex min-h-full shrink-0 flex-col px-6 py-8 md:px-10">
            <div className="flex items-center justify-between">
              <p className="label text-amber">
                File {pad2(index + 1)} / {pad2(projects.length)}
              </p>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="label px-2 py-1 text-bone/70 transition-colors hover:bg-bone hover:text-ink"
              >
                Close <span aria-hidden>✕</span>
                <span className="sr-only"> project</span>
              </button>
            </div>
            <ProjectVisual
              seed={index + 13}
              label={project.title}
              image={project.image}
              className="mt-6 aspect-[16/9] w-full shrink-0"
            >
              {project.monitor && <HomelabMonitor />}
            </ProjectVisual>
            <SheetTitle className="slab mt-8 text-[min(clamp(2.4rem,6vw,3.6rem),calc(100cqi/11.6))] text-bone">
              {project.title}
            </SheetTitle>
            <p className="label mt-3 text-bone/55">{[project.kind, project.year].filter(Boolean).join(' · ')}</p>
            <SheetDescription className="mt-5 max-w-[60ch] text-base leading-relaxed text-bone/80">
              {project.summary}
            </SheetDescription>
            <dl className="mt-8">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-bone/15 py-3.5">
                  <dt className="label text-amber">{k}</dt>
                  <dd className="font-mono text-[0.8125rem] text-bone/85">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-10">
              <div className="flex flex-wrap gap-3">
                {links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className={
                      i === 0
                        ? 'label inline-flex items-center gap-2 bg-amber px-5 py-3.5 font-medium text-ink shadow-[0_0_24px_color-mix(in_srgb,var(--amber)_45%,transparent)] transition-[background-color,box-shadow] duration-200 hover:bg-bone hover:shadow-none active:scale-[0.98]'
                        : 'label inline-flex items-center gap-2 border border-bone/40 px-5 py-3.5 font-medium text-bone transition-colors duration-200 hover:bg-bone hover:text-ink active:scale-[0.98]'
                    }
                  >
                    {l.label} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={onNext}
                className="label inline-flex items-center gap-2 px-2 py-1 text-bone/70 transition-colors hover:bg-bone hover:text-ink"
              >
                Next file <ArrowRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
