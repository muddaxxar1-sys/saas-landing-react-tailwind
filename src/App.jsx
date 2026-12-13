import { useState } from 'react'
import { Navbar } from './components/Navbar.jsx'
import { Hero } from './components/Hero.jsx'
import { LogoStrip } from './components/LogoStrip.jsx'
import { Features } from './components/Features.jsx'
import { Pricing } from './components/Pricing.jsx'
import { Testimonials } from './components/Testimonials.jsx'
import { Faq } from './components/Faq.jsx'
import { Footer } from './components/Footer.jsx'

function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
    >
      Skip to content
    </a>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <SkipLink />
      <Navbar open={menuOpen} setOpen={setMenuOpen} />
      <div {...(menuOpen ? { inert: true } : {})}>
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <LogoStrip />
          <Features />
          <Pricing />
          <Testimonials />
          <Faq />
        </main>
        <Footer />
      </div>
    </>
  )
}
