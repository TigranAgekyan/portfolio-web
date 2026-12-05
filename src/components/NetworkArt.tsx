import { useMemo } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  seed?: number
  nodes?: number
  width?: number
  height?: number
  color?: string
  className?: string
}

/** A deterministic network topology: nodes linked to their two nearest neighbours. Pure geometry. */
export function NetworkArt({
  seed = 7,
  nodes = 28,
  width = 800,
  height = 500,
  color = 'var(--amber)',
  className,
}: Props) {
  const { points, edges } = useMemo(() => {
    let s = seed
    const rnd = () => {
      s = (s * 16807) % 2147483647
      return s / 2147483647
    }
    const points = Array.from({ length: nodes }, () => ({ x: rnd() * width, y: rnd() * height, hub: rnd() > 0.85 }))
    const edges: [number, number][] = []
    points.forEach((p, i) => {
      points
        .map((q, j) => [j, Math.hypot(q.x - p.x, q.y - p.y)] as const)
        .sort((a, b) => a[1] - b[1])
        .slice(1, 3)
        .forEach(([j]) => {
          if (j > i) edges.push([i, j])
        })
    })
    return { points, edges }
  }, [seed, nodes, width, height])

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn('pointer-events-none', className)}
      aria-hidden="true"
    >
      <g stroke={color} strokeOpacity={0.45} strokeWidth={1} vectorEffect="non-scaling-stroke">
        {edges.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={points[a].x} y1={points[a].y} x2={points[b].x} y2={points[b].y} />
        ))}
      </g>
      <g fill={color}>
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.hub ? 4 : 1.8} opacity={p.hub ? 1 : 0.7} />
        ))}
      </g>
    </svg>
  )
}
