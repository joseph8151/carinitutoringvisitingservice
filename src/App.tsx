import Header from './components/Header'
import Hero from './components/Hero'
import QuickMenu from './components/QuickMenu'
import ProgramGrid from './components/ProgramGrid'
import WhyKarini from './components/WhyKarini'
import AgePrograms from './components/AgePrograms'
import PlayEnglish from './components/PlayEnglish'
import CombinationPrograms from './components/CombinationPrograms'
import LevelTest from './components/LevelTest'
import InternationalSchool from './components/InternationalSchool'
import ArtMusicSports from './components/ArtMusicSports'
import ServiceProcess from './components/ServiceProcess'
import Nationwide from './components/Nationwide'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import ContactForm from './components/ContactForm'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import MobileCTA from './components/MobileCTA'

function App() {
  return (
    <div className="pb-20 lg:pb-0">
      <Header />
      <main>
        <Hero />
        <QuickMenu />
        <ProgramGrid />
        <WhyKarini />
        <AgePrograms />
        <PlayEnglish />
        <CombinationPrograms />
        <LevelTest />
        <InternationalSchool />
        <ArtMusicSports />
        <ServiceProcess />
        <Nationwide />
        <Reviews />
        <FAQ />
        <ContactForm />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  )
}

export default App
