"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Trusted by learners across Pakistan
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-balance tracking-tight">
              Build practical skills that <span className="text-primary">actually pay</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Learn freelancing, digital marketing, design, and online earning from instructors who
              have been there. Job-ready courses, PKR pricing, and certificates you can show
              clients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href={ROUTES.public.courses}>
                  Explore Courses <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild size="lg" className="w-full sm:w-auto">
                <Link href={ROUTES.auth.login}>
                  Sign in <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent blur-3xl" />
            <div className="relative rounded-2xl border border-input bg-surface shadow-lg overflow-hidden aspect-[16/9]">
              <div className="absolute inset-0 bg-surface-muted flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                    <Play className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">
                    Watch course preview
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
