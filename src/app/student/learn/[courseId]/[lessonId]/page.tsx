import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import {
  getCourseById,
  getNotesForLesson,
  COURSES,
} from "@/lib/mock-data";
import { ClassroomClient } from "@/components/classroom/classroom-client";

export async function generateStaticParams() {
  const params: Array<{ courseId: string; lessonId: string }> = [];
  for (const course of COURSES) {
    for (const section of course.sections) {
      for (const lesson of section.lessons) {
        params.push({ courseId: course.id, lessonId: lesson.id });
      }
    }
  }
  return params;
}

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

interface PageProps {
  params: Promise<{ courseId: string; lessonId: string }>;
}

export default async function ClassroomPage({ params }: PageProps) {
  const { courseId, lessonId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    notFound();
  }

  // Flatten lessons to find current, previous, and next
  const allLessons = course.sections.flatMap((s) => s.lessons);
  const currentIdx = allLessons.findIndex((l) => l.id === lessonId);
  const currentLesson = currentIdx !== -1 ? allLessons[currentIdx] : allLessons[0];

  if (!currentLesson) {
    notFound();
  }

  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : undefined;
  const nextLesson = currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : undefined;

  const initialNotes = getNotesForLesson("std-1", currentLesson.id);

  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle={currentLesson.title}
      pageDescription={course.title}
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "My courses", href: "/student/courses" },
        { label: course.title, href: `/student/courses/${course.id}` },
        { label: currentLesson.title, href: "" },
      ]}
    >
      <ClassroomClient
        course={course}
        currentLesson={currentLesson}
        prevLesson={prevLesson}
        nextLesson={nextLesson}
        initialNotes={initialNotes}
        studentId="std-1"
      />
    </DashboardShell>
  );
}
