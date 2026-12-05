import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './index.css'
import { NotFound } from './NotFound.tsx'
import { initAccent } from './lib/accent'

// Its own small entry: no three.js, GSAP or Lenis, just the inks, the fonts and the visitor's accent.
initAccent()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NotFound />
  </StrictMode>,
)
