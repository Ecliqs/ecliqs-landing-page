import { AlertCircle, TrendingDown, DollarSign, Activity } from "lucide-react"

export function Problem() {
  const problems = [
    {
      title: "Inconsistent Lead Flow",
      description: "Feast or famine cycles that make revenue forecasting impossible.",
      icon: TrendingDown,
    },
    {
      title: "Poor Quality Leads",
      description: "Wasting sales team time on prospects who aren't your ideal customers.",
      icon: AlertCircle,
    },
    {
      title: "Wasted Ad Spend",
      description: "Paying for clicks that don't convert into meaningful conversations.",
      icon: DollarSign,
    },
    {
      title: "No Predictable Pipeline",
      description: "Relying on referrals and luck rather than a robust acquisition system.",
      icon: Activity,
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">
            Still Struggling to Fill Your Sales Calendar?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Referrals are great, but they aren't a growth strategy. If you face these challenges, you're missing out on millions in potential revenue.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow">
              <problem.icon className="h-10 w-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3">{problem.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}