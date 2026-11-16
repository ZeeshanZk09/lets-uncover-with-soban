import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Order Confirmed — Lets Uncover",
  description: "Your course enrollment order has been processed successfully.",
};

export default function CheckoutSuccessPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mx-auto mb-6 shadow-sm">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full mb-2">
          Enrollment Confirmed
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground mb-3">
          Welcome to the Course!
        </h1>
        <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
          Your order has been recorded. Full access to your course modules, lecture notes,
          downloadable templates, and assignment portal is now unlocked.
        </p>

        <div className="rounded-xl border border-input bg-card p-5 mb-8 text-left space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Order Reference:</span>
            <span className="font-mono font-semibold text-foreground">LU-ORD-2026-9041</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Student Name:</span>
            <span className="font-semibold text-foreground">Ahmed Raza</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status:</span>
            <span className="font-semibold text-emerald-600">Active / Enrolled</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href={ROUTES.student.courses} className="flex items-center justify-center gap-2">
              Start Learning in Student Portal <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <Link href={ROUTES.public.courses}>Browse More Courses</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
