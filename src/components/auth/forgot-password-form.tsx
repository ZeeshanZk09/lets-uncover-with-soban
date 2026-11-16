"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { ROUTES } from "@/lib/constants";

const forgotSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type ForgotFormValues = z.infer<typeof forgotSchema>;

export function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotFormValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (_data: ForgotFormValues) => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[35vh] text-center px-4 py-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-6 shadow-sm">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold mb-3 tracking-tight">Check your email</h2>
        <p className="text-muted-foreground mb-6 max-w-sm text-sm leading-relaxed">
          This is a frontend demonstration — no actual email was dispatched. In production, password recovery instructions will be sent to your inbox.
        </p>
        <Link
          href={ROUTES.auth.login}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <FormField label="Email address" error={errors.email?.message}>
          <Input
            {...register("email")}
            type="email"
            placeholder="ahmed.raza@example.com"
            autoComplete="email"
          />
        </FormField>

        <Button type="submit" disabled={isSubmitting} className="w-full h-11 text-base font-semibold">
          {isSubmitting ? "Sending instructions…" : "Send Reset Link"}
        </Button>
      </form>

      <div className="text-center text-sm text-muted-foreground">
        Remember your password?{" "}
        <Link href={ROUTES.auth.login} className="text-primary font-semibold hover:underline">
          Back to Sign In
        </Link>
      </div>

      <div className="p-3 bg-muted/50 rounded-lg text-xs text-muted-foreground text-center border border-muted">
        Frontend demonstration only. No real email delivery services are invoked.
      </div>
    </div>
  );
}
