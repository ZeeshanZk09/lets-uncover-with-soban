import type { Metadata } from "next";
import Image from "next/image";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create Account — Lets Uncover",
  description: "Join thousands of learners building practical digital skills with Lets Uncover.",
};

export default function RegisterPage() {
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
            Create your account
          </h1>
          <p className="text-sm text-muted-foreground max-w-xs">
            Join thousands of students mastering high-demand skills in freelancing, marketing, and
            design.
          </p>
        </div>

        <RegisterForm />
      </div>
    </div>
  );
}
