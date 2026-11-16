"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ChevronLeft,
  MessageSquare,
  Award,
  ExternalLink,
  Calendar,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import type { AssignmentSubmission, Assignment, Course, User } from "@/types";
import { Badge } from "@/components/ui/badge";

interface GradingDetailClientProps {
  submission: AssignmentSubmission;
  assignment: Assignment;
  course: Course;
  student: User;
}

export function GradingDetailClient({
  submission: initialSubmission,
  assignment,
  course,
  student,
}: Readonly<GradingDetailClientProps>) {
  const router = useRouter();
  const [submission, setSubmission] = useState(initialSubmission);
  const [gradeInput, setGradeInput] = useState<number>(initialSubmission.grade ?? assignment.points);
  const [feedbackInput, setFeedbackInput] = useState<string>(
    initialSubmission.feedback ?? "Solid structure and clear presentation of client value propositions. Well done!"
  );
  const [isSuccess, setIsSuccess] = useState(false);

  const handleGrade = (status: "graded" | "returned") => {
    setSubmission({
      ...submission,
      status,
      grade: status === "graded" ? gradeInput : undefined,
      feedback: feedbackInput.trim(),
      gradedAt: new Date().toISOString(),
    });

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      router.push("/instructor/submissions");
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Header Card */}
      <div className="bg-surface rounded-xl border border-border p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <Link
            href="/instructor/submissions"
            className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Back to Submissions
          </Link>

          <Badge
            variant={
              submission.status === "graded"
                ? "secondary"
                : submission.status === "submitted"
                ? "outline"
                : "destructive"
            }
            className="text-xs"
          >
            {submission.status.toUpperCase()}
          </Badge>
        </div>

        <div className="space-y-1">
          <span className="text-xs text-muted-foreground">{course.title}</span>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {assignment.title}
          </h1>
          <p className="text-xs text-muted-foreground">
            Submitted by <strong>{student.name}</strong> ({student.email}) on{" "}
            {new Date(submission.submittedAt).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Assignment Prompt Brief */}
      <div className="bg-surface rounded-xl border border-border p-6 space-y-2 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Original Assignment Instructions
        </h3>
        <p className="text-xs sm:text-sm text-foreground leading-relaxed">
          {assignment.instructions}
        </p>
      </div>

      {/* Student Deliverable Preview */}
      <div className="bg-surface rounded-xl border border-border p-6 space-y-4 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Student Deliverable
        </h3>

        {submission.submissionText ? (
          <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-2">
            <span className="text-xs font-semibold text-primary block">Submitted Deliverable:</span>
            <p className="text-xs sm:text-sm font-mono text-foreground break-all">
              {submission.submissionText}
            </p>
            {submission.submissionText.startsWith("http") && (
              <a
                href={submission.submissionText}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-primary font-semibold hover:underline pt-1"
              >
                Open External Project Link <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        ) : (
          <div className="p-4 rounded-xl border border-border bg-surface-muted/50 text-xs text-muted-foreground">
            Attached Deliverable Document: &ldquo;Ahmed_Raza_Design_Project.pdf&rdquo; (2.4 MB)
          </div>
        )}
      </div>

      {/* Instructor Grading Form */}
      <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 space-y-6 shadow-sm">
        <h3 className="text-sm font-bold text-foreground">Instructor Evaluation & Score</h3>

        {isSuccess && (
          <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-xs font-medium text-green-700 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>Grade and feedback released to student successfully!</span>
          </div>
        )}

        <div className="space-y-4">
          <div className="space-y-1.5 max-w-xs">
            <label className="text-xs font-semibold text-foreground">
              Grade Score (out of {assignment.points} Points)
            </label>
            <input
              type="number"
              min="0"
              max={assignment.points}
              value={gradeInput}
              onChange={(e) => setGradeInput(Number(e.target.value))}
              className="w-full text-sm p-2.5 rounded-lg border border-input bg-background font-bold text-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">
              Written Critique & Actionable Feedback
            </label>
            <textarea
              rows={4}
              value={feedbackInput}
              onChange={(e) => setFeedbackInput(e.target.value)}
              placeholder="Highlight strengths, point out gaps, and offer clear advice for client work..."
              className="w-full text-xs sm:text-sm p-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleGrade("returned")}
            className="px-4 py-2 rounded-lg border border-amber-500/30 text-amber-600 hover:bg-amber-500/10 text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Request Revisions</span>
          </button>

          <button
            type="button"
            onClick={() => handleGrade("graded")}
            disabled={!feedbackInput.trim()}
            className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 disabled:opacity-50 transition-colors inline-flex items-center gap-2 shadow-sm"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Release Grade & Complete</span>
          </button>
        </div>
      </div>
    </div>
  );
}
