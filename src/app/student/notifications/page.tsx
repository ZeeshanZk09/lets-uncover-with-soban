import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getNotificationsForUser } from "@/lib/mock-data";
import { NotificationsClient } from "@/components/notifications/notifications-client";

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

export default async function NotificationsPage() {
  const notifications = getNotificationsForUser("std-1");

  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle="Notifications & Announcements"
      pageDescription="System notices, instructor feedback alerts, and curriculum updates"
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "Notifications", href: "/student/notifications" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="text-sm text-muted-foreground">
            Stay informed on course deadlines, assignment grading, and platform news.
          </p>
        </div>

        <NotificationsClient initialNotifications={notifications} />
      </div>
    </DashboardShell>
  );
}
