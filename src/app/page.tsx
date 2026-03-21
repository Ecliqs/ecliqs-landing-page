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

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Trust />
      <Problem />
      <Solution />
      <CaseStudies />
      <Testimonials />
      <HowItWorks />
      <Founder />
      <Qualification />
      <FinalCTA />
      <footer className="py-12 text-center text-sm text-muted-foreground border-t border-border">
        <div className="container mx-auto px-6">
          <p className="mb-2 font-headline font-bold text-primary">e-Cliqs Consulting</p>
          <p>© {new Date().getFullYear()} e-Cliqs Consulting. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}