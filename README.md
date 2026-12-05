# tigranagekyan.com

Portfolio of Tigran Agekyan: a single-page, scroll-driven site in two inks (black and one glowing accent the visitor can retune).

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4 · GSAP ScrollTrigger · Lenis · Base UI · React Bits components · Cloudflare Pages (+ one Pages Function).

## Scripts

| Command                | What it does                                                  |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | Dev server at http://localhost:5173                           |
| `npm run build`        | Type-check and build to `dist/` (also writes `dist/_headers`) |
| `npm run preview`      | Serve the build locally, with the production security headers |
| `npm run lint`         | oxlint                                                        |
| `npm run format`       | Prettier (Tailwind classes sorted)                            |

## Where things live

- `src/lib/content.ts` holds all copy: projects, about, capabilities, process steps. Edit text here, not in components.
- `src/components/sections/` has one file per act of the page, in page order (see `src/App.tsx`).
- `src/components/react-bits/` holds components installed from React Bits; restyled, otherwise left close to upstream.
- `src/lib/accent.ts` is the accent-colour store (the Signal wheel and the phone menu button).
- `security-headers.ts` is the single source for the CSP and other response headers (production and preview).
- `functions/api/homelab.ts` is the Pages Function behind the live Homelab monitor.
- `DESIGN.md` documents the design system.

## Homelab monitor

`/api/homelab` reads the home server's status from Beszel with a read-only user. Set these in Cloudflare Pages → Settings → Variables and Secrets (locally, in `.dev.vars`, which is git-ignored):

- `BESZEL_URL`: the hub's public address
- `BESZEL_EMAIL`: a Beszel user with the `readonly` role
- `BESZEL_PASSWORD`: that user's password (as a secret)
- `BESZEL_SYSTEM`: the server's name in Beszel

Under `npm run dev` there is no function, so the monitor shows "Stats unavailable".

## React Bits

Licensed components install with `npx shadcn@latest add @reactbits-starter/<name>`. The license key lives in `.env.local` (git-ignored); never commit it.
