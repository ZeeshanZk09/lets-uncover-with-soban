import type { Notification } from "@/types";

export const NOTIFICATIONS: Notification[] = [
  {
    id: "ntf-1",
    userId: "std-1",
    title: "New lesson available",
    message: "A new lesson 'Direct Outreach That Works' is available in Client Hunting Methodology.",
    type: "info",
    read: false,
    link: "/student/learn/crs-1/les-4-1",
    createdAt: "2024-11-10T09:00:00",
  },
  {
    id: "ntf-2",
    userId: "std-1",
    title: "Assignment graded",
    message: "Your 'Portfolio That Sells' assignment has been graded. Score: 9/10.",
    type: "success",
    read: false,
    link: "/student/assignments/asn-1",
    createdAt: "2024-03-10T10:00:00",
  },
  {
    id: "ntf-3",
    userId: "std-1",
    title: "Quiz result released",
    message: "You passed 'Client Hunting Final Assessment' with 80%.",
    type: "success",
    read: true,
    link: "/student/quizzes/quiz-1",
    createdAt: "2024-02-20T10:20:00",
  },
  {
    id: "ntf-4",
    userId: "std-2",
    title: "Payment received",
    message: "Your payment for Google Ads Mastery has been verified and access granted.",
    type: "success",
    read: true,
    link: "/student/courses",
    createdAt: "2024-02-18T10:10:00",
  },
  {
    id: "ntf-5",
    userId: "std-3",
    title: "Assignment needs revision",
    message: "Your 'YouTube Thumbnail & Title Set' assignment was returned for revision.",
    type: "warning",
    read: false,
    link: "/student/assignments/asn-3",
    createdAt: "2024-07-01T14:00:00",
  },
  {
    id: "ntf-6",
    userId: "std-4",
    title: "Certificate issued",
    message: "You earned a certificate for Shopify Website Creation.",
    type: "success",
    read: false,
    link: "/student/certificates",
    createdAt: "2024-09-02T11:30:00",
  },
  {
    id: "ntf-7",
    userId: "std-5",
    title: "Course completed",
    message: "Congratulations! You completed Digital Products Business.",
    type: "success",
    read: true,
    link: "/student/certificates",
    createdAt: "2024-07-12T15:00:00",
  },
  {
    id: "ntf-8",
    userId: "std-1",
    title: "Platform announcement",
    message: "New course 'AI and Automation for Productivity' is now available.",
    type: "info",
    read: false,
    link: "/course/ai-and-automation-for-productivity",
    createdAt: "2024-06-15T09:00:00",
  },
];

export function getNotificationsForUser(userId: string) {
  return NOTIFICATIONS.filter((n) => n.userId === userId).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function getUnreadCount(userId: string) {
  return NOTIFICATIONS.filter((n) => n.userId === userId && !n.read).length;
}

export function getUnreadNotificationsForUser(userId: string) {
  return NOTIFICATIONS.filter((n) => n.userId === userId && !n.read);
}
