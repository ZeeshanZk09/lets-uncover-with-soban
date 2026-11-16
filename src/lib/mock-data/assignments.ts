import type { Assignment, AssignmentSubmission } from "@/types";

export const ASSIGNMENTS: Assignment[] = [
  {
    id: "asn-1",
    courseId: "crs-1",
    lessonId: "les-2-3",
    title: "Portfolio That Sells",
    instructions:
      "Create a one-page portfolio showcasing 2–3 relevant work samples. Include a short intro, your niche, and contact information. Submit a link or PDF.",
    dueDate: "2024-03-10",
    points: 10,
    submissionType: "both",
  },
  {
    id: "asn-2",
    courseId: "crs-4",
    lessonId: "les-4-7",
    title: "Thumbnail Design Project",
    instructions:
      "Design three thumbnails for a hypothetical YouTube video about freelancing. Use high contrast, readable text, and a clear focal point. Export as PNG/JPG.",
    dueDate: "2024-05-20",
    points: 15,
    submissionType: "file",
  },
  {
    id: "asn-3",
    courseId: "crs-7",
    lessonId: "les-7-6",
    title: "YouTube Thumbnail & Title Set",
    instructions:
      "Produce three thumbnail concepts and corresponding titles for a YouTube niche of your choice. Explain why each would perform.",
    dueDate: "2024-07-01",
    points: 12,
    submissionType: "text",
  },
  {
    id: "asn-4",
    courseId: "crs-10",
    lessonId: "les-10-8",
    title: "SEO Content Audit",
    instructions:
      "Audit one existing article or blog post. Identify keyword opportunities, heading structure improvements, and internal linking suggestions. Submit your findings.",
    dueDate: "2024-08-15",
    points: 10,
    submissionType: "text",
  },
  {
    id: "asn-5",
    courseId: "crs-11",
    lessonId: "les-11-8",
    title: "AI Workflow Capstone",
    instructions:
      "Document an end-to-end AI-assisted workflow for a recurring work task. Include prompts used, tools, and time saved.",
    dueDate: "2024-12-10",
    points: 20,
    submissionType: "both",
  },
];

export const ASSIGNMENT_SUBMISSIONS: AssignmentSubmission[] = [
  {
    id: "sub-1",
    assignmentId: "asn-1",
    studentId: "std-1",
    submissionText: "https://behance.net/ahmed-portfolio",
    submittedAt: "2024-03-08T16:30:00",
    status: "graded",
    grade: 9,
    feedback: "Strong samples. Add a clear call to action on the contact section.",
    gradedAt: "2024-03-10T10:00:00",
  },
  {
    id: "sub-2",
    assignmentId: "asn-2",
    studentId: "std-4",
    submissionText: undefined,
    submittedAt: "2024-05-18T11:00:00",
    status: "submitted",
    grade: undefined,
    feedback: undefined,
    gradedAt: undefined,
  },
  {
    id: "sub-3",
    assignmentId: "asn-3",
    studentId: "std-3",
    submissionText:
      "Chosen niche: Freelancing tips. Thumbnails focus on bold text + face expression. Titles use curiosity gaps.",
    submittedAt: "2024-06-28T09:45:00",
    status: "returned",
    grade: undefined,
    feedback: "Good concept. Try adding numbers to titles for higher CTR. Resubmit.",
    gradedAt: "2024-07-01T14:00:00",
  },
];

export function getAssignmentById(id: string) {
  return ASSIGNMENTS.find((a) => a.id === id) ?? null;
}

export function getAssignmentsForCourse(courseId: string) {
  return ASSIGNMENTS.filter((a) => a.courseId === courseId);
}

export function getSubmissionsForAssignment(assignmentId: string) {
  return ASSIGNMENT_SUBMISSIONS.filter((s) => s.assignmentId === assignmentId);
}

export function getSubmissionById(id: string) {
  return ASSIGNMENT_SUBMISSIONS.find((s) => s.id === id) ?? null;
}

export function getSubmissionForStudent(assignmentId: string, studentId: string) {
  return (
    ASSIGNMENT_SUBMISSIONS.find(
      (s) => s.assignmentId === assignmentId && s.studentId === studentId,
    ) ?? null
  );
}
