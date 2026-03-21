import { CTAButton } from "@/components/ui/cta-button"

export function FinalCTA() {
  return (
    <section className="py-24 bg-primary text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent via-transparent to-transparent" />
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">Ready to Scale Your Pipeline?</h2>
        <p className="text-primary-foreground/80 text-xl mb-12 max-w-2xl mx-auto">
          Stop relying on luck and start building a predictable lead generation engine today.
        </p>
        <CTAButton showSubtext={false} size="lg" className="scale-110" />
        <p className="mt-8 text-primary-foreground/60 font-medium">
          Takes less than 60 seconds to schedule your call
        </p>
      </div>
    </section>
  )
}