export function WhyLearnSection() {
  const features = [
    {
      title: "Learn at your pace",
      description:
        "Access lessons anytime and pick up exactly where you left off.",
    },
    {
      title: "Project-based courses",
      description:
        "Build real projects you can show clients and employers.",
    },
    {
      title: "PKR pricing",
      description:
        "Courses priced in Pakistani Rupees with local payment options.",
    },
    {
      title: "Verified certificates",
      description:
        "Earn certificates on completion to strengthen your profile.",
    },
  ];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center">
          <div className="lg:w-1/2">
            <h2 className="text-2xl font-bold tracking-tight">Why learn with Lets Uncover</h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Practical, career-focused digital-skills education designed to
              help you turn skills into income — whether you&rsquo;re freelancing,
              starting an agency, or building your own products.
            </p>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-input bg-background hover:bg-surface-muted transition-colors">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                  <span className="text-sm">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
