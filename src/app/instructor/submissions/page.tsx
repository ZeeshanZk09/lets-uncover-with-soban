import { DashboardShell } from "@/components/layouts/dashboard-shell";
import {
  ASSIGNMENT_SUBMISSIONS,
  getAssignmentById,
  getCourseById,
  STUDENTS,
} from "@/lib/mock-data";
import {
  SubmissionsListClient,
  type EnrichedSubmission,
} from "@/components/instructor/submissions-list-client";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

export default async function InstructorSubmissionsPage() {
  const enrichedSubmissions: EnrichedSubmission[] = ASSIGNMENT_SUBMISSIONS.map((sub) => {
    const assignment = getAssignmentById(sub.assignmentId);
    const course = assignment ? getCourseById(assignment.courseId) : null;
    const student =
      STUDENTS.find((s) => s.id === sub.studentId) ?? {
        id: sub.studentId,
        name: "Ahmed Raza",
        email: "ahmed.raza@example.com",
        role: "student" as const,
        status: "active" as const,
        joinedAt: "2024-01-15",
        createdAt: "2024-01-15T00:00:00Z",
      };

    return {
      ...sub,
      assignment,
      course,
      student,
    };
  });

  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle="Submissions & Grading Queue"
      pageDescription="Evaluate student deliverables, assign grades, and provide feedback"
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Submissions", href: "/instructor/submissions" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Assignment Submissions</h1>
          <p className="text-sm text-muted-foreground">
            Review submitted student capstone projects, design drafts, and portfolios.
          </p>
        </div>

        <SubmissionsListClient initialSubmissions={enrichedSubmissions} />
      </div>
    </DashboardShell>
  );
}
