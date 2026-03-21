import { Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Siddharth K.",
      company: "Supply Chain Solutions",
      role: "CEO",
      text: "Working with e-Cliqs has been a game-changer. Our B2B outreach used to be scattered, but now we have a dedicated system that delivers high-quality meetings month after month.",
    },
    {
      name: "Priya Varma",
      company: "Fintech Global",
      role: "Founder",
      text: "The e-Cliqs team doesn't just send leads; they send the right leads. We've seen a 40% increase in our qualified sales pipeline within the first 90 days of engagement.",
    },
    {
      name: "Mark Thompson",
      company: "SaaS Dynamics",
      role: "Head of Marketing",
      text: "Authenticity and predictability. Those are the two words I'd use for e-Cliqs. They deep-dive into the ICP and deliver results that actually impact the bottom line.",
    },
  ]

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">What Our Partners Say</h2>
          <div className="w-24 h-1.5 bg-accent mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-10 rounded-2xl border border-border shadow-sm flex flex-col justify-between hover:shadow-xl transition-shadow duration-300 relative group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Quote className="h-20 w-20 text-accent rotate-180" />
              </div>
              <div className="relative z-10">
                <Quote className="h-8 w-8 text-accent mb-6" />
                <p className="text-lg text-foreground italic mb-10 leading-relaxed font-medium">
                  "{testimonial.text}"
                </p>
              </div>
              <div className="relative z-10 pt-6 border-t border-border/50">
                <p className="font-bold text-primary text-xl">{testimonial.name}</p>
                <p className="text-sm font-semibold text-accent uppercase tracking-wider mt-1">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
