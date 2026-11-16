import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import {
  ASSIGNMENTS,
  ASSIGNMENT_SUBMISSIONS,
  getCourseById,
  getEnrollmentsByStudent,
} from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, Award, ArrowRight, CheckCircle2, Clock } from "lucide-react";

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

export default async function AssignmentsPage() {
  const enrollments = getEnrollmentsByStudent("std-1");
  const enrolledCourseIds = new Set(enrollments.map((e) => e.courseId));

  // Get assignments for student courses, or all mock assignments if not filtered
  const studentAssignments = ASSIGNMENTS.filter(
    (a) => enrolledCourseIds.has(a.courseId) || a.courseId === "crs-1" || a.courseId === "crs-4"
  );

  const assignmentsWithStatus = studentAssignments.map((assignment) => {
    const course = getCourseById(assignment.courseId);
    const submission = ASSIGNMENT_SUBMISSIONS.find(
      (s) => s.assignmentId === assignment.id && s.studentId === "std-1"
    );

    return {
      assignment,
      courseTitle: course?.title ?? "Course Assignment",
      submission,
    };
  });

  const total = assignmentsWithStatus.length;
  const gradedCount = assignmentsWithStatus.filter(
    (a) => a.submission?.status === "graded"
  ).length;
  const submittedCount = assignmentsWithStatus.filter(
    (a) => a.submission?.status === "submitted"
  ).length;
  const pendingCount = total - gradedCount - submittedCount;

  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle="Course Assignments"
      pageDescription="Hands-on deliverables and project evaluations"
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "Assignments", href: "/student/assignments" },
      ]}
    >
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Total Assignments
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold">{total}</div>
              <p className="text-[11px] text-muted-foreground mt-1">Course requirements</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Graded Deliverables
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold text-green-600">{gradedCount}</div>
              <p className="text-[11px] text-muted-foreground mt-1">Feedback received</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Under Review
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold text-amber-600">{submittedCount}</div>
              <p className="text-[11px] text-muted-foreground mt-1">Awaiting evaluation</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Pending Submissions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold text-foreground">{pendingCount}</div>
              <p className="text-[11px] text-muted-foreground mt-1">Action needed</p>
            </CardContent>
          </Card>
        </div>

        {/* Assignments List */}
        <div className="space-y-4">
          <h2 className="text-base sm:text-lg font-bold tracking-tight">Active Deliverables</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assignmentsWithStatus.map((item) => {
              const { assignment, courseTitle, submission } = item;
              const isGraded = submission?.status === "graded";
              const isSubmitted = submission?.status === "submitted";

              return (
                <div
                  key={assignment.id}
                  className="bg-surface rounded-xl border border-border p-5 space-y-4 flex flex-col justify-between hover:border-primary/40 transition-colors shadow-sm"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline" className="text-[10px] truncate max-w-[200px]">
                        {courseTitle}
                      </Badge>

                      {isGraded ? (
                        <Badge variant="secondary" className="text-[10px] bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                          Graded: {submission?.grade} / {assignment.points}
                        </Badge>
                      ) : isSubmitted ? (
                        <Badge variant="outline" className="text-[10px] text-amber-600 border-amber-300">
                          Submitted
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-[10px]">
                          Pending
                        </Badge>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-foreground">
                      {assignment.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {assignment.instructions}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-border text-xs text-muted-foreground">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-primary" />
                        <span>Due: {assignment.dueDate ? new Date(assignment.dueDate).toLocaleDateString() : "Flexible"}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Award className="h-3.5 w-3.5 text-primary" />
                        <span>Worth: {assignment.points} Points</span>
                      </div>
                    </div>

                    {isGraded && submission?.feedback && (
                      <div className="text-[11px] text-foreground bg-green-500/5 border border-green-500/20 p-2.5 rounded-lg">
                        <span className="font-semibold block text-green-700 dark:text-green-400">
                          Instructor Feedback:
                        </span>
                        <span className="text-muted-foreground line-clamp-2">
                          &ldquo;{submission.feedback}&rdquo;
                        </span>
                      </div>
                    )}

                    <div className="pt-1">
                      <Link
                        href={`/student/assignments/${assignment.id}`}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                      >
                        <span>
                          {isGraded
                            ? "View Evaluation & Feedback"
                            : isSubmitted
                            ? "View Submission"
                            : "Submit Assignment"}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
