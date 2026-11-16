import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { INSTRUCTOR_APPLICATIONS, type InstructorApplication } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function AdminApplicationsPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Instructor Onboarding Proposals"
      pageDescription="Evaluate teacher proposals, subject-matter expertise, and course pitches"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Applications", href: "/admin/instructor-applications" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Instructor Applications</h1>
          <p className="text-sm text-muted-foreground">
            Review applicant qualifications, verify teaching experience, and grant author
            permissions.
          </p>
        </div>

        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Applicant</th>
                  <th className="p-4 font-semibold">Expertise Niche</th>
                  <th className="p-4 font-semibold">Experience</th>
                  <th className="p-4 font-semibold">Submitted On</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {INSTRUCTOR_APPLICATIONS.map((app: InstructorApplication) => {
                  const isApproved = app.status === "approved";
                  const isPending = app.status === "pending";

                  return (
                    <tr key={app.id} className="hover:bg-surface-muted/30 transition-colors">
                      <td className="p-4">
                        <p className="font-semibold text-foreground">{app.applicantName}</p>
                        <p className="text-xs text-muted-foreground">{app.applicantEmail}</p>
                      </td>

                      <td className="p-4 text-xs font-medium text-foreground">{app.expertise}</td>

                      <td className="p-4 text-xs text-muted-foreground">{app.experience}</td>

                      <td className="p-4 text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(app.submittedAt).toLocaleDateString()}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        <Badge
                          variant={isApproved ? "secondary" : isPending ? "outline" : "destructive"}
                          className="text-[10px]"
                        >
                          {app.status.toUpperCase()}
                        </Badge>
                      </td>

                      <td className="p-4 text-right whitespace-nowrap">
                        <Link
                          href={`/admin/instructor-applications/${app.id}`}
                          className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1 text-foreground"
                        >
                          <span>Review</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
