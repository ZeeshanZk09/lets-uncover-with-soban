import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getCourseById, getEnrollmentByStudentAndCourse, COURSES } from "@/lib/mock-data";
import { formatDuration } from "@/lib/formatters";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Play, BookOpen, CheckCircle2, Award, FileText } from "lucide-react";

export async function generateStaticParams() {
  return COURSES.map((course) => ({
    courseId: course.id,
  }));
}

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

interface PageProps {
  params: Promise<{ courseId: string }>;
}

export default async function StudentCourseOverviewPage({ params }: PageProps) {
  const { courseId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    notFound();
  }

  const enrollment = getEnrollmentByStudentAndCourse("std-1", course.id);
  const progress = enrollment?.progress ?? 0;
  const firstLessonId = course.sections[0]?.lessons[0]?.id;

  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle={course.title}
      pageDescription="Course overview, curriculum, and milestones"
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "My courses", href: "/student/courses" },
        { label: course.title, href: "" },
      ]}
    >
      <div className="space-y-8">
        {/* Hero Card */}
        <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start">
          <div className="relative aspect-video w-full md:w-80 rounded-xl overflow-hidden border border-border shrink-0 bg-surface-muted shadow-sm">
            <Image
              src={course.image}
              alt={course.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 320px"
            />
          </div>

          <div className="space-y-4 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {course.category?.name}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {course.level}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {course.language}
              </Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {course.title}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3">
              {course.description}
            </p>

            <div className="flex items-center gap-6 text-xs text-muted-foreground pt-1">
              <span>Instructor: <strong>{course.instructor?.name}</strong></span>
              <span>Total Lectures: <strong>{course.lessonCount}</strong></span>
              <span>Total Duration: <strong>{formatDuration(course.duration)}</strong></span>
            </div>

            {/* Progress bar */}
            <div className="space-y-1.5 pt-2 max-w-md">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-muted-foreground">Course Completion</span>
                <span className="font-bold text-primary">{progress}%</span>
              </div>
              <div className="h-2.5 w-full bg-surface-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {firstLessonId && (
              <div className="pt-2">
                <Link
                  href={`/student/learn/${course.id}/${firstLessonId}`}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{progress > 0 ? "Continue Learning" : "Start Course"}</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Curriculum Sections */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight">Full Curriculum & Modules</h2>

          <div className="space-y-4">
            {course.sections.map((section, sIdx) => (
              <div
                key={section.id}
                className="rounded-xl border border-border bg-surface overflow-hidden shadow-sm"
              >
                <div className="bg-surface-muted/50 px-5 py-3.5 flex items-center justify-between border-b border-border">
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                      {sIdx + 1}
                    </span>
                    <h3 className="text-sm font-bold text-foreground">{section.title}</h3>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {section.lessons.length} lectures
                  </span>
                </div>

                <div className="divide-y divide-border">
                  {section.lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="flex items-center justify-between px-5 py-3 hover:bg-surface-muted/40 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-7 w-7 rounded-full bg-surface-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                          {lesson.order}
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-medium text-foreground">
                            {lesson.title}
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            {lesson.type} &bull; {formatDuration(lesson.duration)}
                          </p>
                        </div>
                      </div>

                      <Link
                        href={`/student/learn/${course.id}/${lesson.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline px-3 py-1.5 rounded-md hover:bg-primary/5 transition-colors"
                      >
                        <Play className="h-3 w-3 fill-primary" />
                        <span>Play</span>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
