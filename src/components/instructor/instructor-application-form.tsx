"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/components/ui/form";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";

const applicationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full legal name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  expertise: z.string().min(2, "Please state your field of expertise"),
  experience: z.string().min(20, "Please summarize your background and industry track record (min 20 characters)"),
  portfolio: z.string().url("Please enter a valid URL (e.g. LinkedIn, Behance, GitHub)").optional().or(z.literal("")),
  proposedCourse: z.string().min(5, "Please share a working title or concept for your proposed course"),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

export function InstructorApplicationForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      expertise: "",
      experience: "",
      portfolio: "",
      proposedCourse: "",
    },
  });

  const onSubmit = (_data: ApplicationFormValues) => {
    setSubmitted(true);
  };

  const handleReset = () => {
    reset();
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-input bg-card p-8 text-center space-y-4 shadow-sm">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mx-auto shadow-sm">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold tracking-tight text-foreground">
          Application Received (Demo)
        </h3>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
          Thank you for applying to teach at Lets Uncover! In production, our academic committee reviews syllabus outlines within 3-5 business days.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Button onClick={handleReset} variant="outline" size="sm">
            Submit Another Proposal
          </Button>
          <Button asChild size="sm">
            <Link href={ROUTES.instructor.root}>
              Preview Instructor Portal &rarr;
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Full Name" error={errors.fullName?.message}>
          <Input {...register("fullName")} placeholder="Muhammad Soban" />
        </FormField>

        <FormField label="Email Address" error={errors.email?.message}>
          <Input {...register("email")} type="email" placeholder="soban@example.com" />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="WhatsApp / Contact Number" error={errors.phone?.message}>
          <Input {...register("phone")} placeholder="+92 300 1234567" />
        </FormField>

        <FormField label="Primary Field of Expertise" error={errors.expertise?.message}>
          <Input {...register("expertise")} placeholder="e.g. Freelancing, SEO, Performance Marketing" />
        </FormField>
      </div>

      <FormField label="Proposed Course Title & Concept" error={errors.proposedCourse?.message}>
        <Input {...register("proposedCourse")} placeholder="e.g. Advanced Cold Emailing for High-Ticket US Clients" />
      </FormField>

      <FormField label="Industry Experience & Track Record" error={errors.experience?.message}>
        <Textarea
          {...register("experience")}
          rows={4}
          placeholder="Briefly describe your years in the field, top client achievements, or prior training experience..."
        />
      </FormField>

      <FormField label="Portfolio, LinkedIn, or YouTube Channel (Optional)" error={errors.portfolio?.message}>
        <Input {...register("portfolio")} placeholder="https://linkedin.com/in/username" />
      </FormField>

      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full text-sm font-semibold">
        {isSubmitting ? "Submitting Application..." : "Submit Instructor Application"}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        Frontend demonstration only. Applications are not written to a live database.
      </p>
    </form>
  );
}
