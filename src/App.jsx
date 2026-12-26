import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Education from './components/Education.jsx'
import Skills from './components/Skills.jsx'
import IslamicSkills from './components/IslamicSkills.jsx'
import Certificates from './components/Certificates.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Services from './components/Services.jsx'
import QuranicCore from './components/QuranicCore.jsx'
import DownloadCV from './components/DownloadCV.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Particles from './components/Particles.jsx'

export default function App() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Particles />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <IslamicSkills />
        <Certificates />
        <Experience />
        <Projects />
        <Services />
        <QuranicCore />
        <DownloadCV />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
