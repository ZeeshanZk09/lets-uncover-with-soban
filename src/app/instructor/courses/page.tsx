import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getCoursesByInstructor } from "@/lib/mock-data";
import { CoursesListClient } from "@/components/instructor/courses-list-client";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

export default async function InstructorCoursesPage() {
  const courses = getCoursesByInstructor("inst-1");

  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle="Course Management"
      pageDescription="Authoring, curriculum structuring, and course performance"
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Courses", href: "/instructor/courses" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Your Courses</h1>
          <p className="text-sm text-muted-foreground">
            Manage your instructional content, curriculum modules, and enrollment access.
          </p>
        </div>

        <CoursesListClient initialCourses={courses} />
      </div>
    </DashboardShell>
  );
}
