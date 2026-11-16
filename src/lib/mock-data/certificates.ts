import type { Certificate } from "@/types";
import { getCourseById } from "./courses";

export const CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    studentId: "std-1",
    courseId: "crs-6",
    certificateNumber: "LU-CERT-2024-001",
    issuedAt: "2024-09-22",
  },
  {
    id: "cert-2",
    studentId: "std-2",
    courseId: "crs-3",
    certificateNumber: "LU-CERT-2024-002",
    issuedAt: "2024-08-16",
  },
  {
    id: "cert-3",
    studentId: "std-4",
    courseId: "crs-8",
    certificateNumber: "LU-CERT-2024-003",
    issuedAt: "2024-09-02",
  },
  {
    id: "cert-4",
    studentId: "std-5",
    courseId: "crs-5",
    certificateNumber: "LU-CERT-2024-004",
    issuedAt: "2024-07-12",
  },
];

export function getCertificateById(id: string) {
  return CERTIFICATES.find((c) => c.id === id) ?? null;
}

export function getCertificatesForStudent(studentId: string) {
  return CERTIFICATES.filter((c) => c.studentId === studentId).map((cert) => {
    const course = getCourseById(cert.courseId);
    return { ...cert, course };
  });
}

export function getCertificateByStudentAndCourse(studentId: string, courseId: string) {
  return (
    CERTIFICATES.find(
      (c) => c.studentId === studentId && c.courseId === courseId,
    ) ?? null
  );
}
