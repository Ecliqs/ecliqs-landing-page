"use client"

import { CTAButton } from "@/components/ui/cta-button"
import { CheckCircle2 } from "lucide-react"

export function Hero() {
  const benefits = [
    "Predictable Revenue Growth",
    "Verified B2B Decision Makers",
    "Global Market Access"
  ]

  return (
    <section className="relative pt-20 pb-20 md:pt-32 md:pb-40 overflow-hidden bg-white">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/[0.03] -skew-x-12 transform translate-x-1/4" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-bold uppercase tracking-widest mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Direct Outbound & Paid Lead Gen
          </div>
          
          <h1 className="font-headline text-5xl md:text-8xl font-black tracking-tight text-primary mb-8 leading-[0.95]">
            Scale Your Pipeline with <span className="text-accent">Certainty</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary/70 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            High-converting lead generation strategies designed exclusively for B2B founders and CXOs ready for global growth.
          </p>

          <div className="flex flex-col items-center gap-10">
            <CTAButton />
            
            <div className="flex flex-wrap justify-center gap-8 mt-4">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-2 text-primary font-bold">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
