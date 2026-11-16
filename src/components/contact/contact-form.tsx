"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/components/ui/form";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Please enter a subject (minimum 3 characters)"),
  message: z.string().min(10, "Message must be at least 10 characters long"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (_data: ContactFormValues) => {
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
          Inquiry Dispatched (Demo)
        </h3>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
          Thank you for reaching out! In a production deployment, our student advisory team replies within 2 business hours.
        </p>
        <Button onClick={handleReset} variant="outline" size="sm">
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="Full Name" error={errors.name?.message}>
          <Input {...register("name")} placeholder="Ahmed Raza" />
        </FormField>

        <FormField label="Email Address" error={errors.email?.message}>
          <Input {...register("email")} type="email" placeholder="ahmed@example.com" />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField label="WhatsApp / Phone (Optional)" error={errors.phone?.message}>
          <Input {...register("phone")} placeholder="+92 300 1234567" />
        </FormField>

        <FormField label="Subject" error={errors.subject?.message}>
          <Input {...register("subject")} placeholder="Course Inquiry / Enrollment Question" />
        </FormField>
      </div>

      <FormField label="Message" error={errors.message?.message}>
        <Textarea
          {...register("message")}
          rows={5}
          placeholder="Please describe how we can assist you with your learning goals..."
        />
      </FormField>

      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full text-sm font-semibold">
        {isSubmitting ? "Sending..." : "Submit Message"}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        Frontend demonstration only. Messages are not submitted to a remote mailbox.
      </p>
    </form>
  );
}
