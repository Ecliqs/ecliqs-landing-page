import { Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Rajesh Mehta",
      company: "IndiaLogistics Solutions",
      role: "Founder & CEO",
      text: "e-Cliqs transformed our outreach. Before them, our sales team was chasing cold lists. Now, they spend their days talking to actual decision-makers.",
    },
    {
      name: "Sarah Chen",
      company: "Finscale SaaS",
      role: "Head of Growth",
      text: "Scaling into Australia and Singapore was a massive challenge until we partnered with e-Cliqs. Their understanding of the global B2B landscape is unmatched.",
    },
    {
      name: "Amitabh Sharma",
      company: "FlavorTech Pro",
      role: "Managing Director",
      text: "The lead volume they generated for our restaurant-focused platform was incredible. Not just any leads, but high-quality prospects ready to convert.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="font-headline text-3xl font-bold text-center mb-16">What Our Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl border border-border shadow-sm flex flex-col justify-between">
              <div>
                <Quote className="h-8 w-8 text-accent/30 mb-6" />
                <p className="text-lg text-foreground italic mb-8 leading-relaxed">
                  "{testimonial.text}"
                </p>
              </div>
              <div>
                <p className="font-bold text-primary">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}