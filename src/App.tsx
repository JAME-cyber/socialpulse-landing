import Nav from './components/Nav'
import Hero from './components/Hero'
import Stats from './components/Stats'
import BeforeAfter from './components/BeforeAfter'
import Verticals from './components/Verticals'
import Framework from './components/Framework'
import Testimonials from './components/Testimonials'
import Demo from './components/Demo'
import Integrations from './components/Integrations'
import Security from './components/Security'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

function CTA() {
  return (
    <section className="py-16 px-6 text-center">
      <div className="max-w-[700px] mx-auto">
        <h2 className="text-[clamp(24px,3vw,36px)] font-extrabold tracking-tight mb-4">
          Prêt à automatiser votre prospection ?
        </h2>
        <p className="text-base text-text2 mb-8 max-w-[480px] mx-auto">
          2 382 leads générés. 12 secteurs. 1 pipeline automatisé. Commencez maintenant.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3.5 rounded-[10px] text-sm font-semibold cursor-pointer bg-pulse text-white border-0 hover:bg-pulse2 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_var(--color-pulse-glow)] transition-all duration-200"
          >
            Lancer la Demo
          </button>
          <button
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3.5 rounded-[10px] text-sm font-semibold cursor-pointer bg-white/5 text-text border border-border2 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200"
          >
            Voir les Tarifs
          </button>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <BeforeAfter />
        <Verticals />
        <Framework />
        <Testimonials />
        <CTA />
        <Demo />
        <Integrations />
        <Security />
        <CTA />
        <Pricing />
      </main>
      <Footer />
    </>
  )
}
