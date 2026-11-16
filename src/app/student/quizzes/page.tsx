import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import {
  QUIZZES,
  getCourseById,
  getEnrollmentsByStudent,
  getAttemptsForStudentAndQuiz,
  type QuizAttempt,
} from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, HelpCircle, CheckCircle2, Award, ArrowRight } from "lucide-react";

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

export default async function QuizzesPage() {
  const enrollments = getEnrollmentsByStudent("std-1");
  const enrolledCourseIds = new Set(enrollments.map((e) => e.courseId));

  // Get quizzes for enrolled courses, or all quizzes if none
  const studentQuizzes = QUIZZES.filter(
    (q) => enrolledCourseIds.has(q.courseId) || q.courseId === "crs-1" || q.courseId === "crs-2"
  );

  const quizzesWithStats = studentQuizzes.map((quiz) => {
    const course = getCourseById(quiz.courseId);
    const attempts = getAttemptsForStudentAndQuiz("std-1", quiz.id);
    const bestAttempt = attempts.reduce<number | null>(
      (best: number | null, a: QuizAttempt) => (best === null || a.score > best ? a.score : best),
      null
    );
    const passed = attempts.some((a: QuizAttempt) => a.passed);

    return {
      quiz,
      courseTitle: course?.title ?? "Course Assessment",
      attemptsCount: attempts.length,
      bestAttempt,
      passed,
    };
  });

  const passedCount = quizzesWithStats.filter((q) => q.passed).length;
  const totalAvailable = quizzesWithStats.length;

  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle="Course Quizzes & Assessments"
      pageDescription="Test your comprehension and earn certifications"
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "Quizzes", href: "/student/quizzes" },
      ]}
    >
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Total Quizzes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold">{totalAvailable}</div>
              <p className="text-[11px] text-muted-foreground mt-1">From your courses</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Passed Assessments
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold text-green-600">{passedCount}</div>
              <p className="text-[11px] text-muted-foreground mt-1">Passing score met</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Pending Quizzes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold text-amber-600">
                {totalAvailable - passedCount}
              </div>
              <p className="text-[11px] text-muted-foreground mt-1">Action required</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Average Passing Threshold
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-bold">70%</div>
              <p className="text-[11px] text-muted-foreground mt-1">Standard requirement</p>
            </CardContent>
          </Card>
        </div>

        {/* Quizzes List */}
        <div className="space-y-4">
          <h2 className="text-base sm:text-lg font-bold tracking-tight">
            Assessments in Your Program
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quizzesWithStats.map((item) => (
              <div
                key={item.quiz.id}
                className="bg-surface rounded-xl border border-border p-5 space-y-4 flex flex-col justify-between hover:border-primary/40 transition-colors shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[10px] truncate max-w-[200px]">
                      {item.courseTitle}
                    </Badge>
                    {item.passed ? (
                      <Badge variant="secondary" className="text-[10px] bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                        Passed
                      </Badge>
                    ) : item.attemptsCount > 0 ? (
                      <Badge variant="outline" className="text-[10px] text-amber-600 border-amber-300">
                        In Progress
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-[10px]">
                        Not Attempted
                      </Badge>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-foreground">
                    {item.quiz.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {item.quiz.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-border text-xs text-muted-foreground">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex items-center gap-1.5">
                      <HelpCircle className="h-3.5 w-3.5 text-primary" />
                      <span>{item.quiz.questionCount} Questions</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-primary" />
                      <span>{item.quiz.timeLimit} Mins</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 text-primary" />
                      <span>Pass: {item.quiz.passingScore}%</span>
                    </div>
                  </div>

                  {item.bestAttempt !== null && (
                    <div className="text-[11px] text-foreground bg-surface-muted p-2 rounded-lg flex items-center justify-between">
                      <span>Highest Score: <strong>{item.bestAttempt}%</strong></span>
                      <span>Attempts: {item.attemptsCount} / {item.quiz.attemptsAllowed}</span>
                    </div>
                  )}

                  <div className="pt-1">
                    <Link
                      href={`/student/quizzes/${item.quiz.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      <span>{item.passed ? "Review / Retake Quiz" : "Start Assessment"}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
