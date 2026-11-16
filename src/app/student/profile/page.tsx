import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Badge } from "@/components/ui/badge";

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

export default async function ProfilePage() {
  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle="Profile & Account"
      pageDescription="Personal information and verification status"
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "Profile", href: "/student/profile" },
      ]}
    >
      <div className="max-w-xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Student Profile</h1>
          <p className="text-sm text-muted-foreground">
            Manage your personal profile information and learning credentials.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 space-y-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-md">
              {STUDENT_USER.name.charAt(0)}
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{STUDENT_USER.name}</p>
              <p className="text-xs text-muted-foreground">{STUDENT_USER.email}</p>
              <Badge variant="secondary" className="text-[10px] mt-1 bg-primary/10 text-primary">
                Active Student
              </Badge>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-muted-foreground">Full Name</span>
              <span className="font-semibold text-foreground">{STUDENT_USER.name}</span>
            </div>
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-muted-foreground">Email Address</span>
              <span className="font-semibold text-foreground">{STUDENT_USER.email}</span>
            </div>
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-muted-foreground">Account Role</span>
              <span className="font-semibold text-primary">Enrolled Learner</span>
            </div>
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-muted-foreground">Enrolled Since</span>
              <span className="font-semibold text-foreground">January 2024</span>
            </div>
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-muted-foreground">Country / Region</span>
              <span className="font-semibold text-foreground">Pakistan (PKR)</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          Frontend demonstration state. Real profile updates will synchronize with PostgreSQL backend.
        </p>
      </div>
    </DashboardShell>
  );
}
