import { AccentWheel } from '@/components/AccentWheel'
import { Header } from '@/components/Header'
import { SmoothScroll } from '@/components/SmoothScroll'
import { About } from '@/components/sections/About'
import { Capabilities } from '@/components/sections/Capabilities'
import { Contact } from '@/components/sections/Contact'
import { Hero } from '@/components/sections/Hero'
import { InkSwap } from '@/components/sections/InkSwap'
import { Manifesto } from '@/components/sections/Manifesto'
import { Process } from '@/components/sections/Process'
import { Work } from '@/components/sections/Work'
import { projects } from '@/lib/content'

export default function App() {
  return (
    <>
      <SmoothScroll />
      <a
        href="#main"
        className="label fixed top-3 left-3 z-50 -translate-y-20 bg-amber px-3 py-2 text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <AccentWheel />
      <main id="main">
        <Hero />
        <Manifesto />
        <InkSwap title="The Work" note={`Selected work · ${projects.length} files`} />
        <Work />
        <About />
        <Capabilities />
        <Process />
        <Contact />
      </main>
    </>
  )
}
