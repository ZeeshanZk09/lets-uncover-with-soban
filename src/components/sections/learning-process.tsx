export function LearningProcessSection() {
  const steps = [
    { step: "1", title: "Browse courses", description: "Explore the catalogue by category, level, and price." },
    { step: "2", title: "Enroll & pay", description: "Secure checkout with local payment methods in PKR." },
    { step: "3", title: "Learn", description: "Watch lessons, take quizzes, and track your progress." },
    { step: "4", title: "Get certified", description: "Earn a certificate when you complete a course." },
  ];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight">How it works</h2>
          <p className="mt-4 text-muted-foreground">Four steps to your new skill.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.title} className="flex flex-col items-center gap-4 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                {step.step}
              </div>
              <h3 className="text-sm font-semibold">{step.title}</h3>
              <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
