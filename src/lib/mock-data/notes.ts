import type { StudentNote } from "@/types";

export const STUDENT_NOTES: StudentNote[] = [
  {
    id: "note-1",
    studentId: "std-1",
    courseId: "crs-1",
    lessonId: "les-1-1",
    courseTitle: "Client Hunting Methodology",
    lessonTitle: "Welcome & How to Use This Course",
    content: "Key takeaway: Focus on positioning and specialized niche instead of pitching generic services. 80/20 rule applies to client outreach.",
    timestampSeconds: 145,
    createdAt: "2024-02-16T14:30:00Z",
    updatedAt: "2024-02-16T14:30:00Z",
  },
  {
    id: "note-2",
    studentId: "std-1",
    courseId: "crs-1",
    lessonId: "les-1-2",
    courseTitle: "Client Hunting Methodology",
    lessonTitle: "Mindset & Positioning",
    content: "Remember Soban's advice on client qualification: Ask about budget and timeline in the discovery phase before writing full proposals.",
    timestampSeconds: 320,
    createdAt: "2024-02-18T10:15:00Z",
    updatedAt: "2024-02-18T10:15:00Z",
  },
  {
    id: "note-3",
    studentId: "std-1",
    courseId: "crs-2",
    lessonId: "les-2-1",
    courseTitle: "Google Ads Mastery",
    lessonTitle: "Introduction to Google Ads",
    content: "Keyword match types: Exact match [brackets], Phrase match \"quotes\", Broad match (no punctuation). Use negative keywords aggressively.",
    timestampSeconds: 210,
    createdAt: "2024-02-22T16:45:00Z",
    updatedAt: "2024-02-22T16:45:00Z",
  },
];

export function getNotesForStudent(studentId: string): StudentNote[] {
  return STUDENT_NOTES.filter((n) => n.studentId === studentId);
}

export function getNotesForLesson(studentId: string, lessonId: string): StudentNote[] {
  return STUDENT_NOTES.filter((n) => n.studentId === studentId && n.lessonId === lessonId);
}

export function getNotesForCourse(studentId: string, courseId: string): StudentNote[] {
  return STUDENT_NOTES.filter((n) => n.studentId === studentId && n.courseId === courseId);
}
