import type { Metadata } from "next";
import Image from "next/image";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Reset Password — Lets Uncover",
  description: "Enter your new password to regain access to your account.",
};

export default function ResetPasswordPage() {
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
            Reset your password
          </h1>
          <p className="text-sm text-muted-foreground max-w-xs">
            Enter your new secure password below to regain full account access.
          </p>
        </div>

        <ResetPasswordForm />
      </div>
    </div>
  );
}
