import { lazy, Suspense } from 'react'

// ── Eagerly loaded (above the fold) ───────────────────────────────
import Navbar         from './components/Navbar/Navbar'
import Hero           from './components/Hero/Hero'
import ServicesBridge from './components/ServicesBridge/ServicesBridge'
import WhyUs          from './components/WhyUs/WhyUs'
import ClientStrip    from './components/ClientStrip/ClientStrip'
import WhatsAppFloat  from './components/WhatsAppFloat/WhatsAppFloat'
import ScrollToTop    from './components/ScrollToTop/ScrollToTop'

// ── Lazily loaded (below the fold — load only when needed) ────────
const DomainShowcase = lazy(() => import('./components/DomainShowcase/DomainShowcase'))
const TourDemo       = lazy(() => import('./components/TourDemo/TourDemo'))
const CaseStudies    = lazy(() => import('./components/CaseStudies/CaseStudies'))
const Process        = lazy(() => import('./components/Process/Process'))
const ContactCTA     = lazy(() => import('./components/ContactCTA/ContactCTA'))
const Footer         = lazy(() => import('./components/Footer/Footer'))

// ── Minimal section skeleton shown while lazy chunks load ─────────
function SectionFallback() {
  return (
    <div style={{
      height: '400px',
      background: 'rgba(255,255,255,0.6)',
      borderTop: '1px solid rgba(255,255,255,0.55)',
    }} />
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>

        {/*
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          HOOK — What is Orbis? What do you get?
          Hero headline + ServicesBridge cards answer
          immediately. Cards straddle the fold.
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <Hero />
        <ServicesBridge />

        {/*
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ABOUT US — Who is Orbis, what do we do, where do
          we operate. 2-col: sticky heading left, prose right.
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <WhyUs />


        {/* ── Everything below is lazy-loaded ── */}
        <Suspense fallback={<SectionFallback />}>

          {/*
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            YOUR INDUSTRY — Problem-first by sector.
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          <DomainShowcase />

          {/*
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            CREDIBILITY — Client logos after the domain argument.
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          <ClientStrip />

          {/*
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            THE PRODUCT — Live interactive 360° demo.
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          <TourDemo />

          {/*
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            RESULTS — Outcomes-first case studies.
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          <CaseStudies />

          {/*
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            PROCESS — De-risk the decision.
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          <Process />

          {/*
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            CONVERT — They're ready. Ask for it.
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          <ContactCTA />

        </Suspense>

      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      <WhatsAppFloat />
      <ScrollToTop />
    </>
  )
}
