// Cloudflare Pages Function behind the Homelab card's live stats:
// GET /api/homelab returns the home server's current status from the Beszel
// hub, trimmed to what the card shows: { status, cpu, memory, disk, uptime }
// (percentages, uptime in seconds). Each answer, success or failure, is cached for
// 30 seconds, so the hub is asked at most twice a minute however many people visit.
//
// Beszel's API needs a login, so this signs in as a read-only Beszel user.
// Needs these variables (Pages dashboard > Settings > Variables and Secrets;
// locally in .dev.vars):
//   BESZEL_URL       the hub's public address, e.g. https://beszel.example.com
//   BESZEL_EMAIL     a Beszel user with the "readonly" role
//   BESZEL_PASSWORD  that user's password (as a secret)
//   BESZEL_SYSTEM    the server's name as shown in Beszel
interface Env {
  BESZEL_URL: string
  BESZEL_EMAIL: string
  BESZEL_PASSWORD: string
  BESZEL_SYSTEM: string
}

// Parts of a Beszel `systems` record used here. `info` keys are Beszel's
// short names: u = uptime (s), cpu / mp / dp = CPU / memory / disk use (%)
interface BeszelSystem {
  status: 'up' | 'down' | 'paused' | 'pending'
  info: { u?: number; cpu?: number; mp?: number; dp?: number }
}

const cacheSeconds = 30
// Upstream calls give up after this, so a hung hub can't hold requests open.
const upstreamTimeoutMs = 5000

// Workers' shared edge cache (not in the DOM's CacheStorage type)
const edgeCache = () => (caches as unknown as { default: Cache }).default

// The function's own responses don't get the site's _headers, so set the essentials here.
const baseHeaders = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': `public, max-age=${cacheSeconds}`,
  'X-Content-Type-Options': 'nosniff',
  'Cross-Origin-Resource-Policy': 'same-origin',
}

export async function onRequestGet({ request, env }: { request: Request; env: Env }) {
  // One fixed cache key, ignoring the query string: otherwise `?anything` would bypass the
  // cache and every such request would sign in to Beszel.
  const key = new Request(new URL('/api/homelab', request.url).toString())
  const cache = edgeCache()
  const cached = await cache.match(key)
  if (cached) return cached

  let response: Response
  try {
    response = new Response(JSON.stringify(await fetchStats(env)), { headers: baseHeaders })
  } catch (error) {
    console.error('Beszel error:', error)
    // Cached too, so an outage costs one upstream attempt per 30 s, not one per visitor.
    response = new Response(JSON.stringify({ error: 'Stats unavailable.' }), { status: 502, headers: baseHeaders })
  }
  await cache.put(key, response.clone())
  return response
}

// Only finite percentages / seconds pass through; anything else becomes null.
const num = (value: unknown, max = Infinity) =>
  typeof value === 'number' && Number.isFinite(value) ? Math.min(Math.max(value, 0), max) : null

const statuses = ['up', 'down', 'paused', 'pending'] as const

async function fetchStats(env: Env) {
  const hub = env.BESZEL_URL.replace(/\/$/, '')

  // Beszel runs on PocketBase: sign in for a token, then read the system record
  const auth = await fetch(`${hub}/api/collections/users/auth-with-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identity: env.BESZEL_EMAIL, password: env.BESZEL_PASSWORD }),
    signal: AbortSignal.timeout(upstreamTimeoutMs),
  })
  if (!auth.ok) throw new Error(`sign-in failed (${auth.status})`)
  const { token } = (await auth.json()) as { token: string }

  const filter = encodeURIComponent(`name="${env.BESZEL_SYSTEM.replace(/"/g, '')}"`)
  const records = await fetch(`${hub}/api/collections/systems/records?filter=${filter}&perPage=1`, {
    headers: { Authorization: token },
    signal: AbortSignal.timeout(upstreamTimeoutMs),
  })
  if (!records.ok) throw new Error(`systems request failed (${records.status})`)
  const [system] = ((await records.json()) as { items: BeszelSystem[] }).items
  if (!system) throw new Error(`no system named "${env.BESZEL_SYSTEM}"`)

  // Return only what the card shows, validated: never pass the raw record through.
  const { info } = system
  return {
    status: statuses.includes(system.status) ? system.status : 'pending',
    cpu: num(info?.cpu, 100),
    memory: num(info?.mp, 100),
    disk: num(info?.dp, 100),
    uptime: num(info?.u),
  }
}
