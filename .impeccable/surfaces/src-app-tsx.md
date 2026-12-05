---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface: Home (single-page portfolio)

Scope: the whole one-page site, src/App.tsx and its sections. Visitor mode: Experience (the work leads; the email is the single destination).

Audience: clients hiring a web designer. Action: send an email (mailto). Proof: placeholder projects, clearly marked, opening a detail panel (description, stack, role). Constraints: monochrome + one glowing amber accent (user-pinned); bold futuristic type; scroll-driven cinematic motion; reduced-motion fallback.

Chosen direction: Duotone Transmission (bolder re-roll, lead card). Memorable moment: the angled name slab and a margin glossary of networking terms that act as the navigation, with HANDSHAKE as the live email.

## Direction contract

THESIS: A portfolio printed in two inks, black and glowing amber, like an early-90s techno-utopian magazine spread. Every element, photos, rules, boxes and type, is in those two inks plus white text. It refuses the category default: a centered hero, a grid of equal project cards, gray-on-black glassmorphism.

OWN-WORLD: Near-black ground (#070707), bone white text, amber (#ff8a1f) as the second ink with glow only on edges and type. Imagery is a duotone amber-to-black map. Headline slabs are tilted about -8deg in extended black caps. The margin glossary boxes have hairline amber rules and mono labels. Hover and press invert. Exactly one off-grid angle per section (Merz raise). Glow stays on edges, never as blobs (cloud raise).

STORY: The visitor learns this designer builds premium sites and understands the network beneath them (latency, TLS, DNS, hardening). They come to believe the craft of the page itself is the proof. They follow the glossary terms through sections and end by starting a HANDSHAKE (email).

FIRST VIEWPORT: Full-bleed black. The name sits as a giant extended-black slab tilted -8deg across the top third, overprinted on a duotone amber network-topology image. A right margin glossary column holds 3 terms: LATENCY → work, PROTOCOL → process, HANDSHAKE → the live mailto, amber and unmistakable. The role line "Web designer · network & security" sits bottom-left. The nav is the glossary itself.

FORM: Duotone Transmission (catalog digital-design-canon-mondo-tech-utopian-spread fused with the product), dealt lead of the bolder re-roll 1; seed:742ceb1be516cc5c. Signature interaction: a duotone channel swap. At scroll thresholds the whole page inverts its two inks (amber field / black ink) for one cinematic beat per act. Motion grammar: scrubbed GSAP ScrollTrigger timelines with pinned acts, slab type sliding in on its angle, glossary terms decrypting, Lenis smooth scroll. Raises: Merz (one deliberate off-grid angle per section), Orizuru (process as numbered margin steps with one amber dot on the active step), Iridescent cloud (glow confined to edges).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
