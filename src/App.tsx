import './index.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import ServiceAreas from '@/components/sections/ServiceAreas'
import Booking from '@/components/sections/Booking'
import CTASection from '@/components/sections/CTASection'
import Gallery from '@/components/sections/Gallery'
import Testimonials from '@/components/sections/Testimonials'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <ServiceAreas />
        <Testimonials />
        <Booking />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}

export default App
