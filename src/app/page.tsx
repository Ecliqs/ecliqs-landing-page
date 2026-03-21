import { Header } from "@/components/sections/Header"
import { Hero } from "@/components/sections/Hero"
import { Trust } from "@/components/sections/Trust"
import { Problem } from "@/components/sections/Problem"
import { Solution } from "@/components/sections/Solution"
import { CaseStudies } from "@/components/sections/CaseStudies"
import { Testimonials } from "@/components/sections/Testimonials"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { Founder } from "@/components/sections/Founder"
import { Qualification } from "@/components/sections/Qualification"
import { FinalCTA } from "@/components/sections/FinalCTA"
import { Logo } from "@/components/ui/logo"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Trust />
      <Problem />
      <div id="solution">
        <Solution />
      </div>
      <div id="case-studies">
        <CaseStudies />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <div id="how-it-works">
        <HowItWorks />
      </div>
      <Founder />
      <Qualification />
      <FinalCTA />
      <footer className="py-16 text-center text-sm text-muted-foreground border-t border-border bg-white">
        <div className="container mx-auto px-6 flex flex-col items-center">
          <Logo className="text-3xl mb-6" showTagline />
          <p className="max-w-md mx-auto mb-8 text-lg">
            Empowering B2B businesses with predictable lead generation systems.
          </p>
          <div className="flex gap-8 mb-8">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Contact Us</a>
          </div>
          <p>© {new Date().getFullYear()} e-Cliqs Consulting. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
