import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { TrustStrip } from "@/components/sections/trust-strip"
import { ValueSection } from "@/components/sections/value-section"
import { FeatureGrid } from "@/components/sections/feature-grid"
import { PhilosophyQuote } from "@/components/sections/philosophy-quote"
import { HowItWorks } from "@/components/sections/how-it-works"
import { FAQ } from "@/components/sections/faq"
import { FinalCTA } from "@/components/sections/final-cta"
import { ContactForm } from "@/components/sections/contact-form"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0b]">
      <Header />
      <Hero />
      <TrustStrip />
      <ValueSection />
      <section id="features">
        <FeatureGrid />
      </section>
      <section id="philosophy">
        <PhilosophyQuote />
      </section>
      <section id="how-it-works">
        <HowItWorks />
      </section>
      <section id="faq">
        <FAQ />
      </section>
      <FinalCTA />
      <ContactForm />
      <Footer />
    </main>
  )
}
