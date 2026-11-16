import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Switch } from "@/components/ui/switch";

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

export default async function SettingsPage() {
  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle="Account Preferences"
      pageDescription="Notification preferences and platform display settings"
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "Settings", href: "/student/settings" },
      ]}
    >
      <div className="max-w-xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Manage your learning reminders and system communications.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm space-y-6">
          <div>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">
              Notification Preferences
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">Email Notifications</p>
                  <p className="text-xs text-muted-foreground">
                    Receive announcements, instructor feedback, and certificate deliveries via email.
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">Assignment Alerts</p>
                  <p className="text-xs text-muted-foreground">
                    Get reminders 48 hours before upcoming assessment and assignment due dates.
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">Q&A Discussion Updates</p>
                  <p className="text-xs text-muted-foreground">
                    Notify when an instructor or classmate answers your questions.
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-border">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
              Data & Privacy
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Account telemetry and learning progress are managed in compliance with our Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
