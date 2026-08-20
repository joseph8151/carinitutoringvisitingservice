import Header from './components/Header'
import Hero from './components/Hero'
import QuickMenu from './components/QuickMenu'
import TrustBar from './components/TrustBar'
import WhichClass from './components/WhichClass'
import ProgramGrid from './components/ProgramGrid'
import AgePrograms from './components/AgePrograms'
import HomeTutoring from './components/HomeTutoring'
import TutorSection from './components/TutorSection'
import InternationalSchool from './components/InternationalSchool'
import LevelTest from './components/LevelTest'
import SceneIllustrations from './components/SceneIllustrations'
import Nationwide from './components/Nationwide'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import MobileCTA from './components/MobileCTA'

function App() {
  return (
    <div className="pb-20 lg:pb-0">
      <Header />
      <main>
        <Hero />
        <QuickMenu />
        <TrustBar />
        <WhichClass />
        <ProgramGrid />
        <AgePrograms />
        <HomeTutoring />
        <TutorSection />
        <InternationalSchool />
        <LevelTest />
        <SceneIllustrations />
        <Nationwide />
        <Reviews />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  )
}

export default App
