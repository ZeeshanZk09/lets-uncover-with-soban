import type { Metadata } from "next";
import Link from "next/link";
import { InstructorApplicationForm } from "@/components/instructor/instructor-application-form";
import { Award, Users, DollarSign, Video } from "lucide-react";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Apply to Teach — Lets Uncover",
  description: "Share your professional expertise with thousands of Pakistani learners. Apply as an instructor today.",
};

export default function InstructorApplyPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Instructor Program</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mt-1">
            Apply to Become an Instructor
          </h1>
          <p className="text-base text-muted-foreground mt-2">
            Turn your industry mastery into revenue-generating courses with studio production support and nationwide marketing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Highlights & Benefits */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-input bg-card p-6 shadow-sm space-y-5">
              <h2 className="text-base font-bold text-foreground">Why Teach at Lets Uncover?</h2>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
                    <DollarSign className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">Revenue Share in PKR</h3>
                    <p className="text-muted-foreground mt-0.5">
                      Earn competitive royalties on every student enrollment with direct monthly payouts to local bank accounts.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0 mt-0.5">
                    <Users className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">Dedicated Student Community</h3>
                    <p className="text-muted-foreground mt-0.5">
                      Access an engaged community of eager freelancers, agency founders, and digital specialists.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600 shrink-0 mt-0.5">
                    <Video className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">Curriculum & Studio Support</h3>
                    <p className="text-muted-foreground mt-0.5">
                      Our production team assists with curriculum sequencing, editing, slide design, and LMS asset preparation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-50 text-amber-600 shrink-0 mt-0.5">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">Verified Credentials</h3>
                    <p className="text-muted-foreground mt-0.5">
                      Courses issue officially co-branded digital certificates verified by Lets Uncover.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Link
                href={ROUTES.public.becomeInstructor}
                className="text-xs font-medium text-primary hover:underline"
              >
                &larr; View full Instructor Partnership Guide
              </Link>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-input bg-card p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-foreground">Teacher Proposal Form</h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Complete the application below. All fields are reviewed by Soban Tariq and the curriculum team.
                </p>
              </div>

              <InstructorApplicationForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
