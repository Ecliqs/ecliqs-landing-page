import { Target, Zap, CheckCircle2 } from "lucide-react"

export function Solution() {
  const steps = [
    {
      title: "Identify Ideal Customers",
      description: "We deep-dive into your ICP to find the decision-makers who actually need your solution.",
      icon: Target,
    },
    {
      title: "Run Outbound + Paid Campaigns",
      description: "A multi-channel approach that hits the right inbox at the right time with the right message.",
      icon: Zap,
    },
    {
      title: "Generate Qualified Leads",
      description: "We deliver leads that are ready to talk. Your only job is to close the deal.",
      icon: CheckCircle2,
    },
  ]

  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4 text-white">
            Our Simple 3-Step Success Framework
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            We've refined our process across dozens of industries to deliver consistent results without the fluff.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-1/4 left-1/4 right-1/4 h-0.5 border-t border-dashed border-white/20 -z-0" />
          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center">
              <div className="bg-accent h-20 w-20 rounded-2xl flex items-center justify-center mb-8 shadow-xl">
                <step.icon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-primary-foreground/70 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}