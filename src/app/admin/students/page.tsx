import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { STUDENTS, ENROLLMENTS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, User } from "lucide-react";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default async function AdminStudentsPage() {
  const studentsWithStats = STUDENTS.map((s) => {
    const studentEnrollments = ENROLLMENTS.filter((e) => e.studentId === s.id);
    return {
      ...s,
      enrollmentsCount: studentEnrollments.length,
      isCompleted: studentEnrollments.some((e) => e.progress >= 100),
    };
  });

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Learner Accounts & Rosters"
      pageDescription="Directory of registered students across all active curriculum courses"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Students", href: "/admin/students" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Student Directory</h1>
          <p className="text-sm text-muted-foreground">
            Monitor individual student profiles, academic completions, and payment orders.
          </p>
        </div>

        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Student Name</th>
                  <th className="p-4 font-semibold">Email</th>
                  <th className="p-4 font-semibold">Joined Date</th>
                  <th className="p-4 font-semibold">Active Enrollments</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {studentsWithStats.map((s) => (
                  <tr key={s.id} className="hover:bg-surface-muted/30 transition-colors">
                    <td className="p-4 font-semibold text-foreground">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center">
                          {s.name.charAt(0)}
                        </div>
                        <span>{s.name}</span>
                      </div>
                    </td>

                    <td className="p-4 text-xs text-muted-foreground">{s.email}</td>

                    <td className="p-4 text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(s.joinedAt ?? "2024-01-01").toLocaleDateString()}
                    </td>

                    <td className="p-4 font-medium text-foreground">
                      {s.enrollmentsCount} {s.enrollmentsCount === 1 ? "Course" : "Courses"}
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      <Badge variant="secondary" className="text-[10px]">
                        Active Learner
                      </Badge>
                    </td>

                    <td className="p-4 text-right whitespace-nowrap">
                      <Link
                        href={`/admin/students/${s.id}`}
                        className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1 text-foreground"
                      >
                        <span>Profile</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
