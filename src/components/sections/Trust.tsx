export function Trust() {
  const stats = [
    { label: "Founder’s Experience", value: "15+ Years" },
    { label: "B2B Clients Helped", value: "100+" },
    { label: "Continents Served", value: "4+" },
    { label: "Qualified B2B Leads", value: "20,000+" },
  ]

  return (
    <section className="py-16 bg-white border-y border-border/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#f9731610_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <p className="text-center text-sm font-bold text-primary/60 uppercase tracking-[0.3em] mb-12">
          Trusted by Growth-Focused B2B Organizations Globally
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-3xl md:text-5xl font-black text-primary mb-2 group-hover:text-accent transition-colors duration-300">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm font-bold text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
