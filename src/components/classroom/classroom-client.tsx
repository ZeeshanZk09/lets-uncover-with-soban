"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  CheckCircle2,
  Circle,
  FileDown,
  MessageSquare,
  BookOpen,
  FileText,
  Clock,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Send,
  Trash2,
  ExternalLink,
} from "lucide-react";
import type { Course, Lesson, StudentNote } from "@/types";
import { formatDuration } from "@/lib/formatters";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ClassroomClientProps {
  course: Course;
  currentLesson: Lesson;
  prevLesson?: Lesson;
  nextLesson?: Lesson;
  initialNotes: StudentNote[];
  studentId: string;
}

export function ClassroomClient({
  course,
  currentLesson,
  prevLesson,
  nextLesson,
  initialNotes,
  studentId: _studentId,
}: Readonly<ClassroomClientProps>) {
  // Video player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(45); // simulated 45s in
  const totalDuration = currentLesson.duration || 600; // in seconds
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Completion state
  const [isCompleted, setIsCompleted] = useState(false);

  // Active tab
  const [activeTab, setActiveTab] = useState<"overview" | "notes" | "curriculum" | "resources" | "qa">(
    "overview"
  );

  // Notes state
  const [notes, setNotes] = useState<StudentNote[]>(initialNotes);
  const [newNoteContent, setNewNoteContent] = useState("");

  interface ClassroomQuestion {
    id: string;
    author: string;
    avatar: string;
    time: string;
    text: string;
    answer?: {
      author: string;
      avatar: string;
      time: string;
      text: string;
    };
  }

  // Q&A state
  const [questions, setQuestions] = useState<ClassroomQuestion[]>([
    {
      id: "qa-1",
      author: "Hamza Khan",
      avatar: "HK",
      time: "2 days ago",
      text: "How should we adjust our proposal pitch when the client is from the US vs Europe?",
      answer: {
        author: course.instructor?.name ?? "Instructor",
        avatar: "ST",
        time: "1 day ago",
        text: "Great question! US clients appreciate direct ROI figures in the first 2 sentences. European clients often value methodology, privacy, and process clarity.",
      },
    },
  ]);
  const [newQuestionText, setNewQuestionText] = useState("");

  const formatTimestamp = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteContent.trim()) return;

    const newNote: StudentNote = {
      id: `note-${Date.now()}`,
      studentId: "std-1",
      courseId: course.id,
      lessonId: currentLesson.id,
      courseTitle: course.title,
      lessonTitle: currentLesson.title,
      content: newNoteContent.trim(),
      timestampSeconds: Math.floor(currentTime),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setNotes([newNote, ...notes]);
    setNewNoteContent("");
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes(notes.filter((n) => n.id !== noteId));
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;

    setQuestions([
      {
        id: `qa-${Date.now()}`,
        author: "Ahmed Raza",
        avatar: "AR",
        time: "Just now",
        text: newQuestionText.trim(),
        answer: undefined,
      },
      ...questions,
    ]);
    setNewQuestionText("");
  };

  const progressPercentage = Math.min(100, Math.round((currentTime / totalDuration) * 100));

  return (
    <div className="flex flex-col lg:flex-row gap-6 min-h-[calc(100vh-8rem)]">
      {/* Main Content Area: Video Player & Tabs */}
      <div className="flex-1 flex flex-col space-y-4 min-w-0">
        {/* Navigation Bar between lessons */}
        <div className="flex items-center justify-between bg-surface p-3 rounded-xl border border-border">
          <div className="flex items-center gap-2">
            {prevLesson ? (
              <Link
                href={`/student/learn/${course.id}/${prevLesson.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-border hover:bg-surface-muted transition-colors text-foreground"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Previous Lesson</span>
                <span className="sm:hidden">Prev</span>
              </Link>
            ) : (
              <button
                disabled
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-border/50 text-muted-foreground opacity-50 cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Previous Lesson</span>
                <span className="sm:hidden">Prev</span>
              </button>
            )}

            {nextLesson ? (
              <Link
                href={`/student/learn/${course.id}/${nextLesson.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-border hover:bg-surface-muted transition-colors text-foreground"
              >
                <span className="hidden sm:inline">Next Lesson</span>
                <span className="sm:hidden">Next</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            ) : (
              <button
                disabled
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border border-border/50 text-muted-foreground opacity-50 cursor-not-allowed"
              >
                <span className="hidden sm:inline">Next Lesson</span>
                <span className="sm:hidden">Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCompleted(!isCompleted)}
              className={cn(
                "inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors border",
                isCompleted
                  ? "bg-green-600/10 border-green-600/30 text-green-700 dark:text-green-400"
                  : "bg-primary text-primary-foreground border-transparent hover:bg-primary/90"
              )}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isCompleted ? "Completed" : "Mark as Complete"}</span>
            </button>
          </div>
        </div>

        {/* Video Player Container */}
        <div
          className={cn(
            "relative bg-black rounded-xl overflow-hidden border border-border shadow-md group transition-all",
            isFullscreen ? "fixed inset-0 z-50 rounded-none h-screen w-screen" : "aspect-video w-full"
          )}
        >
          {/* Simulated Video Canvas */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/80 via-black/40 to-black/60 p-6 text-center text-white">
            <span className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">
              Lets Uncover LMS Player
            </span>
            <h2 className="text-xl sm:text-2xl font-bold max-w-xl line-clamp-2 mb-3">
              {currentLesson.title}
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 max-w-lg mb-6 line-clamp-2">
              {currentLesson.description ||
                "Interactive learning video with chapter breakdown, HD playback, and practice material."}
            </p>

            {/* Big Center Play/Pause button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center shadow-xl transition-transform transform active:scale-95 cursor-pointer"
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
            </button>

            {isPlaying && (
              <span className="mt-3 text-xs bg-black/60 px-2.5 py-1 rounded-full text-green-400 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                Playing at {playbackSpeed}x
              </span>
            )}
          </div>

          {/* Bottom Player Controls Bar */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 flex flex-col gap-2">
            {/* Scrubber Timeline */}
            <div className="flex items-center gap-2 group/timeline">
              <input
                type="range"
                min="0"
                max={totalDuration}
                value={currentTime}
                onChange={(e) => setCurrentTime(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-primary"
                aria-label="Video scrubber"
              />
            </div>

            {/* Controls row */}
            <div className="flex items-center justify-between text-white text-xs sm:text-sm">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="hover:text-primary transition-colors"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </button>

                <button
                  onClick={() => setCurrentTime(Math.max(0, currentTime - 10))}
                  className="hover:text-primary transition-colors"
                  title="Rewind 10 seconds"
                  aria-label="Rewind 10 seconds"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                <button
                  onClick={() => setCurrentTime(Math.min(totalDuration, currentTime + 10))}
                  className="hover:text-primary transition-colors"
                  title="Fast forward 10 seconds"
                  aria-label="Fast forward 10 seconds"
                >
                  <RotateCw className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="hover:text-primary transition-colors"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                  </button>
                  <span className="text-gray-400 text-xs font-mono">
                    {formatTimestamp(currentTime)} / {formatTimestamp(totalDuration)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Speed selector */}
                <div className="flex items-center gap-1 text-xs">
                  {[0.75, 1, 1.25, 1.5, 2].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setPlaybackSpeed(spd)}
                      className={cn(
                        "px-1.5 py-0.5 rounded transition-colors",
                        playbackSpeed === spd
                          ? "bg-primary text-primary-foreground font-bold"
                          : "text-gray-400 hover:text-white"
                      )}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>

                {/* Fullscreen toggle */}
                <button
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="hover:text-primary transition-colors p-1"
                  aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                >
                  {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Navigation under Video */}
        <div className="bg-surface rounded-xl border border-border overflow-hidden">
          <div className="flex border-b border-border overflow-x-auto">
            <button
              onClick={() => setActiveTab("overview")}
              className={cn(
                "flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                activeTab === "overview"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <FileText className="h-4 w-4" />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveTab("notes")}
              className={cn(
                "flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                activeTab === "notes"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <BookOpen className="h-4 w-4" />
              <span>My Notes ({notes.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("curriculum")}
              className={cn(
                "lg:hidden flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                activeTab === "curriculum"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <Clock className="h-4 w-4" />
              <span>Curriculum</span>
            </button>

            <button
              onClick={() => setActiveTab("resources")}
              className={cn(
                "flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                activeTab === "resources"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <FileDown className="h-4 w-4" />
              <span>Resources ({currentLesson.resources?.length ?? 1})</span>
            </button>

            <button
              onClick={() => setActiveTab("qa")}
              className={cn(
                "flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                activeTab === "qa"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <MessageSquare className="h-4 w-4" />
              <span>Q&A ({questions.length})</span>
            </button>
          </div>

          {/* Tab 1: Overview */}
          {activeTab === "overview" && (
            <div className="p-6 space-y-4">
              <div>
                <h1 className="text-xl font-bold tracking-tight">{currentLesson.title}</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Part of {course.title} &bull; Taught by {course.instructor?.name}
                </p>
              </div>

              <div className="prose prose-sm max-w-none text-muted-foreground space-y-3">
                <p>
                  {currentLesson.description ||
                    "In this lecture, we dissect practical implementation strategies and actionable tactics directly applicable to client work and project execution."}
                </p>
                <div className="bg-surface-muted p-4 rounded-lg border border-border/60">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-2 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    Lecture Takeaways & Action Items
                  </h4>
                  <ul className="text-xs sm:text-sm space-y-1.5 list-disc list-inside text-muted-foreground">
                    <li>Analyze real client requirements before crafting individual proposals.</li>
                    <li>Avoid boilerplate copy and address the client&apos;s primary bottleneck immediately.</li>
                    <li>Set clear milestones and delivery expectations in PKR or USD equivalent.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Notes */}
          {activeTab === "notes" && (
            <div className="p-6 space-y-6">
              <form onSubmit={handleAddNote} className="space-y-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Add note at current timestamp ({formatTimestamp(currentTime)}):</span>
                  <button
                    type="button"
                    onClick={() => setNewNoteContent((c) => c + ` [${formatTimestamp(currentTime)}] `)}
                    className="text-primary hover:underline"
                  >
                    Insert timestamp tag
                  </button>
                </div>
                <textarea
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  placeholder="Type your notes here... (e.g., Note down important formulas, links, or advice)"
                  rows={3}
                  className="w-full text-sm rounded-lg border border-input bg-background p-3 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!newNoteContent.trim()}
                    className="px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
                  >
                    Save Note
                  </button>
                </div>
              </form>

              <div className="space-y-3 pt-4 border-t border-border">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Saved Notes for this Lecture
                </h3>

                {notes.length === 0 ? (
                  <p className="text-xs text-muted-foreground py-4 text-center">
                    No notes saved for this lesson yet. Write your thoughts above!
                  </p>
                ) : (
                  <div className="space-y-3">
                    {notes.map((note) => (
                      <div
                        key={note.id}
                        className="p-3.5 rounded-lg border border-border bg-background flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          {note.timestampSeconds !== undefined && (
                            <button
                              onClick={() => setCurrentTime(note.timestampSeconds ?? 0)}
                              className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-primary bg-primary/10 px-2 py-0.5 rounded hover:bg-primary/20 transition-colors"
                            >
                              <Clock className="h-3 w-3" />
                              {formatTimestamp(note.timestampSeconds)}
                            </button>
                          )}
                          <p className="text-xs sm:text-sm text-foreground whitespace-pre-wrap">
                            {note.content}
                          </p>
                          <span className="text-[10px] text-muted-foreground block">
                            {new Date(note.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="p-1 text-muted-foreground hover:text-red-500 rounded transition-colors"
                          title="Delete note"
                          aria-label="Delete note"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 3: Mobile Curriculum (only shown on small screens) */}
          {activeTab === "curriculum" && (
            <div className="p-4 lg:hidden space-y-4">
              <h3 className="text-sm font-semibold">Course Curriculum</h3>
              <div className="space-y-3">
                {course.sections.map((section, sIdx) => (
                  <div key={section.id} className="border border-border rounded-lg overflow-hidden">
                    <div className="bg-surface-muted px-3 py-2 text-xs font-bold text-muted-foreground uppercase">
                      Section {sIdx + 1}: {section.title}
                    </div>
                    <div className="divide-y divide-border">
                      {section.lessons.map((lesson) => {
                        const isCurrent = lesson.id === currentLesson.id;
                        return (
                          <Link
                            key={lesson.id}
                            href={`/student/learn/${course.id}/${lesson.id}`}
                            className={cn(
                              "flex items-center justify-between p-3 text-xs transition-colors",
                              isCurrent
                                ? "bg-primary/10 text-primary font-semibold"
                                : "hover:bg-surface-muted text-foreground"
                            )}
                          >
                            <span className="truncate pr-2">{lesson.title}</span>
                            <span className="shrink-0 text-[10px] text-muted-foreground">
                              {formatDuration(lesson.duration)}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Resources */}
          {activeTab === "resources" && (
            <div className="p-6 space-y-4">
              <h3 className="text-sm font-semibold">Downloadable Lesson Resources</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3.5 rounded-lg border border-border bg-background">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <FileDown className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-medium">
                        {currentLesson.title} — Lecture Slides & Notes.pdf
                      </p>
                      <span className="text-[10px] text-muted-foreground">PDF Document &bull; 4.2 MB</span>
                    </div>
                  </div>
                  <button
                    onClick={() => alert("Sample resource download initialized.")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-input hover:bg-surface-muted transition-colors"
                  >
                    Download
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-lg border border-border bg-background">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <ExternalLink className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-medium">Project Template Checklist</p>
                      <span className="text-[10px] text-muted-foreground">Google Sheet / Notion Template</span>
                    </div>
                  </div>
                  <button
                    onClick={() => alert("Sample external resource link opened.")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-input hover:bg-surface-muted transition-colors"
                  >
                    Open
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab 5: Q&A */}
          {activeTab === "qa" && (
            <div className="p-6 space-y-6">
              <form onSubmit={handleAddQuestion} className="space-y-3">
                <textarea
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  placeholder="Ask a question about this lecture..."
                  rows={2}
                  className="w-full text-sm rounded-lg border border-input bg-background p-3 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!newQuestionText.trim()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Submit Question
                  </button>
                </div>
              </form>

              <div className="space-y-4 pt-4 border-t border-border">
                {questions.map((q) => (
                  <div key={q.id} className="space-y-3 p-4 rounded-lg border border-border bg-background">
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-surface-muted text-foreground flex items-center justify-center text-xs font-bold shrink-0">
                        {q.avatar}
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold">{q.author}</span>
                          <span className="text-[10px] text-muted-foreground">{q.time}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-foreground">{q.text}</p>
                      </div>
                    </div>

                    {q.answer && (
                      <div className="ml-8 pl-4 border-l-2 border-primary/40 space-y-1 bg-surface-muted/50 p-3 rounded-r-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-primary flex items-center gap-1">
                            {q.answer.author}
                            <Badge variant="secondary" className="text-[9px] px-1 py-0 h-4">
                              Instructor
                            </Badge>
                          </span>
                          <span className="text-[10px] text-muted-foreground">{q.answer.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{q.answer.text}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Desktop Curriculum Panel */}
      <div className="hidden lg:flex lg:w-80 xl:w-96 flex-col shrink-0 space-y-4">
        <div className="bg-surface rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold">Course Progress</h3>
            <span className="text-xs font-bold text-primary">{progressPercentage}%</span>
          </div>
          <div className="h-2 w-full bg-surface-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-[11px] text-muted-foreground mt-2">
            {course.sections.reduce((acc, s) => acc + s.lessons.length, 0)} total lectures across {course.sections.length} modules.
          </p>
        </div>

        <div className="bg-surface rounded-xl border border-border flex-1 flex flex-col overflow-hidden max-h-[calc(100vh-14rem)]">
          <div className="p-4 border-b border-border">
            <h3 className="text-sm font-semibold">Curriculum</h3>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-border">
            {course.sections.map((section, sIdx) => (
              <div key={section.id} className="space-y-1">
                <div className="bg-surface-muted/60 px-4 py-2.5 flex items-center justify-between">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Section {sIdx + 1}: {section.title}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {section.lessons.length} lessons
                  </span>
                </div>

                <div className="divide-y divide-border/40">
                  {section.lessons.map((lesson) => {
                    const isCurrent = lesson.id === currentLesson.id;
                    return (
                      <Link
                        key={lesson.id}
                        href={`/student/learn/${course.id}/${lesson.id}`}
                        className={cn(
                          "flex items-center justify-between px-4 py-3 text-xs transition-colors group",
                          isCurrent
                            ? "bg-primary/10 text-primary font-semibold border-l-4 border-primary"
                            : "hover:bg-surface-muted text-foreground"
                        )}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          {isCurrent ? (
                            <Play className="h-3.5 w-3.5 text-primary shrink-0 fill-primary" />
                          ) : (
                            <Circle className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                          )}
                          <span className="truncate">{lesson.title}</span>
                        </div>
                        <span className="text-[10px] text-muted-foreground shrink-0 ml-2">
                          {formatDuration(lesson.duration)}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
