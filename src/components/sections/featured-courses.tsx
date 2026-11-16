"use client";

import Link from "next/link";
import { CourseCard } from "@/components/shared/course-card";
import { getFeaturedCourses } from "@/lib/mock-data";
import { ROUTES } from "@/lib/constants";

export function FeaturedCourses() {
  const courses = getFeaturedCourses();

  return (
    <section className="py-16 bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold tracking-tight">Featured courses</h2>
          <Link href={ROUTES.public.courses} className="text-sm text-primary font-medium hover:underline">
            View all courses
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
