import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import {
  QUIZZES,
  getCoursesByInstructor,
  getCourseById,
} from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HelpCircle, Clock, Award, ArrowRight, BookOpen } from "lucide-react";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

export default async function InstructorQuizzesPage() {
  const courses = getCoursesByInstructor("inst-1");
  const courseIds = new Set(courses.map((c) => c.id));

  // Quizzes for Soban's courses, or top quizzes
  const instructorQuizzes = QUIZZES.filter(
    (q) => courseIds.has(q.courseId) || q.courseId === "crs-1" || q.courseId === "crs-2"
  );

  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle="Course Assessments & Quizzes"
      pageDescription="Author, review, and evaluate automated quiz assessments across your courses"
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Quizzes", href: "/instructor/quizzes" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Active Quizzes</h1>
          <p className="text-sm text-muted-foreground">
            Automated assessments configured to test student comprehension before certificate issuance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {instructorQuizzes.map((quiz) => {
            const course = getCourseById(quiz.courseId);
            return (
              <div
                key={quiz.id}
                className="bg-surface rounded-xl border border-border p-5 space-y-4 flex flex-col justify-between hover:border-primary/40 transition-colors shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[10px] truncate max-w-[200px]">
                      {course?.title ?? "Course"}
                    </Badge>
                    <Badge variant="secondary" className="text-[10px]">
                      {quiz.passingScore}% Passing Requirement
                    </Badge>
                  </div>

                  <h3 className="text-base font-bold text-foreground">{quiz.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {quiz.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-border text-xs text-muted-foreground">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex items-center gap-1.5">
                      <HelpCircle className="h-3.5 w-3.5 text-primary" />
                      <span>{quiz.questionCount} Questions</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-primary" />
                      <span>{quiz.timeLimit} Mins</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 text-primary" />
                      <span>{quiz.attemptsAllowed} Attempts</span>
                    </div>
                  </div>

                  <div className="pt-1">
                    <Link
                      href={`/instructor/courses/${quiz.courseId}/curriculum`}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-border hover:bg-surface-muted transition-colors text-foreground"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Manage in Curriculum</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardShell>
  );
}
