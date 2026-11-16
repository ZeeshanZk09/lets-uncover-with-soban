"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Award,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import type { Quiz, QuizQuestion, QuizAttempt } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface QuizAttemptClientProps {
  quiz: Quiz;
  courseTitle: string;
  questions: QuizQuestion[];
  previousAttempts: QuizAttempt[];
}

export function QuizAttemptClient({
  quiz,
  courseTitle,
  questions,
  previousAttempts,
}: Readonly<QuizAttemptClientProps>) {
  // Quiz state machine: "intro" | "testing" | "review" | "results"
  const [phase, setPhase] = useState<"intro" | "testing" | "review" | "results">(
    questions.length > 0 ? "intro" : "results"
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState((quiz.timeLimit || 15) * 60);
  const [submittedTime, setSubmittedTime] = useState<number>(0);

  // Timer countdown while in "testing" phase
  useEffect(() => {
    if (phase !== "testing") return;

    const timer = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPhase("results");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase]);

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  const handleStartQuiz = () => {
    setAnswers({});
    setCurrentIdx(0);
    setTimeLeftSeconds((quiz.timeLimit || 15) * 60);
    setPhase("testing");
  };

  const handleSubmitQuiz = () => {
    const elapsed = (quiz.timeLimit || 15) * 60 - timeLeftSeconds;
    setSubmittedTime(elapsed);
    setPhase("results");
  };

  // Calculation of results
  const correctCount = questions.reduce((count, q) => {
    return answers[q.id] === q.correctAnswerIndex ? count + 1 : count;
  }, 0);

  const totalPoints = questions.length;
  const scorePercent = totalPoints > 0 ? Math.round((correctCount / totalPoints) * 100) : 0;
  const isPassed = scorePercent >= quiz.passingScore;

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const currentQ = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* PHASE 1: INTRO / BRIEFING */}
      {phase === "intro" && (
        <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {courseTitle}
              </Badge>
              <Badge variant="outline" className="text-xs">
                Final Assessment
              </Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{quiz.title}</h1>
            <p className="text-sm sm:text-base text-muted-foreground">{quiz.description}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-border">
            <div className="p-3 bg-surface-muted/50 rounded-lg">
              <span className="text-xs text-muted-foreground block">Questions</span>
              <span className="text-lg font-bold text-foreground">{questions.length} Total</span>
            </div>
            <div className="p-3 bg-surface-muted/50 rounded-lg">
              <span className="text-xs text-muted-foreground block">Time Limit</span>
              <span className="text-lg font-bold text-foreground">{quiz.timeLimit} Minutes</span>
            </div>
            <div className="p-3 bg-surface-muted/50 rounded-lg">
              <span className="text-xs text-muted-foreground block">Passing Score</span>
              <span className="text-lg font-bold text-foreground">{quiz.passingScore}%</span>
            </div>
            <div className="p-3 bg-surface-muted/50 rounded-lg">
              <span className="text-xs text-muted-foreground block">Allowed Attempts</span>
              <span className="text-lg font-bold text-foreground">
                {quiz.attemptsAllowed} Attempts
              </span>
            </div>
          </div>

          <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl space-y-2">
            <h3 className="text-sm font-semibold text-primary flex items-center gap-1.5">
              <AlertCircle className="h-4 w-4" /> Assessment Guidelines
            </h3>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
              <li>Each question has exactly one correct answer.</li>
              <li>You can navigate back and forth between questions before submitting.</li>
              <li>Once the timer expires, answers will automatically be submitted.</li>
              <li>A passing score will award completion credit towards your certificate.</li>
            </ul>
          </div>

          {previousAttempts.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Previous Attempt History
              </h3>
              <div className="space-y-2">
                {previousAttempts.map((att, idx) => (
                  <div
                    key={att.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-border text-xs bg-background"
                  >
                    <span className="font-medium">Attempt #{idx + 1}</span>
                    <span className="text-muted-foreground">
                      {new Date(att.completedAt ?? att.startedAt).toLocaleDateString()}
                    </span>
                    <Badge variant={att.passed ? "secondary" : "destructive"}>
                      Score: {att.score}% ({att.passed ? "Passed" : "Failed"})
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4">
            <Link
              href="/student/quizzes"
              className="text-xs font-medium text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
            >
              <ChevronLeft className="h-4 w-4" /> Back to Quizzes
            </Link>

            <button
              onClick={handleStartQuiz}
              className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors inline-flex items-center gap-2 shadow-sm"
            >
              <span>Begin Assessment</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* PHASE 2: IN-PROGRESS TESTING */}
      {phase === "testing" && currentQ && (
        <div className="space-y-6">
          {/* Header bar with Timer & Progress */}
          <div className="bg-surface rounded-xl border border-border p-4 flex items-center justify-between gap-4 sticky top-16 z-20 shadow-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-primary">
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span className="text-xs text-muted-foreground hidden sm:inline">
                  ({answeredCount} of {questions.length} answered)
                </span>
              </div>
              <div className="h-1.5 w-32 sm:w-48 bg-surface-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-mono font-semibold",
                  timeLeftSeconds < 180
                    ? "bg-red-500/10 border-red-500/30 text-red-600 animate-pulse"
                    : "bg-surface-muted border-border text-foreground"
                )}
              >
                <Clock className="h-4 w-4" />
                <span>{formatTimer(timeLeftSeconds)}</span>
              </div>

              <button
                onClick={() => setPhase("review")}
                className="text-xs px-3 py-1.5 rounded-lg border border-border hover:bg-surface-muted transition-colors"
              >
                Review
              </button>
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Question {currentIdx + 1}
              </span>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                {currentQ.question}
              </h2>
            </div>

            {/* Options list */}
            <div className="space-y-3" role="radiogroup" aria-label={currentQ.question}>
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = answers[currentQ.id] === optIdx;
                return (
                  <button
                    key={opt}
                    onClick={() => handleSelectOption(currentQ.id, optIdx)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 group cursor-pointer",
                      isSelected
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border hover:border-border/80 hover:bg-surface-muted/50 bg-background"
                    )}
                    role="radio"
                    aria-checked={isSelected}
                  >
                    <div
                      className={cn(
                        "h-5 w-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted-foreground/40 group-hover:border-primary"
                      )}
                    >
                      {isSelected && <span className="h-2 w-2 rounded-full bg-white" />}
                    </div>
                    <span
                      className={cn(
                        "text-sm font-medium",
                        isSelected ? "text-primary" : "text-foreground"
                      )}
                    >
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Question Quick-Jump Palette */}
            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                {questions.map((q, idx) => {
                  const isAnswered = answers[q.id] !== undefined;
                  const isCurrent = idx === currentIdx;
                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={cn(
                        "h-8 w-8 rounded-lg text-xs font-semibold transition-all",
                        isCurrent
                          ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2"
                          : isAnswered
                          ? "bg-primary/20 text-primary border border-primary/30"
                          : "bg-surface-muted text-muted-foreground hover:bg-surface-muted/80"
                      )}
                      aria-label={`Jump to question ${idx + 1}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
                  disabled={currentIdx === 0}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-border hover:bg-surface-muted disabled:opacity-40 transition-colors inline-flex items-center gap-1"
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Previous
                </button>

                {currentIdx < questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentIdx(currentIdx + 1)}
                    className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors inline-flex items-center gap-1"
                  >
                    Next <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={() => setPhase("review")}
                    className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors inline-flex items-center gap-1"
                  >
                    Review & Submit
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: REVIEW BEFORE SUBMISSION */}
      {phase === "review" && (
        <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Review Your Answers</h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Verify your selected answers before submitting your assessment. You have{" "}
              <span className="font-mono font-semibold text-foreground">
                {formatTimer(timeLeftSeconds)}
              </span>{" "}
              remaining.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {questions.map((q, idx) => {
              const selectedIdx = answers[q.id];
              const isAnswered = selectedIdx !== undefined;
              return (
                <div
                  key={q.id}
                  onClick={() => {
                    setCurrentIdx(idx);
                    setPhase("testing");
                  }}
                  className={cn(
                    "p-3.5 rounded-lg border text-left cursor-pointer transition-all",
                    isAnswered
                      ? "border-border bg-background hover:border-primary/50"
                      : "border-red-500/30 bg-red-500/5 hover:border-red-500/60"
                  )}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-foreground">Question {idx + 1}</span>
                    <Badge variant={isAnswered ? "outline" : "destructive"} className="text-[10px]">
                      {isAnswered ? "Answered" : "Unanswered"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">{q.question}</p>
                  {isAnswered && (
                    <p className="text-[11px] text-primary font-medium mt-1 truncate">
                      Option: {q.options[selectedIdx]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <button
              onClick={() => setPhase("testing")}
              className="px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border border-border hover:bg-surface-muted transition-colors inline-flex items-center gap-1"
            >
              <ChevronLeft className="h-4 w-4" /> Return to Test
            </button>

            <button
              onClick={handleSubmitQuiz}
              className="px-6 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors inline-flex items-center gap-2"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Confirm & Submit Quiz</span>
            </button>
          </div>
        </div>
      )}

      {/* PHASE 4: FINAL RESULTS & EXPLANATIONS */}
      {phase === "results" && (
        <div className="space-y-6">
          <div
            className={cn(
              "rounded-xl border p-6 sm:p-8 text-center space-y-4 shadow-sm",
              isPassed
                ? "bg-green-500/10 border-green-500/30"
                : "bg-red-500/10 border-red-500/30"
            )}
          >
            <div className="h-16 w-16 mx-auto rounded-full flex items-center justify-center">
              {isPassed ? (
                <Award className="h-14 w-14 text-green-600 dark:text-green-400" />
              ) : (
                <AlertCircle className="h-14 w-14 text-red-600 dark:text-red-400" />
              )}
            </div>

            <div className="space-y-1">
              <Badge
                variant={isPassed ? "secondary" : "destructive"}
                className="text-xs px-3 py-1 font-semibold"
              >
                {isPassed ? "Assessment Passed" : "Assessment Not Passed"}
              </Badge>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Your Score: {scorePercent}%
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                You correctly answered {correctCount} out of {questions.length} questions. Passing score
                is {quiz.passingScore}%.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={handleStartQuiz}
                className="px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border border-border bg-background hover:bg-surface-muted transition-colors inline-flex items-center gap-1.5"
              >
                <RotateCcw className="h-4 w-4" /> Retake Quiz
              </button>

              <Link
                href={`/student/courses/${quiz.courseId}`}
                className="px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5"
              >
                <BookOpen className="h-4 w-4" /> Back to Course
              </Link>
            </div>
          </div>

          {/* Breakdown for each question */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Detailed Question Analysis
            </h3>

            {questions.map((q, idx) => {
              const studentAnswer = answers[q.id];
              const isCorrect = studentAnswer === q.correctAnswerIndex;

              return (
                <div
                  key={q.id}
                  className="bg-surface rounded-xl border border-border p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs font-semibold text-muted-foreground">
                      Question {idx + 1}
                    </span>
                    <Badge variant={isCorrect ? "secondary" : "destructive"} className="text-[10px]">
                      {isCorrect ? "Correct" : "Incorrect"}
                    </Badge>
                  </div>

                  <p className="text-sm font-semibold text-foreground">{q.question}</p>

                  <div className="space-y-2 pt-2">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = studentAnswer === optIdx;
                      const isAnswerKey = optIdx === q.correctAnswerIndex;

                      return (
                        <div
                          key={opt}
                          className={cn(
                            "p-3 rounded-lg text-xs font-medium flex items-center justify-between border",
                            isAnswerKey
                              ? "bg-green-500/10 border-green-500/30 text-green-700 dark:text-green-300 font-semibold"
                              : isChosen && !isCorrect
                              ? "bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300 line-through"
                              : "border-border text-muted-foreground bg-background"
                          )}
                        >
                          <span>{opt}</span>
                          {isAnswerKey && (
                            <span className="text-[10px] text-green-600 dark:text-green-400 font-bold uppercase">
                              Correct Answer
                            </span>
                          )}
                          {isChosen && !isCorrect && (
                            <span className="text-[10px] text-red-600 dark:text-red-400 font-bold uppercase">
                              Your Selection
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
