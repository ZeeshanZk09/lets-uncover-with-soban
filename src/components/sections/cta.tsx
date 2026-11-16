"use client";

import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl border border-input bg-primary p-10 md:p-16 text-primary-foreground text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <h2 className="text-3xl font-bold mb-4">Ready to start learning?</h2>
            <p className="text-primary/90 mb-8 max-w-lg mx-auto">
              Join thousands of learners building practical digital skills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href={ROUTES.public.courses}>
                  Explore Courses
                </Link>
              </Button>
              <Button variant="outline" asChild size="lg" className="w-full sm:w-auto">
                <Link href={ROUTES.auth.register}>
                  Create free account
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
