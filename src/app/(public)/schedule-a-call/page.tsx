export const metadata = {
  title: "Schedule a Call — Lets Uncover",
  description: "Book a consultation with our team about courses, programs, or becoming an instructor.",
};

export default function ScheduleACallPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-6 text-primary">
          <span className="text-2xl">📞</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Schedule a Call</h1>
        <p className="text-muted-foreground mb-8">
          Have questions before enrolling? Book a consultation with our team.
          We&rsquo;re happy to help you choose the right course.
        </p>
        <div className="rounded-xl border border-input bg-background p-8">
          <p className="text-sm text-muted-foreground mb-4">
            This is a frontend demonstration. No real booking system is connected.
          </p>
          <p className="text-sm text-muted-foreground">
            Visit our <a href="/contact" className="text-primary hover:underline">Contact page</a> to get in touch instead.
          </p>
        </div>
      </div>
    </div>
  );
}
