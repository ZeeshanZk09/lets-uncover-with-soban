import Link from "next/link";
import Image from "next/image";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getEnrollmentsByStudentWithCourses } from "@/lib/mock-data";
import { formatDuration } from "@/lib/formatters";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Play, BookOpen, CheckCircle2 } from "lucide-react";

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

export default async function MyCoursesPage() {
  const enrollments = getEnrollmentsByStudentWithCourses("std-1");

  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle="My Enrolled Courses"
      pageDescription="Access course modules, track progress, and continue learning"
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "My courses", href: "/student/courses" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Courses</h1>
            <p className="text-muted-foreground text-sm">
              You are currently enrolled in {enrollments.length} professional programs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrollments.map((enr) => {
            const course = enr.course;
            const firstLessonId = course.sections[0]?.lessons[0]?.id;

            return (
              <Card key={course.id} className="overflow-hidden hover:shadow-md transition-shadow group flex flex-col justify-between">
                <div>
                  <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-surface-muted">
                    <Image
                      src={course.image}
                      alt={course.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm text-xs font-semibold">
                        {enr.progress}% Complete
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px]">
                        {course.level}
                      </Badge>
                      <span className="text-xs text-muted-foreground truncate">
                        {course.category?.name}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-foreground line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Instructor: {course.instructor?.name}
                    </p>

                    <div className="space-y-1.5 pt-2">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Progress</span>
                        <span className="font-semibold text-foreground">{enr.progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-surface-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-300"
                          style={{ width: `${enr.progress}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </div>

                <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                  <Link
                    href={`/student/courses/${course.id}`}
                    className="w-full py-2 rounded-lg border border-border text-center text-xs font-medium hover:bg-surface-muted transition-colors"
                  >
                    Syllabus
                  </Link>

                  {firstLessonId ? (
                    <Link
                      href={`/student/learn/${course.id}/${firstLessonId}`}
                      className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-center text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>Continue</span>
                    </Link>
                  ) : (
                    <Link
                      href={`/student/courses/${course.id}`}
                      className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-center text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <span>Learn</span>
                    </Link>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardShell>
  );
}
