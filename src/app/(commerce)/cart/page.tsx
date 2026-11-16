import type { Metadata } from "next";
import { CartClient } from "@/components/commerce/cart-client";

export const metadata: Metadata = {
  title: "Shopping Cart — Lets Uncover",
  description: "Review and manage your selected courses before proceeding to checkout.",
};

export default function CartPage() {
  return (
    <div className="py-10 md:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Shopping Cart
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Review your selected professional certifications and prepare for enrollment.
          </p>
        </div>

        <CartClient />
      </div>
    </div>
  );
}
