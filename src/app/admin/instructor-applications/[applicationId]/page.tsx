import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Badge } from "@/components/ui/badge";
import { getApplicationById, INSTRUCTOR_APPLICATIONS } from "@/lib/mock-data";

export async function generateStaticParams() {
  return INSTRUCTOR_APPLICATIONS.map((app) => ({
    applicationId: app.id,
  }));
}

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

interface PageProps {
  params: Promise<{ applicationId: string }>;
}

export default async function AdminApplicationDetailPage({ params }: Readonly<PageProps>) {
  const { applicationId } = await params;
  const app = getApplicationById(applicationId)!;

  if (!app) {
    notFound();
  }

  const isPending = app.status === "pending";
  const isApproved = app.status === "approved";
  let statusVariant: "secondary" | "outline" | "destructive";
  if (isApproved) {
    statusVariant = "secondary";
  } else if (isPending) {
    statusVariant = "outline";
  } else {
    statusVariant = "destructive";
  }

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle={`Applicant &bull; ${app.applicantName}`}
      pageDescription="Evaluate instructor onboarding proposal, qualifications, and sample portfolio"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Applications", href: "/admin/instructor-applications" },
        { label: app.applicantName, href: "" },
      ]}
    >
      <div className="max-w-2xl space-y-6">
        <div className="bg-surface rounded-xl border border-border p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <Link
              href="/admin/instructor-applications"
              className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Back to Applications
            </Link>

            <Badge variant={statusVariant} className="text-xs">
              {app.status.toUpperCase()}
            </Badge>
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              {app.applicantName}
            </h1>
            <p className="text-xs text-muted-foreground">{app.applicantEmail}</p>
          </div>
        </div>

        <div className="bg-surface rounded-xl border border-border p-6 space-y-4 shadow-sm text-xs sm:text-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Applicant Information
          </h3>

          <div className="divide-y divide-border">
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-muted-foreground">Subject Expertise:</span>
              <span className="font-semibold text-foreground">{app.expertise}</span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-muted-foreground">Years of Experience:</span>
              <span className="font-semibold text-foreground">{app.experience}</span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-muted-foreground">Application Date:</span>
              <span className="font-semibold text-foreground">
                {new Date(app.submittedAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-border space-y-1">
            <span className="text-xs font-semibold text-muted-foreground">
              Course Pitch & Motivation
            </span>
            <p className="text-xs sm:text-sm text-foreground bg-surface-muted/50 p-3.5 rounded-lg border border-border leading-relaxed">
              {app.portfolio ||
                "Applicant submitted qualifications for instruction on the Lets Uncover platform."}
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
