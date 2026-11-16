import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import {
  ASSIGNMENTS,
  getCoursesByInstructor,
  getCourseById,
  ASSIGNMENT_SUBMISSIONS,
} from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, Award, ArrowRight, Inbox } from "lucide-react";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

export default async function InstructorAssignmentsPage() {
  const courses = getCoursesByInstructor("inst-1");
  const courseIds = new Set(courses.map((c) => c.id));

  const instructorAssignments = ASSIGNMENTS.filter(
    (a) => courseIds.has(a.courseId) || a.courseId === "crs-1" || a.courseId === "crs-4"
  );

  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle="Course Assignments & Projects"
      pageDescription="Create and manage student capstone briefs and hands-on deliverables"
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Assignments", href: "/instructor/assignments" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Active Assignments</h1>
            <p className="text-sm text-muted-foreground">
              Hands-on practical projects required for student program completion.
            </p>
          </div>

          <Link
            href="/instructor/submissions"
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5 shadow-sm"
          >
            <Inbox className="h-4 w-4" />
            <span>Open Grading Queue</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {instructorAssignments.map((asn) => {
            const course = getCourseById(asn.courseId);
            const submissionsCount = ASSIGNMENT_SUBMISSIONS.filter(
              (s) => s.assignmentId === asn.id
            ).length;

            return (
              <div
                key={asn.id}
                className="bg-surface rounded-xl border border-border p-5 space-y-4 flex flex-col justify-between hover:border-primary/40 transition-colors shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[10px] truncate max-w-[200px]">
                      {course?.title ?? "Course"}
                    </Badge>
                    <Badge variant="secondary" className="text-[10px]">
                      {asn.points} Total Points
                    </Badge>
                  </div>

                  <h3 className="text-base font-bold text-foreground">{asn.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {asn.instructions}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-border text-xs text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-primary" />
                      Due: {asn.dueDate ? new Date(asn.dueDate).toLocaleDateString() : "Open"}
                    </span>
                    <span className="font-semibold text-foreground">
                      {submissionsCount} Submissions
                    </span>
                  </div>

                  <div className="pt-1">
                    <Link
                      href="/instructor/submissions"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-border hover:bg-surface-muted transition-colors text-foreground"
                    >
                      <span>Review Submissions</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardShell>
  );
}
