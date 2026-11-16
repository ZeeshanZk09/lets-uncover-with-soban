import type { Metadata } from "next";
import { CoursesFilterClient } from "@/components/courses/courses-filter-client";
import { getAllCategories, filterCourses } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Course Catalog — Lets Uncover",
  description:
    "Browse high-impact courses in Freelancing, Google Ads, YouTube Automation, SEO, and Graphic Design.",
};

export const instant = false;

interface CoursesPageProps {
  searchParams?: Promise<{
    q?: string;
    category?: string;
    level?: string;
  }>;
}

export default async function CoursesPage({ searchParams }: Readonly<CoursesPageProps>) {
  const resolvedParams = (await searchParams) ?? {};
  const categories = getAllCategories();
  const initialResult = filterCourses({
    search: resolvedParams.q,
    category: resolvedParams.category,
    level: resolvedParams.level,
    pageSize: 12,
  });

  return (
    <div className="py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Skill Accelerator
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mt-1">
            Browse All Courses & Certifications
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-2xl">
            Learn directly from Pakistan&apos;s leading practitioners. Practical methodologies,
            hands-on assignments, and verified certificates.
          </p>
        </div>

        <CoursesFilterClient
          initialCourses={initialResult.data}
          initialTotal={initialResult.total}
          categories={categories}
          initialCategory={resolvedParams.category ?? ""}
          initialQuery={resolvedParams.q ?? ""}
        />
      </div>
    </div>
  );
}
