import {
  eq,
  and,
  desc,
  count,
} from "drizzle-orm";
import { db } from "@/db/index";
import {
  enrollments,
  courses,
  type NewEnrollment,
  type Enrollment,
} from "@/db/schema/app";
import { courseRepository } from "./courses.repository";

/**
 * Enrollment repository — enrollment domain data access.
 *
 * ARCHITECTURE.md §10.2 Enrollment:
 * - Student-course relationships
 * - Enrollment status, date, access restrictions
 * - Free, manually assigned, and other business-approved enrollment types
 */

export type EnrollmentWithCourse = Enrollment & {
  course?: { id: number; title: string; slug: string; status: string } | null;
  progress: number;
};

export const enrollmentRepository = {
  async findById(id: number): Promise<EnrollmentWithCourse | null> {
    const [enrollment] = await db
      .select()
      .from(enrollments)
      .where(eq(enrollments.id, id))
      .limit(1);
    if (!enrollment) return null;
    return this.enrich(enrollment);
  },

  async findByStudentAndCourse(
    studentId: number,
    courseId: number
  ): Promise<EnrollmentWithCourse | null> {
    const [enrollment] = await db
      .select()
      .from(enrollments)
      .where(
        and(
          eq(enrollments.studentId, studentId),
          eq(enrollments.courseId, courseId)
        )
      )
      .limit(1);
    if (!enrollment) return null;
    return this.enrich(enrollment);
  },

  async findByStudent(studentId: number): Promise<EnrollmentWithCourse[]> {
    const rows = await db
      .select()
      .from(enrollments)
      .where(eq(enrollments.studentId, studentId))
      .orderBy(desc(enrollments.enrolledAt));
    return Promise.all(rows.map((r) => this.enrich(r)));
  },

  async create(data: NewEnrollment): Promise<Enrollment> {
    const [{ id }] = await db
      .insert(enrollments)
      .values(data)
      .$returningId();
    await courseRepository.incrementStudentCount(data.courseId);
    const [created] = await db
      .select()
      .from(enrollments)
      .where(eq(enrollments.id, id))
      .limit(1);
    if (!created) throw new Error("Failed to create enrollment");
    return created;
  },

  async update(
    id: number,
    data: Partial<Enrollment>
  ): Promise<Enrollment | null> {
    await db.update(enrollments).set(data).where(eq(enrollments.id, id));
    return this.findById(id);
  },

  async delete(id: number): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) return false;
    await db.delete(enrollments).where(eq(enrollments.id, id));
    return true;
  },

  async list({
    page = 1,
    pageSize = 10,
    studentId,
    courseId,
    status,
  }: {
    page?: number;
    pageSize?: number;
    studentId?: number;
    courseId?: number;
    status?: string;
  } = {}): Promise<{ enrollments: EnrollmentWithCourse[]; total: number }> {
    const offset = (page - 1) * pageSize;
    const conditions = [];

    if (studentId) conditions.push(eq(enrollments.studentId, studentId));
    if (courseId) conditions.push(eq(enrollments.courseId, courseId));
    if (status) conditions.push(eq(enrollments.status, status));

    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [{ total }]] = await Promise.all([
      db
        .select()
        .from(enrollments)
        .where(where)
        .orderBy(desc(enrollments.enrolledAt))
        .limit(pageSize)
        .offset(offset),
      db.select({ total: count() }).from(enrollments).where(where),
    ]);

    const enriched = await Promise.all(rows.map((r) => this.enrich(r)));
    return { enrollments: enriched, total: Number(total) };
  },

  async enrich(enrollment: Enrollment): Promise<EnrollmentWithCourse> {
    const [course] = await db
      .select({
        id: courses.id,
        title: courses.title,
        slug: courses.slug,
        status: courses.status,
      })
      .from(courses)
      .where(eq(courses.id, enrollment.courseId))
      .limit(1);

    return {
      ...enrollment,
      course: course
        ? {
            id: course.id,
            title: course.title,
            slug: course.slug,
            status: course.status,
          }
        : null,
      progress: enrollment.progress,
    };
  },
};
