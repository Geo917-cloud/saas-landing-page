import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Features from '@/components/features'
import Showcase from '@/components/showcase'
import Pricing from '@/components/pricing'
import Testimonials from '@/components/testimonials'
import FAQ from '@/components/faq'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#060d1a] text-slate-100">
      <Navbar />
      <Hero />
      <Features />
      <Showcase />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  )
}