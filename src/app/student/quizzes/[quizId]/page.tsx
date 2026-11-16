import { notFound } from "next/navigation";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import {
  getQuizById,
  getCourseById,
  getQuestionsForQuiz,
  getAttemptsForStudentAndQuiz,
  QUIZZES,
} from "@/lib/mock-data";
import { QuizAttemptClient } from "@/components/quizzes/quiz-attempt-client";

export async function generateStaticParams() {
  return QUIZZES.map((quiz) => ({
    quizId: quiz.id,
  }));
}

const STUDENT_USER = { name: "Ahmed Raza", email: "ahmed.raza@example.com" };

interface PageProps {
  params: Promise<{ quizId: string }>;
}

export default async function QuizAttemptPage({ params }: Readonly<PageProps>) {
  const { quizId } = await params;
  const quiz = getQuizById(quizId);

  if (!quiz) {
    notFound();
  }

  const course = getCourseById(quiz.courseId);
  const questions = getQuestionsForQuiz(quiz.id);
  const previousAttempts = getAttemptsForStudentAndQuiz("std-1", quiz.id);

  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle={quiz.title}
      pageDescription={`Assessment for ${course?.title ?? "Course"}`}
      breadcrumbs={[
        { label: "Dashboard", href: "/student" },
        { label: "Quizzes", href: "/student/quizzes" },
        { label: quiz.title, href: "" },
      ]}
    >
      <QuizAttemptClient
        quiz={quiz}
        courseTitle={course?.title ?? "Course Assessment"}
        questions={questions}
        previousAttempts={previousAttempts}
      />
    </DashboardShell>
  );
}
