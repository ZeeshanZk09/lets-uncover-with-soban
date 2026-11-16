"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  MessageSquare,
  ChevronLeft,
  Calendar,
  Award,
  Send,
  File,
  X,
} from "lucide-react";
import type { Assignment, AssignmentSubmission } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface AssignmentSubmissionClientProps {
  assignment: Assignment;
  courseTitle: string;
  initialSubmission?: AssignmentSubmission | null;
}

export function AssignmentSubmissionClient({
  assignment,
  courseTitle,
  initialSubmission,
}: Readonly<AssignmentSubmissionClientProps>) {
  const [submission, setSubmission] = useState<AssignmentSubmission | null>(
    initialSubmission ?? null
  );

  const [textInput, setTextInput] = useState(initialSubmission?.submissionText ?? "");
  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim() && !selectedFile) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const newSub: AssignmentSubmission = {
        id: submission?.id ?? `sub-${Date.now()}`,
        assignmentId: assignment.id,
        studentId: "std-1",
        submissionText: textInput.trim() || undefined,
        submittedAt: new Date().toISOString(),
        status: "submitted",
        grade: undefined,
        feedback: undefined,
        gradedAt: undefined,
      };

      setSubmission(newSub);
      setIsSubmitting(false);
      setFeedbackSuccess(true);
    }, 600);
  };

  const handleSimulateFilePick = () => {
    setSelectedFile({
      name: "Ahmed_Raza_Assignment_Submission.pdf",
      size: "2.4 MB",
    });
  };

  const isGraded = submission?.status === "graded";
  const isReturned = submission?.status === "returned";
  const isPendingReview = submission?.status === "submitted";

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Header Card */}
      <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {courseTitle}
            </Badge>
            <Badge variant="outline" className="text-xs">
              Assignment
            </Badge>
            {isGraded ? (
              <Badge variant="secondary" className="text-xs bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                Graded &bull; {submission?.grade} / {assignment.points} Points
              </Badge>
            ) : isReturned ? (
              <Badge variant="destructive" className="text-xs">
                Changes Requested
              </Badge>
            ) : isPendingReview ? (
              <Badge variant="outline" className="text-xs text-amber-600 border-amber-300">
                Under Review
              </Badge>
            ) : (
              <Badge variant="outline" className="text-xs">
                Pending Submission
              </Badge>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{assignment.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-1">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-primary" /> Due:{" "}
              {assignment.dueDate
                ? new Date(assignment.dueDate).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })
                : "Flexible Deadline"}
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5 text-primary" /> Total Points: {assignment.points}
            </span>
            <span className="flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-primary" /> Submission Type:{" "}
              {assignment.submissionType === "both"
                ? "File or Link/Text"
                : assignment.submissionType === "file"
                ? "File Upload"
                : "Text / Link"}
            </span>
          </div>
        </div>

        {/* Instructions Brief */}
        <div className="bg-surface-muted/60 p-5 rounded-xl border border-border/80 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
            <FileText className="h-4 w-4 text-primary" /> Assignment Brief & Instructions
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {assignment.instructions}
          </p>
        </div>

        {/* Feedback Section if Graded or Returned */}
        {submission?.feedback && (
          <div
            className={cn(
              "p-5 rounded-xl border space-y-3",
              isGraded
                ? "bg-green-500/5 border-green-500/20"
                : "bg-amber-500/5 border-amber-500/20"
            )}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-primary" />
                Instructor Evaluation & Feedback
              </h3>
              {submission.grade !== undefined && (
                <span className="text-sm font-bold text-green-700 dark:text-green-400">
                  Grade: {submission.grade} / {assignment.points}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-foreground bg-background/80 p-3.5 rounded-lg border border-border">
              &ldquo;{submission.feedback}&rdquo;
            </p>
            {submission.gradedAt && (
              <span className="text-[10px] text-muted-foreground block">
                Reviewed on {new Date(submission.gradedAt).toLocaleDateString()}
              </span>
            )}
          </div>
        )}

        {/* Existing Submission Details if already submitted */}
        {submission && !isReturned && (
          <div className="bg-background rounded-xl border border-border p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-muted-foreground uppercase tracking-wider">
                Your Current Submission
              </span>
              <span className="text-[11px] text-muted-foreground">
                Submitted on {new Date(submission.submittedAt).toLocaleDateString()}
              </span>
            </div>
            {submission.submissionText && (
              <div className="p-3 bg-surface-muted rounded-lg text-xs sm:text-sm text-foreground flex items-center justify-between gap-2">
                <span className="truncate">{submission.submissionText}</span>
                {submission.submissionText.startsWith("http") && (
                  <a
                    href={submission.submissionText}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline inline-flex items-center gap-1 shrink-0 text-xs"
                  >
                    Open Link <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}

        {/* Submission Form (Shown if not submitted, or if returned for changes) */}
        {(!submission || isReturned) && (
          <form onSubmit={handleSubmit} className="space-y-5 pt-4 border-t border-border">
            <h3 className="text-sm font-semibold text-foreground">
              {isReturned ? "Resubmit Your Work" : "Submit Your Assignment"}
            </h3>

            {feedbackSuccess && (
              <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-700 text-xs flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Your assignment has been submitted successfully for instructor review!</span>
              </div>
            )}

            {/* Link / Text input */}
            {(assignment.submissionType === "both" || assignment.submissionType === "text") && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Submission Link or Description (e.g., Behance link, Google Drive, Figma, GitHub)
                </label>
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="https://behance.net/gallery/... or write summary here"
                  className="w-full text-xs sm:text-sm rounded-lg border border-input bg-background p-3 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            )}

            {/* File Drag and Drop Mock */}
            {(assignment.submissionType === "both" || assignment.submissionType === "file") && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Attach Deliverable File (PDF, ZIP, PNG, max 25MB)
                </label>
                {selectedFile ? (
                  <div className="flex items-center justify-between p-3 rounded-lg border border-primary/30 bg-primary/5">
                    <div className="flex items-center gap-2">
                      <File className="h-4 w-4 text-primary" />
                      <span className="text-xs font-medium text-foreground">{selectedFile.name}</span>
                      <span className="text-[10px] text-muted-foreground">({selectedFile.size})</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedFile(null)}
                      className="p-1 hover:text-red-500 transition-colors"
                      aria-label="Remove attached file"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={handleSimulateFilePick}
                    className="border-2 border-dashed border-border hover:border-primary/50 rounded-xl p-6 text-center cursor-pointer transition-colors bg-surface-muted/30 hover:bg-surface-muted/60"
                  >
                    <UploadCloud className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-xs font-medium text-foreground">
                      Click to upload or drag and drop your file
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      PDF, DOCX, ZIP, or high-res image files
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isSubmitting || (!textInput.trim() && !selectedFile)}
                className="px-6 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors inline-flex items-center gap-2"
              >
                <Send className="h-4 w-4" />
                <span>{isSubmitting ? "Submitting..." : "Submit Assignment"}</span>
              </button>
            </div>
          </form>
        )}

        {/* Back Link */}
        <div className="pt-4 border-t border-border flex items-center justify-between">
          <Link
            href="/student/assignments"
            className="text-xs font-medium text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Assignments
          </Link>

          <Link
            href={`/student/courses/${assignment.courseId}`}
            className="text-xs font-medium text-primary hover:underline"
          >
            Go to Course Overview &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
