import { getFeaturedTestimonials } from "@/lib/mock-data";
import Image from "next/image";

export const metadata = {
  title: "Success Stories — Lets Uncover",
  description: "Real stories from learners who turned skills into income with Lets Uncover.",
};

export default function SuccessStoriesPage() {
  const testimonials = getFeaturedTestimonials();

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Student Success Stories</h1>
        <p className="text-muted-foreground mb-10">
          Real stories from learners who turned skills into income with Lets Uncover.
          <br />
          <span className="text-xs text-muted-foreground block mt-1">
            Sample data — for demonstration purposes.
          </span>
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="rounded-xl border border-input bg-surface p-6 shadow-sm">
              <div className="flex items-center gap-1 text-brand-gold mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className={i <= t.rating ? "★" : "☆"} aria-hidden="true" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground italic leading-relaxed mb-4">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <Image
                  src={
                    t.image ??
                    "https://images.unsplash.com/photo-1535713875002-d1d0cf378f37?w=200&q=80"
                  }
                  alt={t.name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-muted-foreground">
          These are sample stories for demonstration. Real success stories will be published after
          verification.
        </p>
      </div>
    </div>
  );
}
