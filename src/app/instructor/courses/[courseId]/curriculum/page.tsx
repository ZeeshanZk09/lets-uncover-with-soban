import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getCourseById, COURSES } from "@/lib/mock-data";

export async function generateStaticParams() {
  return COURSES.map((course) => ({
    courseId: course.id,
  }));
}

import { CurriculumBuilderClient } from "@/components/instructor/curriculum-builder-client";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

interface PageProps {
  params: Promise<{ courseId: string }>;
}

export default async function CurriculumPage({ params }: PageProps) {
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
     
      pageTitle={`Curriculum &bull; ${course.title}`}
      pageDescription="Organize sections, lectures, video resources, and preview indicators"
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Courses", href: "/instructor/courses" },
        { label: course.title, href: `/instructor/courses/${course.id}` },
        { label: "Curriculum", href: "" },
      ]}
    >
      <CurriculumBuilderClient course={course} />
    </DashboardShell>
  );
}
