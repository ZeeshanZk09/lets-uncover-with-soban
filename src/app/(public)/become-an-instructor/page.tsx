export default function BecomeInstructorPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Become an Instructor</h1>
          <p className="text-muted-foreground">
            Share your expertise with thousands of learners and earn by teaching practical digital
            skills.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="rounded-xl border border-input bg-background p-6 text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
              <span className="text-2xl">📚</span>
            </div>
            <h3 className="font-semibold mb-2">Teach what you know</h3>
            <p className="text-sm text-muted-foreground">
              Create courses in your area of expertise.
            </p>
          </div>
          <div className="rounded-xl border border-input bg-background p-6 text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="font-semibold mb-2">Earn from your courses</h3>
            <p className="text-sm text-muted-foreground">
              Get paid when students enroll in your courses.
            </p>
          </div>
          <div className="rounded-xl border border-input bg-background p-6 text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
              <span className="text-2xl">🌍</span>
            </div>
            <h3 className="font-semibold mb-2">Reach learners worldwide</h3>
            <p className="text-sm text-muted-foreground">
              Your courses reach students across Pakistan and beyond.
            </p>
          </div>
        </div>
        <div className="text-center">
          <a
            href="/become-an-instructor/apply"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            Start application →
          </a>
        </div>
      </div>
    </div>
  );
}
