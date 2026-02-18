import { TopBar } from "@/components/top-bar"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { TherapyEffects } from "@/components/therapy-effects"
import { Pricing } from "@/components/pricing"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <TherapyEffects />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
