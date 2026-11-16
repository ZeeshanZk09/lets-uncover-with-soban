import type { Metadata } from "next";
import Link from "next/link";
import { PaymentSelectionClient } from "@/components/commerce/payment-selection-client";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Payment Method — Lets Uncover",
  description: "Select your preferred payment method to complete your enrollment.",
};

export default function CheckoutPaymentPage() {
  return (
    <div className="py-10 md:py-14">
      <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8">
        {/* Step indicator */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
              ✓
            </div>
            <span className="text-xs font-semibold text-muted-foreground">Details</span>
          </div>
          <div className="h-0.5 w-8 bg-primary" />
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold shadow-sm">
              2
            </div>
            <span className="text-xs font-semibold text-foreground">Payment</span>
          </div>
          <div className="h-0.5 w-8 bg-border" />
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full border border-input text-muted-foreground bg-muted/40 flex items-center justify-center text-xs font-bold">
              3
            </div>
            <span className="text-xs font-semibold text-muted-foreground">Done</span>
          </div>
        </div>

        <div className="mb-6 text-center">
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Choose Payment Method
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            All prices are denominated in Pakistani Rupees (PKR).
          </p>
        </div>

        <PaymentSelectionClient />

        <div className="mt-6 text-center">
          <Link
            href={ROUTES.commerce.checkout}
            className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            &larr; Back to personal details
          </Link>
        </div>
      </div>
    </div>
  );
}
