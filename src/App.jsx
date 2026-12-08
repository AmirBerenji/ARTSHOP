import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Visit from './components/Visit.jsx'
import Marquee from './components/Marquee.jsx'
import Gifts from './components/Gifts.jsx'
import Packaging from './components/Packaging.jsx'
import Inquiry from './components/Inquiry.jsx'
import Footer from './components/Footer.jsx'
import { useScrollEffects, usePointerEffects } from './hooks.js'

export default function App() {
  useScrollEffects()
  usePointerEffects()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <Visit />
        <Marquee />
        <Gifts />
        <Packaging />
        <Inquiry />
      </main>
      <Footer />
    </>
  )
}
