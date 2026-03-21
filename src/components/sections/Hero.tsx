import { CTAButton } from "@/components/ui/cta-button"

export function Hero() {
  return (
    <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary mb-6 leading-[1.1]">
          Generate Consistent, Quality B2B Leads With a Predictable Strategy
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
          We combine data-driven outbound campaigns with targeted paid strategies to build a high-conversion pipeline for your business.
        </p>
        <CTAButton />
      </div>
    </section>
  )
}