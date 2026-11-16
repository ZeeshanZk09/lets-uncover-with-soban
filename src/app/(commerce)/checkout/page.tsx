import type { Metadata } from "next";
import { CheckoutFormClient } from "@/components/commerce/checkout-form-client";

export const metadata: Metadata = {
  title: "Checkout — Lets Uncover",
  description: "Complete your course enrollment with secure Pakistani payment methods.",
};

export default function CheckoutPage() {
  return (
    <div className="py-10 md:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Complete Your Enrollment
          </h1>
          <p className="text-sm text-muted-foreground mt-1.5">
            Fill in your certificate details and select your preferred payment channel.
          </p>
        </div>

        <CheckoutFormClient />
      </div>
    </div>
  );
}
