"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  Plus,
  Trash2,
  Clock,
  ExternalLink,
  Edit2,
  Check,
  X,
  FileText,
} from "lucide-react";
import type { StudentNote } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StudentNotesClientProps {
  initialNotes: StudentNote[];
  enrolledCourses: { id: string; title: string }[];
}

export function StudentNotesClient({
  initialNotes,
  enrolledCourses,
}: Readonly<StudentNotesClientProps>) {
  const [notes, setNotes] = useState<StudentNote[]>(initialNotes);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourseId, setSelectedCourseId] = useState<string>("all");
  const [isAddingNote, setIsAddingNote] = useState(false);

  // New Note state
  const [newCourseId, setNewCourseId] = useState(enrolledCourses[0]?.id ?? "crs-1");
  const [newLessonTitle, setNewLessonTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  // Edit state
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");

  const formatTimestamp = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    const chosenCourse = enrolledCourses.find((c) => c.id === newCourseId);

    const newNote: StudentNote = {
      id: `note-${Date.now()}`,
      studentId: "std-1",
      courseId: newCourseId,
      lessonId: "les-general",
      courseTitle: chosenCourse?.title ?? "Course Note",
      lessonTitle: newLessonTitle.trim() || "Lecture Notes",
      content: newContent.trim(),
      timestampSeconds: undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setNotes([newNote, ...notes]);
    setNewContent("");
    setNewLessonTitle("");
    setIsAddingNote(false);
  };

  const handleDelete = (id: string) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const handleStartEdit = (note: StudentNote) => {
    setEditingNoteId(note.id);
    setEditContent(note.content);
  };

  const handleSaveEdit = (id: string) => {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, content: editContent.trim(), updatedAt: new Date().toISOString() } : n
      )
    );
    setEditingNoteId(null);
  };

  const filteredNotes = notes.filter((n) => {
    const matchesCourse = selectedCourseId === "all" || n.courseId === selectedCourseId;
    const matchesSearch =
      searchQuery === "" ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.lessonTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.courseTitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCourse && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Search & Actions Bar */}
      <div className="bg-surface rounded-xl border border-border p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search notes by keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <select
            value={selectedCourseId}
            onChange={(e) => setSelectedCourseId(e.target.value)}
            className="text-xs sm:text-sm px-3 py-2 rounded-lg border border-input bg-background focus:outline-none"
          >
            <option value="all">All Courses ({notes.length})</option>
            {enrolledCourses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setIsAddingNote(!isAddingNote)}
          className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5"
        >
          <Plus className="h-4 w-4" />
          <span>New Note</span>
        </button>
      </div>

      {/* Add New Note Drawer / Form */}
      {isAddingNote && (
        <form
          onSubmit={handleCreateNote}
          className="bg-surface rounded-xl border border-primary/30 p-5 space-y-4 shadow-sm animate-in fade-in"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">Add New Study Note</h3>
            <button
              type="button"
              onClick={() => setIsAddingNote(false)}
              className="text-muted-foreground hover:text-foreground p-1"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Select Course</label>
              <select
                value={newCourseId}
                onChange={(e) => setNewCourseId(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
              >
                {enrolledCourses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-foreground">Lesson or Topic Title</label>
              <input
                type="text"
                placeholder="e.g., Client Outreach Checklist"
                value={newLessonTitle}
                onChange={(e) => setNewLessonTitle(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-foreground">Note Content</label>
            <textarea
              rows={3}
              placeholder="Record actionable concepts, key rules, and personal takeaways..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              className="w-full text-xs sm:text-sm p-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAddingNote(false)}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-border hover:bg-surface-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!newContent.trim()}
              className="px-5 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              Save Note
            </button>
          </div>
        </form>
      )}

      {/* Notes List */}
      {filteredNotes.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
          <FileText className="h-10 w-10 mx-auto text-muted-foreground/60" />
          <h3 className="text-sm font-semibold">No notes match your filter</h3>
          <p className="text-xs text-muted-foreground">
            Try adjusting your search query or add a new study note.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredNotes.map((note) => {
            const isEditing = editingNoteId === note.id;

            return (
              <div
                key={note.id}
                className="bg-surface rounded-xl border border-border p-5 space-y-3 flex flex-col justify-between hover:border-primary/40 transition-colors shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[10px] truncate max-w-[220px]">
                      {note.courseTitle}
                    </Badge>
                    <div className="flex items-center gap-1">
                      {note.timestampSeconds !== undefined && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                          <Clock className="h-3 w-3" />
                          {formatTimestamp(note.timestampSeconds)}
                        </span>
                      )}
                      <button
                        onClick={() => handleStartEdit(note)}
                        className="p-1 text-muted-foreground hover:text-foreground rounded"
                        title="Edit note"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(note.id)}
                        className="p-1 text-muted-foreground hover:text-red-500 rounded"
                        title="Delete note"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-foreground">{note.lessonTitle}</h3>

                  {isEditing ? (
                    <div className="space-y-2 pt-1">
                      <textarea
                        rows={3}
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-primary bg-background focus:outline-none"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingNoteId(null)}
                          className="px-3 py-1 text-xs rounded border border-border"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveEdit(note.id)}
                          className="px-3 py-1 text-xs font-semibold rounded bg-primary text-primary-foreground"
                        >
                          Update
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs sm:text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
                      {note.content}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Saved on {new Date(note.createdAt).toLocaleDateString()}</span>
                  {note.lessonId !== "les-general" && (
                    <Link
                      href={`/student/learn/${note.courseId}/${note.lessonId}`}
                      className="text-primary hover:underline inline-flex items-center gap-1 font-medium"
                    >
                      Open Lesson <ExternalLink className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
