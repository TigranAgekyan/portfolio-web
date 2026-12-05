import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Live readout of the home server, carried over from the previous portfolio.
 * Data: GET /api/homelab (functions/api/homelab.ts, a Cloudflare Pages Function that
 * reads Beszel with a read-only user and caches for 30 s). Under `npm run dev` there is
 * no function, so it shows "Stats unavailable" with dashes.
 */
type Stats = {
  status: 'up' | 'down' | 'paused' | 'pending'
  cpu: number | null
  memory: number | null
  disk: number | null
  uptime: number | null
}

const pollMs = 30_000

const statusLook = {
  up: { label: 'Live · Beszel', live: true },
  down: { label: 'Offline', live: false },
  paused: { label: 'Monitoring paused', live: false },
  pending: { label: 'Connecting…', live: false },
  loading: { label: 'Connecting…', live: false },
  error: { label: 'Stats unavailable', live: false },
}

const services = [
  { name: 'Seafile', role: 'Private cloud storage' },
  { name: 'Paperless-ngx + n8n', role: 'Auto OCR & tagging' },
  { name: 'Immich', role: 'Photo library' },
  { name: 'Vaultwarden', role: 'Password vault' },
  { name: 'Jellyfin', role: 'Media server' },
  { name: 'Simmer', role: 'Recipe book' },
]

// Several plates (card + open file) share one poll.
let shared: Stats | 'loading' | 'error' = 'loading'
const listeners = new Set<(s: typeof shared) => void>()
let timer: number | undefined

async function load() {
  if (document.hidden) return
  try {
    const res = await fetch('/api/homelab')
    if (!res.ok || !res.headers.get('content-type')?.includes('json')) throw new Error()
    shared = (await res.json()) as Stats
    if (typeof shared !== 'object' || shared === null) throw new Error()
  } catch {
    shared = 'error'
  }
  listeners.forEach((l) => l(shared))
}

function useHomelabStats() {
  const [stats, setStats] = useState(shared)
  useEffect(() => {
    listeners.add(setStats)
    if (listeners.size === 1) {
      load()
      timer = window.setInterval(load, pollMs)
      document.addEventListener('visibilitychange', load)
    }
    return () => {
      listeners.delete(setStats)
      if (listeners.size === 0) {
        window.clearInterval(timer)
        document.removeEventListener('visibilitychange', load)
      }
    }
  }, [])
  return stats
}

function formatUptime(seconds: number) {
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  if (days) return `${days}d ${hours}h`
  if (hours) return `${hours}h ${minutes}m`
  return `${minutes}m`
}

export function HomelabMonitor() {
  const stats = useHomelabStats()
  // Anything unexpected from the API reads as unavailable rather than breaking the card.
  const look = statusLook[typeof stats === 'string' ? stats : stats.status] ?? statusLook.error
  const live = typeof stats === 'object' && stats.status === 'up' ? stats : null

  const readings = [
    { label: 'CPU', percent: live?.cpu },
    { label: 'Memory', percent: live?.memory },
    { label: 'Disk', percent: live?.disk },
    { label: 'Uptime', text: live?.uptime != null ? formatUptime(live.uptime) : undefined },
  ]

  return (
    // Sized in container units so it reads the same on a phone card and the wide desktop plate.
    <div className="flex h-full flex-col gap-[2.2cqi] p-[2.6cqi] font-mono text-[clamp(7px,1.75cqi,12px)] text-bone/60">
      <div className="flex items-center justify-between border-b border-amber/25 pb-[1.4cqi]">
        <span className="inline-flex items-center gap-[1.2cqi]">
          <span className="relative flex size-[1.2cqi] min-h-1.5 min-w-1.5">
            {look.live && <span className="absolute inset-0 bg-amber opacity-60 motion-safe:animate-ping" />}
            <span
              className={cn('relative size-full', look.live ? 'bg-amber shadow-[0_0_8px_var(--amber)]' : 'bg-bone/30')}
            />
          </span>
          <span className={look.live ? 'text-amber' : undefined}>{look.label}</span>
        </span>
        <span>Ubuntu Server</span>
      </div>

      <div className="grid grid-cols-4 gap-[1.4cqi]">
        {readings.map((r) => (
          <div key={r.label} className="border border-amber/25 bg-deep p-[1.4cqi]">
            <span className="block tracking-wider uppercase">{r.label}</span>
            <span className="mt-[0.4cqi] block text-[1.5em] leading-tight text-bone tabular-nums">
              {'text' in r ? (r.text ?? '—') : r.percent != null ? `${Math.round(r.percent)}%` : '—'}
            </span>
            {'percent' in r && (
              <span className="mt-[1cqi] block h-0.5 w-full bg-bone/10">
                <span
                  className="block h-full bg-amber shadow-[0_0_6px_var(--amber)] transition-[width] duration-700"
                  style={{ width: `${Math.min(r.percent ?? 0, 100)}%` }}
                />
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-3 gap-[1.4cqi]">
        {services.map((s) => (
          <div key={s.name} className="flex flex-col justify-center border border-bone/10 bg-ink px-[1.4cqi]">
            <span className="block truncate text-bone/85">{s.name}</span>
            <span className="block truncate text-[0.85em]">{s.role}</span>
          </div>
        ))}
      </div>

      <p className="text-center text-[0.85em] text-bone/40">
        Real stats from my private network · Cloudflare Tunnel + Beszel
      </p>
    </div>
  )
}
