import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getNotesForStudent, getEnrollmentsByStudentWithCourses } from "@/lib/mock-data";
import { StudentNotesClient } from "@/components/notes/student-notes-client";

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

export default async function NotesPage() {
  const initialNotes = getNotesForStudent("std-1");
  const enrollments = getEnrollmentsByStudentWithCourses("std-1");
  const enrolledCourses = enrollments.map((e) => ({
    id: e.course.id,
    title: e.course.title,
  }));

  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle="My Study Notes"
      pageDescription="Organize lecture highlights, timestamped bookmarks, and key takeaways"
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "Notes", href: "/student/notes" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Study Notes</h1>
          <p className="text-sm text-muted-foreground">
            Personal annotations recorded while watching lessons across your enrolled programs.
          </p>
        </div>

        <StudentNotesClient
          initialNotes={initialNotes}
          enrolledCourses={enrolledCourses}
        />
      </div>
    </DashboardShell>
  );
}
