import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Badge } from "@/components/ui/badge";
import { getInstructorById } from "@/lib/mock-data";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

export default async function InstructorProfilePage() {
  const instructor = getInstructorById("inst-1");

  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle="Instructor Profile"
      pageDescription="Public credentials, bio, and expertise configuration"
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Profile", href: "/instructor/profile" },
      ]}
    >
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Author Biography & Profile</h1>
          <p className="text-sm text-muted-foreground">
            This profile is displayed publicly to prospective students across your course sales pages.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-md">
              {INSTRUCTOR_USER.name.charAt(0)}
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-foreground">{INSTRUCTOR_USER.name}</h2>
              <p className="text-xs text-muted-foreground">{instructor?.title ?? "Lead Instructor & Founder"}</p>
              <Badge variant="secondary" className="text-[10px]">
                Verified Lead Instructor
              </Badge>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-muted-foreground">Contact Email</span>
              <span className="font-semibold text-foreground">{INSTRUCTOR_USER.email}</span>
            </div>
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-muted-foreground">Total Students Mentored</span>
              <span className="font-semibold text-foreground">{instructor?.studentCount.toLocaleString() ?? "17,120"}</span>
            </div>
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-muted-foreground">Average Rating</span>
              <span className="font-semibold text-amber-500">
                {instructor?.rating.toFixed(1) ?? "4.9"} / 5.0
              </span>
            </div>
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-muted-foreground">Core Expertise</span>
              <span className="font-semibold text-foreground">
                {instructor?.expertise.join(", ") ?? "Client Acquisition, Freelancing, Google Ads"}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-border space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Public Bio
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {instructor?.bio ??
                "Founder of Lets Uncover, digital entrepreneur, and educator who has guided thousands of freelancers and agencies across Pakistan to high-ticket international client success."}
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
