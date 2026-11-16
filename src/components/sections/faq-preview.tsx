"use client";

import Link from "next/link";
import { ROUTES } from "@/lib/constants";

export function FAQPreviewSection() {
  const faqs = [
    {
      q: "Can I try a course before enrolling?",
      a: "Yes. Many courses include preview lessons so you can evaluate the teaching style before you purchase.",
    },
    {
      q: "What payment methods are accepted?",
      a: "We accept local payment methods including bank transfer, EasyPaisa, and JazzCash. All amounts are shown in PKR.",
    },
    {
      q: "Do I get a certificate?",
      a: "Yes. Eligible courses issue a certificate of completion that you can download and share.",
    },
    {
      q: "Can I learn on mobile?",
      a: "Absolutely. The platform is mobile-responsive so you can continue learning from your phone.",
    },
  ];

  return (
    <section className="py-16 bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold tracking-tight">Frequently asked questions</h2>
            <p className="mt-4 text-muted-foreground">Everything you need to know before you start.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="group rounded-xl border border-input bg-background p-4">
                <summary className="flex items-center justify-between text-sm font-semibold list-none cursor-pointer">
                  <span>{faq.q}</span>
                  <span className="h-4 w-4 transition-transform group-open:rotate-180">▾</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href={ROUTES.public.faq} className="text-sm text-primary font-medium hover:underline">
              View all FAQs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
