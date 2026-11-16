import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getCourseById, ENROLLMENTS, STUDENTS, COURSES } from "@/lib/mock-data";

export async function generateStaticParams() {
  return COURSES.map((course) => ({
    courseId: course.id,
  }));
}

import { CourseStudentsClient } from "@/components/instructor/course-students-client";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

interface PageProps {
  params: Promise<{ courseId: string }>;
}

export default async function CourseStudentsPage({ params }: PageProps) {
  const { courseId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    notFound();
  }

  // Find enrollments for this course
  const courseEnrollments = ENROLLMENTS.filter((e) => e.courseId === course.id);

  // If mock data only has a couple, ensure at least primary student is included
  const studentsWithEnrollments = courseEnrollments.map((enr) => {
    const student =
      STUDENTS.find((s) => s.id === enr.studentId) ?? {
        id: enr.studentId,
        name: "Ahmed Raza",
        email: "ahmed.raza@example.com",
        role: "student" as const,
        status: "active" as const,
        joinedAt: "2024-01-15",
        createdAt: "2024-01-15T00:00:00Z",
      };
    return {
      student,
      enrollment: enr,
    };
  });

  // If no enrollments exist for this course, add student std-1 as sample learner
  if (studentsWithEnrollments.length === 0) {
    const defaultStudent = STUDENTS[0] ?? {
      id: "std-1",
      name: "Ahmed Raza",
      email: "ahmed.raza@example.com",
      role: "student" as const,
      status: "active" as const,
      joinedAt: "2024-01-15",
      createdAt: "2024-01-15T00:00:00Z",
    };
    studentsWithEnrollments.push({
      student: defaultStudent,
      enrollment: {
        id: `enr-${course.id}-sample`,
        studentId: defaultStudent.id,
        courseId: course.id,
        progress: 35,
        status: "active",
        enrolledAt: "2024-02-01T10:00:00Z",
        completedAt: undefined,
      },
    });
  }

  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle={`Students &bull; ${course.title}`}
      pageDescription="Roster of enrolled students, learning progress, and completion states"
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Courses", href: "/instructor/courses" },
        { label: course.title, href: `/instructor/courses/${course.id}` },
        { label: "Students", href: "" },
      ]}
    >
      <CourseStudentsClient
        course={course}
        studentsWithEnrollments={studentsWithEnrollments}
      />
    </DashboardShell>
  );
}
