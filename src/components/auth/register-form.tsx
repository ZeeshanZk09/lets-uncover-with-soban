"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormField } from "@/components/ui/form";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Eye, EyeOff } from "lucide-react";
import { ROUTES } from "@/lib/constants";

const registerSchema = z
  .object({
    fullName: z.string().min(2, "Please enter your full name"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
    terms: z.boolean().refine((val) => val === true, {
      message: "You must agree to the Terms and Conditions to proceed",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const onSubmit = (_data: RegisterFormValues) => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] text-center px-4 py-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-6 shadow-sm">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold mb-3 tracking-tight">Account Created (Demo Mode)</h2>
        <p className="text-muted-foreground mb-6 max-w-sm text-sm leading-relaxed">
          Welcome to Lets Uncover! This is a frontend demonstration — you can now proceed to explore the platform.
        </p>
        <Link
          href={ROUTES.auth.login}
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 transition-colors"
        >
          Sign In Now →
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField label="Full Name" error={errors.fullName?.message}>
          <Input
            {...register("fullName")}
            placeholder="Ahmed Raza"
            autoComplete="name"
          />
        </FormField>

        <FormField label="Email Address" error={errors.email?.message}>
          <Input
            {...register("email")}
            type="email"
            placeholder="ahmed.raza@example.com"
            autoComplete="email"
          />
        </FormField>

        <FormField label="Password" error={errors.password?.message}>
          <div className="relative">
            <Input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </FormField>

        <FormField label="Confirm Password" error={errors.confirmPassword?.message}>
          <div className="relative">
            <Input
              {...register("confirmPassword")}
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((s) => !s)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle confirm password visibility"
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </FormField>

        <div className="space-y-1 pt-1">
          <div className="flex items-start gap-2">
            <input
              {...register("terms")}
              type="checkbox"
              id="terms"
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary mt-1"
            />
            <Label htmlFor="terms" className="text-xs text-muted-foreground leading-normal cursor-pointer">
              I agree to the{" "}
              <Link href={ROUTES.public.termsAndConditions} className="text-primary hover:underline font-medium">
                Terms and Conditions
              </Link>{" "}
              and{" "}
              <Link href={ROUTES.public.privacyPolicy} className="text-primary hover:underline font-medium">
                Privacy Policy
              </Link>
            </Label>
          </div>
          {errors.terms?.message && (
            <p className="text-xs text-destructive font-medium pl-6">
              {errors.terms.message}
            </p>
          )}
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full h-11 text-base font-semibold mt-2">
          {isSubmitting ? "Creating Account…" : "Create Student Account"}
        </Button>
      </form>

      <div className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href={ROUTES.auth.login} className="text-primary font-semibold hover:underline">
          Sign In
        </Link>
      </div>

      <div className="p-3 bg-muted/50 rounded-lg text-xs text-muted-foreground text-center border border-muted">
        Frontend demonstration only. No real user records or emails are created.
      </div>
    </div>
  );
}
