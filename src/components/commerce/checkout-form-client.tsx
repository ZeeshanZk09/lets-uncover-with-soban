"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormField } from "@/components/ui/form";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ShieldCheck, CreditCard, Building2, Smartphone } from "lucide-react";
import { ROUTES } from "@/lib/constants";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Please enter your full legal name"),
  email: z.string().email("Please enter a valid email address for credentials"),
  phone: z.string().min(10, "Please enter a valid Pakistani phone number (e.g. 03001234567)"),
  city: z.string().min(2, "Please enter your city"),
  agreeTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Terms of Service to continue",
  }),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export function CheckoutFormClient() {
  const router = useRouter();
  const [step, setStep] = useState<"details" | "payment">("details");
  const [selectedMethod, setSelectedMethod] = useState<string>("bank-transfer");
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "Ahmed Raza",
      email: "ahmed.raza@example.com",
      phone: "03001234567",
      city: "Lahore",
      agreeTerms: true,
    },
  });

  const onDetailsSubmit = (_data: CheckoutFormValues) => {
    setStep("payment");
  };

  const handleCompleteOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      if (selectedMethod === "bank-transfer" || selectedMethod === "easypaisa" || selectedMethod === "jazzcash") {
        router.push(ROUTES.commerce.checkoutManualPayment);
      } else {
        router.push(ROUTES.commerce.checkoutSuccess);
      }
    }, 600);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Step Indicators */}
      <div className="flex items-center justify-center gap-3">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold shadow-sm">
            1
          </div>
          <span className="text-xs font-semibold text-foreground">Details</span>
        </div>
        <div className="h-0.5 w-8 bg-border" />
        <div className="flex items-center gap-2">
          <div
            className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
              step === "payment"
                ? "bg-primary text-white shadow-sm"
                : "border border-input text-muted-foreground bg-muted/40"
            }`}
          >
            2
          </div>
          <span className={`text-xs font-semibold ${step === "payment" ? "text-foreground" : "text-muted-foreground"}`}>
            Payment
          </span>
        </div>
        <div className="h-0.5 w-8 bg-border" />
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full border border-input text-muted-foreground bg-muted/40 flex items-center justify-center text-xs font-bold">
            3
          </div>
          <span className="text-xs font-semibold text-muted-foreground">Confirmation</span>
        </div>
      </div>

      {step === "details" ? (
        <div className="rounded-xl border border-input bg-card p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground">Student & Billing Information</h2>
            <p className="text-xs text-muted-foreground mt-1">
              Your course access credentials and completion certificate will be issued under these details.
            </p>
          </div>

          <form onSubmit={handleSubmit(onDetailsSubmit)} className="space-y-4">
            <FormField label="Full Name (as on Certificate)" error={errors.fullName?.message}>
              <Input {...register("fullName")} placeholder="Ahmed Raza" />
            </FormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Email Address" error={errors.email?.message}>
                <Input {...register("email")} type="email" placeholder="ahmed.raza@example.com" />
              </FormField>

              <FormField label="WhatsApp / Phone Number" error={errors.phone?.message}>
                <Input {...register("phone")} placeholder="0300 1234567" />
              </FormField>
            </div>

            <FormField label="City & Country" error={errors.city?.message}>
              <Input {...register("city")} placeholder="Lahore, Pakistan" />
            </FormField>

            <div className="space-y-1 pt-2">
              <div className="flex items-start gap-2">
                <input
                  {...register("agreeTerms")}
                  type="checkbox"
                  id="agreeTerms"
                  className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary mt-1"
                />
                <Label htmlFor="agreeTerms" className="text-xs text-muted-foreground leading-normal cursor-pointer">
                  I agree to Lets Uncover&apos;s{" "}
                  <Link href={ROUTES.public.termsAndConditions} className="text-primary hover:underline font-medium">
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link href={ROUTES.public.privacyPolicy} className="text-primary hover:underline font-medium">
                    Privacy Policy
                  </Link>
                </Label>
              </div>
              {errors.agreeTerms?.message && (
                <p className="text-xs text-destructive font-medium pl-6">{errors.agreeTerms.message}</p>
              )}
            </div>

            <Button type="submit" disabled={isSubmitting} size="lg" className="w-full text-sm font-semibold mt-4">
              Continue to Payment Method &rarr;
            </Button>
          </form>
        </div>
      ) : (
        <div className="rounded-xl border border-input bg-card p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-foreground">Select Payment Method</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Pakistan-wide local payment gateways supported in PKR.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep("details")}
              className="text-xs font-semibold text-primary hover:underline"
            >
              &larr; Back to details
            </button>
          </div>

          <div className="space-y-3">
            {/* Bank Transfer */}
            <div
              onClick={() => setSelectedMethod("bank-transfer")}
              className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-all ${
                selectedMethod === "bank-transfer"
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-input hover:border-muted-foreground/40 bg-card"
              }`}
            >
              <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
                <Building2 className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-foreground">Direct Bank Transfer (Meezan / HBL / Faysal)</h3>
                  {selectedMethod === "bank-transfer" && (
                    <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded">Selected</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Transfer via online banking or ATM, then upload screenshot/tid for immediate verification.
                </p>
              </div>
            </div>

            {/* EasyPaisa */}
            <div
              onClick={() => setSelectedMethod("easypaisa")}
              className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-all ${
                selectedMethod === "easypaisa"
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-input hover:border-muted-foreground/40 bg-card"
              }`}
            >
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0 mt-0.5">
                <Smartphone className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-foreground">EasyPaisa Mobile Account</h3>
                  {selectedMethod === "easypaisa" && (
                    <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded">Selected</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Fast wallet-to-wallet transfer to official Lets Uncover merchant account.
                </p>
              </div>
            </div>

            {/* JazzCash */}
            <div
              onClick={() => setSelectedMethod("jazzcash")}
              className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-all ${
                selectedMethod === "jazzcash"
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-input hover:border-muted-foreground/40 bg-card"
              }`}
            >
              <div className="p-2 rounded-lg bg-amber-50 text-amber-600 shrink-0 mt-0.5">
                <Smartphone className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-foreground">JazzCash Mobile Wallet</h3>
                  {selectedMethod === "jazzcash" && (
                    <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded">Selected</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Direct transfer to Lets Uncover official JazzCash tilt account.
                </p>
              </div>
            </div>

            {/* Credit / Debit Card */}
            <div
              onClick={() => setSelectedMethod("card")}
              className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-all ${
                selectedMethod === "card"
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-input hover:border-muted-foreground/40 bg-card"
              }`}
            >
              <div className="p-2 rounded-lg bg-blue-50 text-blue-600 shrink-0 mt-0.5">
                <CreditCard className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-foreground">Visa / MasterCard (Simulated)</h3>
                  {selectedMethod === "card" && (
                    <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded">Selected</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Simulate instant card payment processing with automated enrollment.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="button"
              onClick={handleCompleteOrder}
              disabled={isProcessing}
              size="lg"
              className="w-full text-sm font-semibold"
            >
              {isProcessing
                ? "Processing Order…"
                : selectedMethod === "card"
                ? "Confirm & Complete Payment (Demo)"
                : "Proceed with Manual Transfer Instructions &rarr;"}
            </Button>
          </div>

          <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Frontend demo: Zero real funds are charged.</span>
          </p>
        </div>
      )}
    </div>
  );
}
