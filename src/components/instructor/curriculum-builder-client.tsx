"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Layers,
  Plus,
  Trash2,
  Edit2,
  ChevronUp,
  ChevronDown,
  Video,
  FileText,
  HelpCircle,
  Eye,
  CheckCircle2,
  Clock,
  Sparkles,
  Save,
  ChevronLeft,
} from "lucide-react";
import type { Course, CourseSection, Lesson } from "@/types";
import { Badge } from "@/components/ui/badge";
import { formatDuration } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface CurriculumBuilderClientProps {
  course: Course;
}

export function CurriculumBuilderClient({ course }: Readonly<CurriculumBuilderClientProps>) {
  const [sections, setSections] = useState<CourseSection[]>(course.sections);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // New Section state
  const [isAddingSection, setIsAddingSection] = useState(false);
  const [newSectionTitle, setNewSectionTitle] = useState("");

  // New Lesson state
  const [activeSectionIdForLesson, setActiveSectionIdForLesson] = useState<string | null>(null);
  const [newLessonTitle, setNewLessonTitle] = useState("");
  const [newLessonType, setNewLessonType] = useState<"video" | "text" | "quiz">("video");
  const [newLessonDurationMinutes, setNewLessonDurationMinutes] = useState(10);
  const [newLessonIsPreview, setNewLessonIsPreview] = useState(false);

  // Handle section additions
  const handleAddSection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSectionTitle.trim()) return;

    const newSection: CourseSection = {
      id: `sec-${Date.now()}`,
      courseId: course.id,
      title: newSectionTitle.trim(),
      order: sections.length + 1,
      lessons: [],
    };

    setSections([...sections, newSection]);
    setNewSectionTitle("");
    setIsAddingSection(false);
  };

  const handleDeleteSection = (sectionId: string) => {
    if (confirm("Are you sure you want to delete this section and all its lessons?")) {
      setSections(sections.filter((s) => s.id !== sectionId));
    }
  };

  const handleAddLesson = (sectionId: string) => {
    if (!newLessonTitle.trim()) return;

    setSections(
      sections.map((sec) => {
        if (sec.id !== sectionId) return sec;
        const newLesson: Lesson = {
          id: `les-${Date.now()}`,
          sectionId,
          title: newLessonTitle.trim(),
          slug: newLessonTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          type: newLessonType,
          duration: newLessonDurationMinutes * 60,
          isPreview: newLessonIsPreview,
          order: sec.lessons.length + 1,
          description: "Author-configured lesson module with instructional material.",
        };
        return {
          ...sec,
          lessons: [...sec.lessons, newLesson],
        };
      })
    );

    setNewLessonTitle("");
    setActiveSectionIdForLesson(null);
  };

  const handleDeleteLesson = (sectionId: string, lessonId: string) => {
    setSections(
      sections.map((sec) => {
        if (sec.id !== sectionId) return sec;
        return {
          ...sec,
          lessons: sec.lessons.filter((l) => l.id !== lessonId),
        };
      })
    );
  };

  const handleMoveLesson = (sectionId: string, lessonIdx: number, direction: "up" | "down") => {
    setSections(
      sections.map((sec) => {
        if (sec.id !== sectionId) return sec;
        const targetIdx = direction === "up" ? lessonIdx - 1 : lessonIdx + 1;
        if (targetIdx < 0 || targetIdx >= sec.lessons.length) return sec;

        const newLessons = [...sec.lessons];
        const temp = newLessons[lessonIdx]!;
        newLessons[lessonIdx] = newLessons[targetIdx]!;
        newLessons[targetIdx] = temp;

        return { ...sec, lessons: newLessons };
      })
    );
  };

  const handleSaveChanges = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const totalLessons = sections.reduce((acc, s) => acc + s.lessons.length, 0);
  const totalDuration = sections.reduce(
    (acc, s) => acc + s.lessons.reduce((lAcc, l) => lAcc + l.duration, 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-surface rounded-xl border border-border p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Link
              href={`/instructor/courses/${course.id}`}
              className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Back to Overview
            </Link>
            <Badge variant="outline" className="text-[10px]">
              Curriculum Builder
            </Badge>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {course.title}
          </h1>
          <p className="text-xs text-muted-foreground">
            {sections.length} Sections &bull; {totalLessons} Lessons &bull;{" "}
            {formatDuration(totalDuration)} total run time
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedSuccess && (
            <span className="text-xs font-semibold text-green-600 flex items-center gap-1 animate-in fade-in">
              <CheckCircle2 className="h-4 w-4" /> Curriculum Saved!
            </span>
          )}

          <button
            onClick={handleSaveChanges}
            className="px-5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors inline-flex items-center gap-2 shadow-sm"
          >
            <Save className="h-4 w-4" />
            <span>Save Curriculum</span>
          </button>
        </div>
      </div>

      {/* Sections List */}
      <div className="space-y-5">
        {sections.map((section, sIdx) => (
          <div
            key={section.id}
            className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm space-y-3"
          >
            {/* Section Header */}
            <div className="bg-surface-muted/60 px-5 py-3.5 flex items-center justify-between border-b border-border">
              <div className="flex items-center gap-3">
                <span className="h-6 w-6 rounded-md bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                  {sIdx + 1}
                </span>
                <h3 className="text-sm font-bold text-foreground">
                  Section {sIdx + 1}: {section.title}
                </h3>
                <span className="text-xs text-muted-foreground hidden sm:inline">
                  ({section.lessons.length} lessons)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setActiveSectionIdForLesson(
                      activeSectionIdForLesson === section.id ? null : section.id
                    )
                  }
                  className="px-3 py-1 rounded-md text-xs font-medium border border-border hover:bg-surface transition-colors inline-flex items-center gap-1 text-foreground"
                >
                  <Plus className="h-3 w-3" /> Add Lesson
                </button>

                <button
                  onClick={() => handleDeleteSection(section.id)}
                  className="p-1.5 text-muted-foreground hover:text-red-500 rounded transition-colors"
                  title="Delete section"
                  aria-label="Delete section"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Inline Add Lesson Form for this Section */}
            {activeSectionIdForLesson === section.id && (
              <div className="mx-5 p-4 rounded-xl border border-primary/30 bg-primary/5 space-y-3">
                <h4 className="text-xs font-bold text-primary flex items-center gap-1.5">
                  <Plus className="h-3.5 w-3.5" /> New Lesson for &ldquo;{section.title}&rdquo;
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[11px] font-semibold text-foreground">Lesson Title</label>
                    <input
                      type="text"
                      placeholder="e.g., Setting Up Negative Keywords Campaign"
                      value={newLessonTitle}
                      onChange={(e) => setNewLessonTitle(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border border-input bg-background"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-foreground">Type</label>
                    <select
                      value={newLessonType}
                      onChange={(e) => setNewLessonType(e.target.value as "video" | "text" | "quiz")}
                      className="w-full text-xs p-2 rounded-lg border border-input bg-background"
                    >
                      <option value="video">Video Lecture</option>
                      <option value="text">Reading / Resource</option>
                      <option value="quiz">Interactive Quiz</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Duration (mins):</span>
                      <input
                        type="number"
                        min="1"
                        max="180"
                        value={newLessonDurationMinutes}
                        onChange={(e) => setNewLessonDurationMinutes(Number(e.target.value))}
                        className="w-16 text-xs p-1 rounded border border-input bg-background text-center"
                      />
                    </div>

                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newLessonIsPreview}
                        onChange={(e) => setNewLessonIsPreview(e.target.checked)}
                        className="rounded border-input text-primary accent-primary"
                      />
                      <span>Free Preview Lecture</span>
                    </label>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveSectionIdForLesson(null)}
                      className="px-3 py-1 rounded text-xs border border-border hover:bg-surface-muted"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddLesson(section.id)}
                      disabled={!newLessonTitle.trim()}
                      className="px-4 py-1 rounded text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                    >
                      Add to Section
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Lessons List in Section */}
            <div className="divide-y divide-border px-5 pb-2">
              {section.lessons.length === 0 ? (
                <div className="py-6 text-center text-xs text-muted-foreground">
                  No lessons in this section. Click &ldquo;Add Lesson&rdquo; above.
                </div>
              ) : (
                section.lessons.map((lesson, lIdx) => (
                  <div
                    key={lesson.id}
                    className="py-3 flex items-center justify-between gap-3 group hover:bg-surface-muted/30 px-2 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex flex-col gap-0.5">
                        <button
                          onClick={() => handleMoveLesson(section.id, lIdx, "up")}
                          disabled={lIdx === 0}
                          className="text-muted-foreground hover:text-foreground disabled:opacity-20"
                          title="Move Up"
                        >
                          <ChevronUp className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => handleMoveLesson(section.id, lIdx, "down")}
                          disabled={lIdx === section.lessons.length - 1}
                          className="text-muted-foreground hover:text-foreground disabled:opacity-20"
                          title="Move Down"
                        >
                          <ChevronDown className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="h-7 w-7 rounded-md bg-surface-muted flex items-center justify-center shrink-0">
                        {lesson.type === "video" ? (
                          <Video className="h-3.5 w-3.5 text-primary" />
                        ) : lesson.type === "quiz" ? (
                          <HelpCircle className="h-3.5 w-3.5 text-amber-500" />
                        ) : (
                          <FileText className="h-3.5 w-3.5 text-blue-500" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
                            {lesson.title}
                          </p>
                          {lesson.isPreview && (
                            <Badge variant="outline" className="text-[9px] px-1 py-0 h-4 text-primary">
                              Preview
                            </Badge>
                          )}
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                          {formatDuration(lesson.duration)} &bull; {lesson.type.toUpperCase()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <Link
                        href={`/student/learn/${course.id}/${lesson.id}`}
                        target="_blank"
                        className="p-1.5 text-muted-foreground hover:text-primary transition-colors"
                        title="Preview lecture in classroom"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Link>

                      <button
                        onClick={() => handleDeleteLesson(section.id, lesson.id)}
                        className="p-1.5 text-muted-foreground hover:text-red-500 transition-colors"
                        title="Delete lesson"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}

        {/* Add New Section Button / Inline Form */}
        {isAddingSection ? (
          <form
            onSubmit={handleAddSection}
            className="bg-surface rounded-xl border border-primary/40 p-5 space-y-4 shadow-sm animate-in fade-in"
          >
            <h3 className="text-sm font-bold text-foreground">Add New Curriculum Section</h3>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Section Title</label>
              <input
                type="text"
                placeholder="e.g., Module 4: Client Contract Negotiation"
                value={newSectionTitle}
                onChange={(e) => setNewSectionTitle(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                autoFocus
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAddingSection(false)}
                className="px-4 py-2 text-xs font-medium rounded-lg border border-border hover:bg-surface-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!newSectionTitle.trim()}
                className="px-5 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              >
                Create Section
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setIsAddingSection(true)}
            className="w-full py-4 rounded-xl border-2 border-dashed border-border hover:border-primary/50 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors inline-flex items-center justify-center gap-2 bg-surface/50 hover:bg-surface"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Section</span>
          </button>
        )}
      </div>
    </div>
  );
}
