import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us — Lets Uncover",
  description: "Get in touch with the Lets Uncover education and admissions support team.",
};

export default function ContactPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mt-1">
            We&apos;re Here to Support Your Career Growth
          </h1>
          <p className="text-base text-muted-foreground mt-2">
            Have questions regarding course curriculums, offline cohorts, or enterprise training?
            Send us a note or connect on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Office */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-input bg-card p-6 shadow-sm space-y-6">
              <h2 className="text-lg font-bold text-foreground">Contact Information</h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase">
                      Email Support
                    </h3>
                    <p className="text-sm font-medium text-foreground">support@letsuncover.pk</p>
                    <p className="text-xs text-muted-foreground">
                      General inquiries: info@letsuncover.pk
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600 shrink-0 mt-0.5">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase">
                      WhatsApp / Helpline
                    </h3>
                    <p className="text-sm font-medium text-foreground">+92 300 000 0000</p>
                    <p className="text-xs text-muted-foreground">
                      Mon – Sat, 10:00 AM – 7:00 PM PKT
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 shrink-0 mt-0.5">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase">
                      Headquarters
                    </h3>
                    <p className="text-sm font-medium text-foreground">
                      Lets Uncover Learning Center
                    </p>
                    <p className="text-xs text-muted-foreground">Lahore, Punjab, Pakistan</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-lg bg-amber-50 text-amber-600 shrink-0 mt-0.5">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase">
                      Support Hours
                    </h3>
                    <p className="text-sm font-medium text-foreground">Monday – Saturday</p>
                    <p className="text-xs text-muted-foreground">10:00 AM – 7:00 PM (PKT)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-input bg-primary/5 p-6 space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                <MessageSquare className="h-4 w-4" /> Need Immediate Guidance?
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Schedule a 1-on-1 discovery session with our senior counseling staff to find the
                exact course path tailored to your background.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-input bg-card p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                  Send an Inquiry
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Fill in the details below and an instructor or counselor will get back to you.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
