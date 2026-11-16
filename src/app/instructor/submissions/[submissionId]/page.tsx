import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import {
  getSubmissionById,
  getAssignmentById,
  getCourseById,
  STUDENTS,
  ASSIGNMENT_SUBMISSIONS,
} from "@/lib/mock-data";

export async function generateStaticParams() {
  return ASSIGNMENT_SUBMISSIONS.map((submission) => ({
    submissionId: submission.id,
  }));
}

import { GradingDetailClient } from "@/components/instructor/grading-detail-client";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

interface PageProps {
  params: Promise<{ submissionId: string }>;
}

export default async function SubmissionDetailPage({ params }: PageProps) {
  const { submissionId } = await params;
  const submission = getSubmissionById(submissionId);

  if (!submission) {
    notFound();
  }

  const assignment = getAssignmentById(submission.assignmentId);
  if (!assignment) {
    notFound();
  }

  const course = getCourseById(assignment.courseId);
  if (!course) {
    notFound();
  }

  const student =
    STUDENTS.find((s) => s.id === submission.studentId) ?? {
      id: submission.studentId,
      name: "Ahmed Raza",
      email: "ahmed.raza@example.com",
      role: "student" as const,
      status: "active" as const,
      joinedAt: "2024-01-15",
      createdAt: "2024-01-15T00:00:00Z",
    };

  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle="Grading & Evaluation"
      pageDescription={`Reviewing ${student.name}'s deliverable for ${assignment.title}`}
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Submissions", href: "/instructor/submissions" },
        { label: assignment.title, href: "" },
      ]}
    >
      <GradingDetailClient
        submission={submission}
        assignment={assignment}
        course={course}
        student={student}
      />
    </DashboardShell>
  );
}
