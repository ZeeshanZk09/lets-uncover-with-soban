"use client";

import { getFeaturedTestimonials } from "@/lib/mock-data";
import Image from "next/image";

export function TestimonialsSection() {
  const testimonials = getFeaturedTestimonials();

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold tracking-tight">Student stories</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="rounded-xl border border-input bg-background p-6">
              <div className="flex items-center gap-1 text-brand-gold mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className={i <= t.rating ? "★" : "☆"} aria-hidden="true" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground italic leading-relaxed mb-4">
                &quot;{t.quote}&quot;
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
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
