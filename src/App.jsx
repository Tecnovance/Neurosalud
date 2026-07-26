import TopBar from './components/TopBar.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import Services from './components/Services.jsx'
import About from './components/About.jsx'
import WhyChoose from './components/WhyChoose.jsx'
import Testimonials from './components/Testimonials.jsx'
import Locations from './components/Locations.jsx'
import CtaBand from './components/CtaBand.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsappFab from './components/WhatsappFab.jsx'

export default function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <About />
        <WhyChoose />
        <Testimonials />
        <Locations />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <WhatsappFab />
    </>
  )
}
