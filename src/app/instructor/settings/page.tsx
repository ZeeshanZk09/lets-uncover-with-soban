import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Switch } from "@/components/ui/switch";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

export default async function InstructorSettingsPage() {
  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle="Teaching Settings & Preferences"
      pageDescription="Configure submission grading alerts, student Q&A notifications, and payout reminders"
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Settings", href: "/instructor/settings" },
      ]}
    >
      <div className="max-w-xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Teaching Preferences</h1>
          <p className="text-sm text-muted-foreground">
            Manage your alerts for student submissions, discussion questions, and payouts.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm space-y-6">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Instructor Alerts
            </h3>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">New Assignment Submissions</p>
                <p className="text-xs text-muted-foreground">
                  Get notified immediately when a student turns in a project for grading.
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">Student Lecture Questions</p>
                <p className="text-xs text-muted-foreground">
                  Receive an alert when a learner posts a question in the classroom Q&A.
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">New Course Enrollments</p>
                <p className="text-xs text-muted-foreground">
                  Daily digest of new students enrolling in your programs.
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>

          <div className="pt-6 border-t border-border">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
              Payout Information
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Disbursements occur twice monthly on the 5th and 20th to configured Pakistani commercial bank accounts.
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
