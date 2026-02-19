import Header from './components/Header'
import Hero from './components/Hero'
import CfoOutcomes from './components/CfoOutcomes'
import WhyNow from './components/WhyNow'
import Products from './components/Products'
import AlwaysOnLayers from './components/AlwaysOnLayers'
import UseCases from './components/UseCases'
import SocialProof from './components/SocialProof'
import RevvoBanner from './components/RevvoBanner'
import ClientsBanner from './components/ClientsBanner'
import PartnersBanner from './components/PartnersBanner'
import FAQ from './components/FAQ'
import CtaForm from './components/CtaForm'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ScrollProgress from './components/ScrollProgress'
import ConsentManager from './components/ConsentManager'
import TagLoader from './components/TagLoader'
import NewRelicBrowser from './components/NewRelicBrowser'

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="main-content">
        <Hero />
        <ClientsBanner />
        <CfoOutcomes />
        <WhyNow />
        <Products />
        <AlwaysOnLayers />
        <UseCases />
        <SocialProof />
        <RevvoBanner />
        <PartnersBanner />
        <FAQ />
        <CtaForm />
      </main>
      <Footer />
      <ScrollToTop />

      {/* Consent + tracking (loads after page) */}
      <ConsentManager />
      <TagLoader />
      <NewRelicBrowser />
    </>
  )
}
