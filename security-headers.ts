/**
 * Response headers for every page. Single source: vite.config.ts writes them to
 * dist/_headers (read by Cloudflare Pages) and applies them to `npm run preview`.
 * Not used by `npm run dev`: Vite's dev server injects inline styles and scripts.
 */
const csp = [
  "default-src 'self'",
  // Everything is self-hosted: scripts, styles, fonts, images. No inline code anywhere.
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  // The only request the page makes: the Homelab monitor's /api/homelab.
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  // Nothing on the page writes HTML strings, so the browser can refuse all raw-HTML sinks.
  "require-trusted-types-for 'script'",
  "trusted-types 'none'",
  'upgrade-insecure-requests',
].join('; ')

export const securityHeaders: Record<string, string> = {
  'Content-Security-Policy': csp,
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  // Turn off every powerful feature the site doesn't use (clipboard write powers "Copy address").
  'Permissions-Policy':
    'accelerometer=(), camera=(), display-capture=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), usb=(), clipboard-read=(), clipboard-write=(self)',
}

/** Cloudflare Pages `_headers` file: the headers above on every path, long caching for hashed assets. */
export function headersFile() {
  const lines = Object.entries(securityHeaders).map(([name, value]) => `  ${name}: ${value}`)
  return ['/*', ...lines, '', '/assets/*', '  Cache-Control: public, max-age=31536000, immutable', ''].join('\n')
}
