import Header from './components/Header'
import Hero from './components/Hero'
import Guide from './components/Guide'
import Subjects from './components/Subjects'
import TeacherVideo from './components/TeacherVideo'
import Ages from './components/Ages'
import Visit from './components/Visit'
import Tutors from './components/Tutors'
import SchoolPrep from './components/SchoolPrep'
import Areas from './components/Areas'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import MobileCTA from './components/MobileCTA'

function App() {
  return (
    <div className="pb-18 lg:pb-0">
      <Header />
      <main>
        <Hero />
        <TeacherVideo />
        <Ages />
        <Subjects />
        <Guide />
        <Visit />
        <Tutors />
        <SchoolPrep />
        <Areas />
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
