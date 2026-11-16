"use client";

import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { CATEGORIES } from "@/lib/mock-data";

export function FeaturedCategories() {
  const featured = CATEGORIES.slice(0, 8);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold tracking-tight">Explore by category</h2>
          <Link href={ROUTES.public.courses} className="text-sm text-primary font-medium hover:underline">
            View all categories
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {featured.map((cat) => (
            <Link
              key={cat.id}
              href={ROUTES.public.category(cat.slug)}
              className="group flex flex-col items-center gap-2 rounded-xl border border-input bg-background p-4 hover:bg-surface-muted hover:border-primary/50 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg {cat.color}">
                <span className="text-sm font-medium">{cat.name.charAt(0)}</span>
              </div>
              <p className="text-sm font-semibold text-foreground leading-tight">{cat.name}</p>
              <p className="text-xs text-muted-foreground">{cat.courseCount} courses</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
