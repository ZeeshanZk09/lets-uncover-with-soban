import type { Metadata } from "next";
import Link from "next/link";
import { ManualPaymentFormClient } from "@/components/commerce/manual-payment-form-client";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Manual Payment Instructions — Lets Uncover",
  description:
    "Transfer details for Meezan Bank, EasyPaisa, and JazzCash with payment proof verification.",
};

export default function CheckoutManualPaymentPage() {
  return (
    <div className="py-10 md:py-14">
      <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
        {/* Step indicator */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
              ✓
            </div>
            <span className="text-xs font-semibold text-muted-foreground">Details</span>
          </div>
          <div className="h-0.5 w-8 bg-emerald-600" />
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold shadow-sm">
              2
            </div>
            <span className="text-xs font-semibold text-foreground">Transfer Proof</span>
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
            Manual Bank & Wallet Transfer
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Deposit to any of our official channels below, then submit your transaction reference
            number.
          </p>
        </div>

        <ManualPaymentFormClient />

        <div className="mt-6 text-center">
          <Link
            href={ROUTES.commerce.checkoutPayment}
            className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            &larr; Change payment method
          </Link>
        </div>
      </div>
    </div>
  );
}
