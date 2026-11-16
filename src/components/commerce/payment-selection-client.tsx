"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import { Building2, Smartphone, ShieldCheck, CreditCard, ArrowRight } from "lucide-react";

interface PaymentOption {
  id: string;
  name: string;
  description: string;
  icon: typeof Building2;
  popular?: boolean;
}

const PAYMENT_OPTIONS: PaymentOption[] = [
  {
    id: "bank-transfer",
    name: "Direct Bank Transfer (Meezan / HBL / Faysal)",
    description: "Transfer via online banking or ATM, then upload reference slip.",
    icon: Building2,
    popular: true,
  },
  {
    id: "easypaisa",
    name: "EasyPaisa Mobile Wallet",
    description: "Send payment directly to our verified EasyPaisa merchant account.",
    icon: Smartphone,
  },
  {
    id: "jazzcash",
    name: "JazzCash Mobile Account",
    description: "Send payment directly to our verified JazzCash tilt account.",
    icon: Smartphone,
  },
  {
    id: "card",
    name: "Debit / Credit Card (Visa / Mastercard)",
    description: "Instant simulated credit or debit card processing.",
    icon: CreditCard,
  },
];

export function PaymentSelectionClient() {
  const router = useRouter();
  const [selectedMethod, setSelectedMethod] = useState<string>("bank-transfer");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContinue = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      if (selectedMethod === "card") {
        router.push(ROUTES.commerce.checkoutSuccess);
      } else {
        router.push(ROUTES.commerce.checkoutManualPayment);
      }
    }, 400);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        {PAYMENT_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const isSelected = selectedMethod === opt.id;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedMethod(opt.id)}
              className={`flex w-full items-start gap-4 p-4 rounded-xl border text-left transition-all ${
                isSelected
                  ? "border-primary bg-primary/5 shadow-sm ring-1 ring-primary"
                  : "border-input bg-card hover:border-muted-foreground/30"
              }`}
            >
              <div
                className={`p-2.5 rounded-lg shrink-0 mt-0.5 ${
                  isSelected ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-foreground truncate">{opt.name}</h3>
                  {opt.popular && (
                    <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 px-1.5 py-0.5 rounded">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{opt.description}</p>
              </div>

              <div className="shrink-0 flex items-center h-6">
                <div
                  className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                    isSelected ? "border-primary" : "border-muted-foreground/40"
                  }`}
                >
                  {isSelected && <div className="h-2 w-2 rounded-full bg-primary" />}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="pt-2">
        <Button
          type="button"
          onClick={handleContinue}
          disabled={isSubmitting}
          size="lg"
          className="w-full text-sm font-semibold flex items-center justify-center gap-2"
        >
          {isSubmitting
            ? "Redirecting…"
            : selectedMethod === "card"
            ? "Pay Now with Card (Demo)"
            : "Continue to Transfer Instructions"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="p-3 bg-muted/40 rounded-lg text-xs text-muted-foreground text-center border border-muted flex items-center justify-center gap-2">
        <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
        <span>Demonstration mode — All pricing calculated in PKR. No real charges occur.</span>
      </div>
    </div>
  );
}
