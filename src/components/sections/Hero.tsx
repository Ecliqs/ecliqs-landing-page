"use client"

import { CTAButton } from "@/components/ui/cta-button"
import { LeadGrowthChart } from "@/components/sections/LeadGrowthChart"

export function Hero() {
  return (
    <section className="relative pt-20 pb-16 md:pt-32 md:pb-32 overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/[0.02] -skew-x-12 transform translate-x-1/4" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Trusted B2B Lead Gen Experts
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-primary mb-8 leading-[0.95]">
              Predictable <span className="text-accent italic">B2B Growth</span> Strategies
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-xl leading-relaxed">
              We build high-conversion pipelines using data-driven outbound and targeted paid strategies. Stop guessing, start growing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <CTAButton />
            </div>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="relative p-4 md:p-8 bg-white rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-border">
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-sm font-bold text-primary uppercase tracking-wider">Average Pipeline Growth</h3>
                    <p className="text-2xl font-black text-accent">+240% YoY</p>
                  </div>
                  <div className="px-3 py-1 bg-green-50 text-green-600 rounded-lg text-xs font-bold">
                    Interactive Data
                  </div>
                </div>
                <LeadGrowthChart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
