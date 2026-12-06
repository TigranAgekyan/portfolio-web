import simmerShot from '@/assets/img/simmer.webp'
import sleepObserverShot from '@/assets/img/sleepobserver.webp'
import type { VisualImage } from '@/components/ProjectVisual'

// Site content. Facts come from Tigran's own notes; nothing here is invented.
// Still to come (shown as placeholders on the page): an AutoTracker image, résumé PDF,
// and years for experience.

export const site = {
  name: 'Tigran Agekyan',
  nameLines: ['Tigran', 'Agekyan.'] as const,
  email: 'business@tigranagekyan.com',
  role: 'Frontend developer who speaks network.',
  disciplines: ['Front-end', 'Back-end', 'Network & Security'],
  availability: 'Available for work from February 2027',
  socials: [
    { label: 'GitHub', href: 'https://github.com/TigranAgekyan' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tigran-agekyan' },
  ],
}

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Handshake: new project')}`

export type GlossaryTerm = { term: string; definition: string; cta: string; href: string }

export const glossary: GlossaryTerm[] = [
  {
    term: 'Latency',
    definition: 'n. The pause between a click and a reaction. Mine are short.',
    cta: 'Selected work',
    href: '#work',
  },
  {
    term: 'Protocol',
    definition: 'n. The agreed steps two parties follow. Here is mine.',
    cta: 'Process',
    href: '#process',
  },
  {
    term: 'Handshake',
    definition: 'n. The first message that opens a connection. Send it.',
    cta: site.email,
    href: mailto,
  },
]

/** Margin note beside the manifesto. */
export const payload: GlossaryTerm = {
  term: 'Payload',
  definition: 'n. What actually arrives. No trackers, no bloat, nothing you did not ask for.',
  cta: 'Capabilities',
  href: '#capabilities',
}

export const manifesto =
  'Most sites look good. Few are built like infrastructure. I design pages that feel cinematic, and ship them'
export const manifestoHot = 'hardened, fast, and quiet on the wire.'

export type Project = {
  id: string
  title: string
  kind: string
  year?: string
  summary: string
  role: string
  /** Short stack for the call-out on the card. */
  stack: string
  /** Full stack for the project file. */
  stackFull: string
  infra?: string
  /** One detail worth calling out on the card. */
  highlight: string
  source?: string
  live?: string
  image?: VisualImage
  /** Shows the live server monitor in place of a screenshot. */
  monitor?: boolean
}

export const projects: Project[] = [
  {
    id: 'simmer',
    title: 'Simmer',
    kind: 'Recipe book app',
    year: '2026',
    summary:
      "Turns a YouTube video or an article into a structured recipe and saves it to my database. I use it daily on my iPhone, and it's self-hosted on my home server. The URL goes to a FastAPI backend: yt-dlp pulls the captions, or faster-whisper transcribes the audio locally when there are none. Claude Haiku then turns the transcript into recipe JSON, which Pydantic validates before it's saved to PostgreSQL. An Apple Shortcut sends links straight from the share sheet, a sidecar container provides tokens that get past YouTube's bot detection, yt-dlp is rebuilt automatically every week, and the database is backed up off the server every night.",
    role: 'Full-stack build, self-hosted',
    stack: 'React · FastAPI · PostgreSQL · Claude Haiku',
    stackFull:
      'React · TypeScript · Vite (PWA) · React Router · FastAPI · Pydantic · yt-dlp · faster-whisper · ffmpeg · Claude Haiku API · PostgreSQL',
    infra: 'Home server · Docker · Caddy · nginx · Tailscale · nightly off-server backups',
    highlight: 'Share sheet → FastAPI → Claude Haiku → PostgreSQL',
    source: 'https://github.com/TigranAgekyan/recipe-app',
    image: {
      src: simmerShot,
      alt: 'Simmer on iPhone: the Kitchen Journal list of saved recipes',
      frame: 'phone',
    },
  },
  {
    id: 'sleepobserver',
    title: 'SleepObserver',
    kind: 'College final project',
    summary:
      'A full-stack sleep-monitoring system with a React and TypeScript frontend and an Express backend, charting sleep data with Recharts. The full project also had two other parts: an ESP32 hardware prototype with biomedical sensors (heart rate, blood oxygen, accelerometer, temperature), and an enterprise network design across three branches with ACLs and VPN tunnels. When it was deployed on Render, Express intercepted / before the React static build could be served; I fixed that routing.',
    role: 'Full-stack web app',
    stack: 'React · TypeScript · Express · Recharts',
    stackFull: 'React · TypeScript · Node.js · Express · Recharts · ESP32/Arduino · Cisco',
    infra: 'Render',
    highlight: 'ESP32 sensors · 3-branch network with ACLs and VPN',
    source: 'https://github.com/TigranAgekyan/SleepObserver-Final',
    live: 'https://sleepo.tigranagekyan.com',
    image: { src: sleepObserverShot, alt: 'SleepObserver home page with a 3D smartwatch', frame: 'browser' },
    // TODO: live at sleepobserver.tigranagekyan.com once it's deployed.
  },
  {
    id: 'homelab',
    title: 'Homelab',
    kind: 'Self-hosted server',
    summary:
      'A Dell OptiPlex mini PC running Ubuntu Server. Every service runs in Docker under Dockge, behind a Caddy reverse proxy on my own domain, with AdGuard Home handling DNS. Remote access is private over Tailscale, and no router ports are open. I built an n8n workflow that sends new Paperless-ngx documents to the Claude API and fills in their title, tags, type and correspondent automatically.',
    role: 'Build and run',
    stack: 'Docker · Dockge · Caddy · Tailscale',
    stackFull:
      'Paperless-ngx · n8n · Seafile · Immich · Vaultwarden · Trilium Notes · Actual Budget · Jellyfin · Beszel · Uptime Kuma · Homepage · Simmer',
    infra: 'Ubuntu Server · Docker · Dockge · Caddy · AdGuard Home · Tailscale',
    highlight: 'Private over Tailscale · no open router ports',
    monitor: true,
  },
  {
    id: 'autotracker',
    title: 'AutoTracker',
    kind: 'VFX pipeline',
    summary:
      'A script pipeline that chains COLMAP, GLOMAP and FFmpeg for photogrammetry camera tracking in Blender VFX shots.',
    role: 'Script pipeline',
    stack: 'COLMAP · GLOMAP · FFmpeg · Blender',
    stackFull: 'COLMAP · GLOMAP · FFmpeg · Blender',
    highlight: 'Photogrammetry camera tracking for VFX',
  },
]

export const about = {
  titleLines: ["Who's on the", 'other end.'] as const,
  host: {
    term: 'Host',
    definition: 'n. The machine on the other end of a connection. This one answers email.',
    cta: 'Say hello',
    href: mailto,
  } satisfies GlossaryTerm,
  bio: [
    "I'm Tigran, a 22-year-old frontend developer in Tel Aviv. I'm serving in the IDF's C4I Corps in a tech role, working with radio and wireless communications, and I studied networking at Kinneret College for two years, to CCNA standards: designing and building secure networks.",
    'Now I build in React and TypeScript, working toward an intermediate-to-advanced level with a focus on scroll-based animation and visually rich, interactive interfaces. I run my own home server, which hosts my apps and everyday tools. Outside code: VFX in Blender, photography and gaming, and a soft spot for symbolic, meaningful design, like kintsugi.',
  ],
  facts: [
    ['Based in', 'Tel Aviv, Israel'],
    ['Languages', 'Hebrew · Russian · English'],
    ['Currently', 'IDF C4I Corps · radio & wireless communications'],
    ['Studied', 'Networking at Kinneret College · CCNA level'],
    ['Learning', 'Rust'],
    ['Off the clock', 'Blender VFX · photography · gaming'],
  ] as const,
}

export const capabilities = [
  {
    title: 'Front-end',
    body: 'React and TypeScript interfaces, with a focus on scroll-based animation and visually rich, interactive UI.',
    tags: 'react · typescript · tailwind 4 · framer motion · vite · shadcn/ui · canvas/svg',
  },
  {
    title: 'Back-end',
    body: 'APIs in Node.js and Express or Python and FastAPI on PostgreSQL, shipped in Docker on Linux, with the Claude API where it helps.',
    tags: 'node.js · express · fastapi · postgresql · docker · linux · claude api',
  },
  {
    title: 'Network & Security',
    body: "Two years of networking at Kinneret College to CCNA standards, and a tech role in the IDF's C4I Corps. My own server runs private over Tailscale with no open router ports.",
    tags: 'tcp/ip · routing · vpn · acls · firewalls · cisco',
  },
]

export const steps = [
  {
    title: 'Discover',
    body: 'A call and a short questionnaire. Goals, audience, constraints, and what your current setup looks like under the hood.',
    deliverable: 'brief + technical audit',
  },
  {
    title: 'Map',
    body: 'Site structure, content plan, and the infrastructure map: domains, hosting, email, and who has access to what.',
    deliverable: 'sitemap + infra diagram',
  },
  {
    title: 'Design',
    body: 'Art direction and full-fidelity design for every breakpoint, with motion prototyped early so the cinematic parts are part of the plan, not an afterthought.',
    deliverable: 'approved figma + motion spec',
  },
  {
    title: 'Build & Harden',
    body: 'The build, tested on real devices, then locked down: TLS, security headers, CSP, backups, and least-privilege access.',
    deliverable: 'production site + hardening report',
  },
  {
    title: 'Launch & Monitor',
    body: 'A planned cutover with zero downtime, then uptime and certificate monitoring so problems are caught before you notice.',
    deliverable: 'launch + monitoring handoff',
  },
]
