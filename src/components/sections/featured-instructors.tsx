"use client";

import Link from "next/link";
import Image from "next/image";
import { ROUTES } from "@/lib/constants";
import { INSTRUCTORS } from "@/lib/mock-data";

export function FeaturedInstructors() {
  const instructors = INSTRUCTORS.slice(0, 4);

  return (
    <section className="py-16 bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold tracking-tight">Featured instructors</h2>
          <Link href={ROUTES.public.instructors} className="text-sm text-primary font-medium hover:underline">
            View all instructors
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {instructors.map((inst) => (
            <Link
              key={inst.id}
              href={ROUTES.public.instructor(inst.slug)}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="relative h-24 w-24 rounded-full overflow-hidden border border-input bg-surface group-hover:border-primary/30 transition-colors">
                <Image
                  src={inst.avatar ?? "https://images.unsplash.com/photo-1535713875002-d1d0cf378f37?w=400&q=80"}
                  alt={inst.name}
                  className="h-full w-full object-cover"
                  fill
                  priority
                />
              </div>
              <h3 className="text-sm font-semibold">{inst.name}</h3>
              <p className="text-xs text-muted-foreground leading-tight">{inst.headline}</p>
              <div className="flex items-center gap-1 text-[11px]">
                <span className="text-yellow-500" aria-hidden="true">★</span>
                <span className="text-muted-foreground font-medium">{inst.rating}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
