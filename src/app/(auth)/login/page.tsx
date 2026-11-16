import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In — Lets Uncover",
  description: "Sign in to your Lets Uncover account to access your courses and learning progress.",
};

export default function LoginPage() {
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
            Welcome back
          </h1>
          <p className="text-sm text-muted-foreground max-w-xs">
            Sign in to your account to continue building practical digital skills.
          </p>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}
