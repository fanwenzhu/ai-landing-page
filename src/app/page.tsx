import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import PainPoints from '@/components/PainPoints'
import Pricing from '@/components/Pricing'
import CaseStudies from '@/components/CaseStudies'
import Booking from '@/components/Booking'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <PainPoints />
      <Pricing />
      <CaseStudies />
      <Booking />
      <Contact />
      <Footer />
    </main>
  )
}
