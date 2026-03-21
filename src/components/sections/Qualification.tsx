import { CheckCircle2 } from "lucide-react"

export function Qualification() {
  const criteria = [
    "You are a B2B company",
    "You want consistent, high-quality leads",
    "You are already investing in marketing or sales",
    "You have a proven product-market fit",
    "You are looking for a long-term growth partner"
  ]

  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="font-headline text-3xl font-bold text-primary mb-12">Is This For You?</h2>
        <div className="bg-white rounded-3xl p-10 md:p-16 border border-border shadow-sm text-left">
          <h3 className="text-2xl font-bold mb-8 text-center md:text-left">This is for you if:</h3>
          <ul className="space-y-6">
            {criteria.map((item, index) => (
              <li key={index} className="flex items-center gap-4 text-lg text-foreground">
                <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}