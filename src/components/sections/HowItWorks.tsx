import { ClipboardEdit, CalendarDays, CheckCircle } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      title: "Step 1: Fill basic details",
      description: "A 10-second form to help us understand your business before we meet.",
      icon: ClipboardEdit,
    },
    {
      title: "Step 2: Choose a time slot",
      description: "Pick a time that fits your schedule on our Calendly calendar.",
      icon: CalendarDays,
    },
    {
      title: "Step 3: Get confirmation",
      description: "Receive an instant calendar invite with the meeting link.",
      icon: CheckCircle,
    },
  ]

  return (
    <section id="booking" className="py-24 bg-white border-y border-border">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-primary/5 rounded-3xl p-8 md:p-16 border border-primary/10">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-6">
              What Happens After You Click?
            </h2>
            <p className="text-muted-foreground text-lg">
              We value your time. Our booking process is streamlined to get you to the strategy call as fast as possible.
            </p>
          </div>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="bg-primary text-white h-12 w-12 rounded-full flex items-center justify-center shrink-0 font-bold text-lg shadow-lg">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary flex items-center gap-3 mb-2">
                    <step.icon className="h-5 w-5 text-accent" />
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-lg">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 p-6 bg-accent/10 rounded-xl border border-accent/20 text-center">
            <p className="text-accent font-semibold text-lg">
              "The call is free and focused on your business. No unnecessary sales pitch."
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}