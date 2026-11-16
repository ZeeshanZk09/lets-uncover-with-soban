import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Payment Unsuccessful — Lets Uncover",
  description: "Payment processing was not completed.",
};

export default function CheckoutFailedPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive mx-auto mb-6 shadow-sm">
          <AlertCircle className="h-8 w-8" />
        </div>
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-destructive bg-destructive/10 px-2.5 py-1 rounded-full mb-2">
          Transaction Incomplete
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground mb-3">
          Payment Was Not Completed
        </h1>
        <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
          We were unable to process your payment transaction. You may retry with a different channel
          such as EasyPaisa, JazzCash, or direct bank transfer.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link
              href={ROUTES.commerce.checkoutPayment}
              className="flex items-center justify-center gap-2"
            >
              <RefreshCw className="h-4 w-4" /> Try Payment Again
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <Link href={ROUTES.public.contact}>Contact Support Team</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
