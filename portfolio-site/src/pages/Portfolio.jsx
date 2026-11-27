import Navbar from '../components/Navbar'
import { ScrollProgress, BackToTop } from '../components/Loader'
import FocusStrip from '../components/FocusStrip'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Experience from '../sections/Experience'
import Projects from '../sections/Projects'
import Certifications from '../sections/Certifications'
import Achievements from '../sections/Achievements'
import Languages from '../sections/Languages'
import Profiles from '../sections/Profiles'
import Contact from '../sections/Contact'
import Footer from '../sections/Footer'

export default function Portfolio() {
  return (
    <div className="bg-mocha min-h-screen pt-20 pb-2">
      <ScrollProgress />
      <Navbar />
      <main>
        <About />
        <FocusStrip />
        <Skills />
        <Experience />
        <Projects />
        <FocusStrip tone="bg-blush text-espresso" />
        <Certifications />
        <Achievements />
        <Languages />
        <Profiles />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
