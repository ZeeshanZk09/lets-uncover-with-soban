import type { User, Enrollment, Course } from "@/types";
import { COURSES, getCourseById } from "./courses";

export const STUDENTS: User[] = [
  {
    id: "std-1",
    name: "Ahmed Raza",
    email: "ahmed.raza@example.com",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    role: "student",
    status: "active",
    joinedAt: "2024-01-10",
  },
  {
    id: "std-2",
    name: "Fatima Noor",
    email: "fatima.noor@example.com",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    role: "student",
    status: "active",
    joinedAt: "2024-02-15",
  },
  {
    id: "std-3",
    name: "Ali Hassan",
    email: "ali.hassan@example.com",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    role: "student",
    status: "active",
    joinedAt: "2024-03-01",
  },
  {
    id: "std-4",
    name: "Zara Khan",
    email: "zara.khan@example.com",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    role: "student",
    status: "active",
    joinedAt: "2024-03-20",
  },
  {
    id: "std-5",
    name: "Usman Tariq",
    email: "usman.tariq@example.com",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1272a8e396?w=400&q=80",
    role: "student",
    status: "completed",
    joinedAt: "2023-11-05",
  },
  {
    id: "std-6",
    name: "Ayesha Malik",
    email: "aysha.malik@example.com",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    role: "student",
    status: "active",
    joinedAt: "2024-04-10",
  },
  {
    id: "std-7",
    name: "Bilal Ahmed",
    email: "bilal.ahmed@example.com",
    avatar: undefined,
    role: "student",
    status: "active",
    joinedAt: "2024-05-01",
  },
  {
    id: "std-8",
    name: "Hina Shah",
    email: "hina.shah@example.com",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80",
    role: "student",
    status: "active",
    joinedAt: "2024-06-15",
  },
];

export const ENROLLMENTS: Enrollment[] = [
  {
    id: "enr-1",
    studentId: "std-1",
    courseId: "crs-1",
    status: "active",
    enrolledAt: "2024-02-05",
    progress: 58,
    lastAccessedAt: "2024-11-12",
  },
  {
    id: "enr-2",
    studentId: "std-1",
    courseId: "crs-6",
    status: "completed",
    enrolledAt: "2024-03-01",
    progress: 100,
    lastAccessedAt: "2024-09-20",
    certificateId: "cert-1",
  },
  {
    id: "enr-3",
    studentId: "std-1",
    courseId: "crs-10",
    status: "active",
    enrolledAt: "2024-06-01",
    progress: 33,
    lastAccessedAt: "2024-10-05",
  },
  {
    id: "enr-4",
    studentId: "std-2",
    courseId: "crs-2",
    status: "active",
    enrolledAt: "2024-02-18",
    progress: 42,
    lastAccessedAt: "2024-11-10",
  },
  {
    id: "enr-5",
    studentId: "std-2",
    courseId: "crs-3",
    status: "active",
    enrolledAt: "2024-03-10",
    progress: 100,
    lastAccessedAt: "2024-08-15",
    certificateId: "cert-2",
  },
  {
    id: "enr-6",
    studentId: "std-3",
    courseId: "crs-1",
    status: "active",
    enrolledAt: "2024-04-01",
    progress: 17,
    lastAccessedAt: "2024-11-01",
  },
  {
    id: "enr-7",
    studentId: "std-3",
    courseId: "crs-7",
    status: "active",
    enrolledAt: "2024-05-15",
    progress: 64,
    lastAccessedAt: "2024-11-14",
  },
  {
    id: "enr-8",
    studentId: "std-4",
    courseId: "crs-4",
    status: "active",
    enrolledAt: "2024-04-05",
    progress: 91,
    lastAccessedAt: "2024-11-13",
  },
  {
    id: "enr-9",
    studentId: "std-4",
    courseId: "crs-8",
    status: "completed",
    enrolledAt: "2024-03-22",
    progress: 100,
    lastAccessedAt: "2024-09-01",
    certificateId: "cert-3",
  },
  {
    id: "enr-10",
    studentId: "std-5",
    courseId: "crs-5",
    status: "completed",
    enrolledAt: "2023-12-01",
    progress: 100,
    lastAccessedAt: "2024-07-10",
    certificateId: "cert-4",
  },
  {
    id: "enr-11",
    studentId: "std-6",
    courseId: "crs-11",
    status: "active",
    enrolledAt: "2024-07-01",
    progress: 25,
    lastAccessedAt: "2024-10-22",
  },
  {
    id: "enr-12",
    studentId: "std-7",
    courseId: "crs-9",
    status: "active",
    enrolledAt: "2024-06-10",
    progress: 73,
    lastAccessedAt: "2024-11-08",
  },
  {
    id: "enr-13",
    studentId: "std-8",
    courseId: "crs-1",
    status: "active",
    enrolledAt: "2024-08-01",
    progress: 5,
    lastAccessedAt: "2024-08-02",
  },
  {
    id: "enr-14",
    studentId: "std-8",
    courseId: "crs-12",
    status: "active",
    enrolledAt: "2024-08-15",
    progress: 40,
    lastAccessedAt: "2024-10-11",
  },
];

export function getStudentById(id: string) {
  return STUDENTS.find((s) => s.id === id) ?? null;
}

export function getEnrollmentsByStudent(studentId: string) {
  return ENROLLMENTS.filter((e) => e.studentId === studentId);
}

export function getActiveEnrollments(studentId: string) {
  return ENROLLMENTS.filter((e) => e.studentId === studentId && e.status === "active");
}

export function getCompletedEnrollments(studentId: string) {
  return ENROLLMENTS.filter((e) => e.studentId === studentId && e.status === "completed");
}

export function getEnrollmentByStudentAndCourse(studentId: string, courseId: string) {
  return ENROLLMENTS.find(
    (e) => e.studentId === studentId && e.courseId === courseId,
  ) ?? null;
}

export function getEnrollmentWithCourse(studentId: string, courseId: string) {
  const enrollment = getEnrollmentByStudentAndCourse(studentId, courseId);
  if (!enrollment) return null;
  const course = getCourseById(enrollment.courseId);
  return { ...enrollment, course };
}

export function getEnrollmentsByStudentWithCourses(studentId: string): (Enrollment & { course: Course })[] {
  return getEnrollmentsByStudent(studentId)
    .map((e) => {
      const course = getCourseById(e.courseId);
      return course ? { ...e, course } : null;
    })
    .filter((e): e is (Enrollment & { course: Course }) => e !== null);
}
