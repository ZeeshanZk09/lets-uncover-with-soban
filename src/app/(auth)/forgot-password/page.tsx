import type { Metadata } from "next";
import Image from "next/image";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot Password — Lets Uncover",
  description: "Reset your Lets Uncover account password.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center space-y-2">
          <Image
            src="/letsuncover_logo.png"
            alt="Lets Uncover"
            width={120}
            height={34}
            className="mb-2"
            unoptimized
          />
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Forgot password
          </h1>
          <p className="text-sm text-muted-foreground max-w-xs">
            Enter your registered email address and we&apos;ll send instructions to reset your
            password.
          </p>
        </div>

        <ForgotPasswordForm />
      </div>
    </div>
  );
}
