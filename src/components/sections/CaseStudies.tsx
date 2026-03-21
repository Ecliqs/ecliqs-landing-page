import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function CaseStudies() {
  const cases = [
    {
      metric: "18 Qualified Leads",
      period: "Consistently per month",
      client: "B2B FMCG Client in India",
      image: PlaceHolderImages.find(img => img.id === "case-study-fmcg")?.imageUrl || "",
    },
    {
      metric: "20+ High-Quality Leads",
      period: "Monthly for GCC Setup",
      client: "B2B Client (USA, Singapore, Australia)",
      image: PlaceHolderImages.find(img => img.id === "case-study-global")?.imageUrl || "",
    },
    {
      metric: "2000+ High-Quality Leads",
      period: "Per month scale",
      client: "B2B Restaurant-Focused Tech",
      image: PlaceHolderImages.find(img => img.id === "case-study-restaurant")?.imageUrl || "",
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">
            Proven Results, Not Just Promises
          </h2>
          <p className="text-muted-foreground text-lg">
            Real outcomes we've delivered for our partners across the globe.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {cases.map((item, index) => (
            <div key={index} className="group overflow-hidden rounded-2xl border border-border bg-background shadow-sm hover:shadow-xl transition-all">
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={item.image} 
                  alt={item.client} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint="business results"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white/80 text-sm font-medium mb-1 uppercase tracking-wider">{item.client}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="text-4xl font-headline font-extrabold text-primary mb-2">
                  {item.metric}
                </p>
                <p className="text-lg font-medium text-muted-foreground italic">
                  {item.period}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}