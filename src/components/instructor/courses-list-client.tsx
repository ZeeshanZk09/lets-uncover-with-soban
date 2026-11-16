"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Plus,
  BookOpen,
  Users,
  Star,
  Edit,
  Layers,
  GraduationCap,
  Eye,
  MoreVertical,
  Clock,
} from "lucide-react";
import type { Course } from "@/types";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface CoursesListClientProps {
  initialCourses: Course[];
}

export function CoursesListClient({ initialCourses }: Readonly<CoursesListClientProps>) {
  const [courses] = useState<Course[]>(initialCourses);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");

  const filtered = courses.filter((c) => {
    const matchesSearch =
      search === "" ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.category?.name.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "published" && c.status === "published") ||
      (statusFilter === "draft" && c.status !== "published");

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface p-4 rounded-xl border border-border">
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search your courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setStatusFilter("all")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors",
                statusFilter === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-muted text-muted-foreground hover:text-foreground"
              )}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter("published")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors",
                statusFilter === "published"
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-muted text-muted-foreground hover:text-foreground"
              )}
            >
              Published
            </button>
            <button
              onClick={() => setStatusFilter("draft")}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors",
                statusFilter === "draft"
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-muted text-muted-foreground hover:text-foreground"
              )}
            >
              Drafts
            </button>
          </div>
        </div>

        <Link
          href="/instructor/courses/new"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>Create New Course</span>
        </Link>
      </div>

      {/* Courses Grid / Table */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-12 text-center space-y-3">
          <BookOpen className="h-10 w-10 mx-auto text-muted-foreground/60" />
          <h3 className="text-sm font-semibold">No courses found</h3>
          <p className="text-xs text-muted-foreground">
            Try adjusting your search criteria or create a new course.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((course) => {
            const isPublished = course.status === "published";
            return (
              <div
                key={course.id}
                className="bg-surface rounded-xl border border-border p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 hover:border-primary/40 transition-colors shadow-sm"
              >
                <div className="flex items-start sm:items-center gap-4 flex-1">
                  <div className="relative h-20 w-32 rounded-lg overflow-hidden border border-border bg-surface-muted shrink-0">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover"
                      sizes="128px"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Badge variant={isPublished ? "secondary" : "outline"} className="text-[10px]">
                        {course.status.toUpperCase()}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {course.category?.name}
                      </span>
                      <span className="text-xs text-muted-foreground">&bull;</span>
                      <span className="text-xs text-muted-foreground">{course.level}</span>
                    </div>

                    <h3 className="text-base font-bold text-foreground">
                      <Link
                        href={`/instructor/courses/${course.id}`}
                        className="hover:text-primary transition-colors"
                      >
                        {course.title}
                      </Link>
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground pt-0.5">
                      <span className="flex items-center gap-1 font-semibold text-foreground">
                        {formatPrice(course.salePrice ?? course.price)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-primary" />
                        {course.studentCount} Students
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                        {course.rating.toFixed(1)} ({course.reviewCount})
                      </span>
                      <span className="flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5 text-primary" />
                        {course.sections.length} Sections ({course.lessonCount} Lessons)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Course Management Actions */}
                <div className="flex flex-wrap items-center gap-2 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-border">
                  <Link
                    href={`/instructor/courses/${course.id}/curriculum`}
                    className="flex-1 md:flex-initial px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center justify-center gap-1.5 text-foreground"
                    title="Edit lessons and sections"
                  >
                    <Layers className="h-3.5 w-3.5 text-primary" />
                    <span>Curriculum</span>
                  </Link>

                  <Link
                    href={`/instructor/courses/${course.id}/students`}
                    className="flex-1 md:flex-initial px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center justify-center gap-1.5 text-foreground"
                    title="View enrolled students"
                  >
                    <GraduationCap className="h-3.5 w-3.5 text-primary" />
                    <span>Students</span>
                  </Link>

                  <Link
                    href={`/instructor/courses/${course.id}/edit`}
                    className="flex-1 md:flex-initial px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center justify-center gap-1.5 text-foreground"
                    title="Edit course settings & pricing"
                  >
                    <Edit className="h-3.5 w-3.5 text-primary" />
                    <span>Edit</span>
                  </Link>

                  <Link
                    href={`/course/${course.slug}`}
                    target="_blank"
                    className="p-1.5 rounded-lg border border-border hover:bg-surface-muted transition-colors text-muted-foreground hover:text-foreground"
                    title="View public sales page"
                  >
                    <Eye className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
