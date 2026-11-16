import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { CATEGORIES } from "@/lib/mock-data";
import { CourseEditorClient } from "@/components/instructor/course-editor-client";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

export default async function NewCoursePage() {
  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle="Create New Course Draft"
      pageDescription="Setup course basics, pricing in PKR, and learning milestones"
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Courses", href: "/instructor/courses" },
        { label: "New Course", href: "" },
      ]}
    >
      <CourseEditorClient
        categories={CATEGORIES}
        isNew={true}
      />
    </DashboardShell>
  );
}
