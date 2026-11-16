import type { InstructorApplication } from "@/types";

export const INSTRUCTOR_APPLICATIONS: InstructorApplication[] = [
  {
    id: "app-1",
    applicantName: "Bilal Ahmed",
    applicantEmail: "bilal.ahmed@example.com",
    expertise: "WordPress Development",
    experience: "3 years building WordPress sites for local businesses.",
    portfolio: "https://bilalexamples.com",
    status: "pending",
    submittedAt: "2024-10-25T09:00:00",
  },
  {
    id: "app-2",
    applicantName: "Hina Shah",
    applicantEmail: "hina.shah@example.com",
    expertise: "UI/UX Design",
    experience: "2 years designing mobile apps and web interfaces in Figma.",
    portfolio: "https://hinadesign.com",
    status: "approved",
    submittedAt: "2024-09-10T11:00:00",
    reviewedAt: "2024-09-12T10:00:00",
    reviewerNotes: "Strong portfolio. Approved for design courses.",
  },
  {
    id: "app-3",
    applicantName: "Imran Khan",
    applicantEmail: "imran.khan@example.com",
    expertise: "Video Editing",
    experience: "1 year editing YouTube and social media videos.",
    status: "rejected",
    submittedAt: "2024-08-05T14:00:00",
    reviewedAt: "2024-08-08T16:30:00",
    reviewerNotes: "Insufficient portfolio samples. Reapply with more work.",
  },
  {
    id: "app-4",
    applicantName: "Sana Malik",
    applicantEmail: "sana.malik@example.com",
    expertise: "Digital Marketing",
    experience: "4 years managing SEO and social media for e-commerce brands.",
    portfolio: "https://sanamarketing.com",
    status: "pending",
    submittedAt: "2024-11-01T10:00:00",
  },
];

export function getApplicationById(id: string) {
  return INSTRUCTOR_APPLICATIONS.find((a) => a.id === id) ?? null;
}
