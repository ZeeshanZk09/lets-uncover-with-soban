import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getCourseById, CATEGORIES, COURSES } from "@/lib/mock-data";

export async function generateStaticParams() {
  return COURSES.map((course) => ({
    courseId: course.id,
  }));
}

import { CourseEditorClient } from "@/components/instructor/course-editor-client";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

interface PageProps {
  params: Promise<{ courseId: string }>;
}

export default async function EditCoursePage({ params }: PageProps) {
  const { courseId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    notFound();
  }

  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle={`Edit &bull; ${course.title}`}
      pageDescription="Configure course pricing, metadata, prerequisites, and learning outcomes"
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Courses", href: "/instructor/courses" },
        { label: course.title, href: `/instructor/courses/${course.id}` },
        { label: "Edit", href: "" },
      ]}
    >
      <CourseEditorClient
        course={course}
        categories={CATEGORIES}
        isNew={false}
      />
    </DashboardShell>
  );
}
