import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import {
  getAssignmentById,
  getCourseById,
  ASSIGNMENT_SUBMISSIONS,
  ASSIGNMENTS,
} from "@/lib/mock-data";
import { AssignmentSubmissionClient } from "@/components/assignments/assignment-submission-client";

export async function generateStaticParams() {
  return ASSIGNMENTS.map((assignment) => ({
    assignmentId: assignment.id,
  }));
}

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

interface PageProps {
  params: Promise<{ assignmentId: string }>;
}

export default async function AssignmentDetailPage({ params }: PageProps) {
  const { assignmentId } = await params;
  const assignment = getAssignmentById(assignmentId);

  if (!assignment) {
    notFound();
  }

  const course = getCourseById(assignment.courseId);
  const initialSubmission =
    ASSIGNMENT_SUBMISSIONS.find(
      (s) => s.assignmentId === assignment.id && s.studentId === "std-1"
    ) ?? null;

  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle={assignment.title}
      pageDescription={`Assignment for ${course?.title ?? "Course"}`}
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "Assignments", href: "/student/assignments" },
        { label: assignment.title, href: "" },
      ]}
    >
      <AssignmentSubmissionClient
        assignment={assignment}
        courseTitle={course?.title ?? "Course"}
        initialSubmission={initialSubmission}
      />
    </DashboardShell>
  );
}
