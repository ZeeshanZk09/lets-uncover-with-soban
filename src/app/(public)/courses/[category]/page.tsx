import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getCategoryBySlug,
  getCoursesByCategory,
  CATEGORIES,
} from "@/lib/mock-data";
import { CourseCard } from "@/components/shared/course-card";

export async function generateStaticParams() {
  return CATEGORIES.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) return { title: "Category not found" };
  return {
    title: `${category.name} Courses — Lets Uncover`,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: Readonly<{
  params: Promise<{ category: string }>;
}>) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const courses = getCoursesByCategory(categorySlug);

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="mx-1">/</span>
            <Link href="/courses" className="hover:text-primary transition-colors">
              Courses
            </Link>
            <span className="mx-1">/</span>
            <span className="text-foreground font-medium">{category.name}</span>
          </nav>
          <h1 className="text-3xl font-bold tracking-tight">{category.name}</h1>
          <p className="mt-3 text-muted-foreground">{category.description}</p>
          <p className="text-sm text-muted-foreground mt-1">
            {courses.length} course{courses.length === 1 ? "" : "s"} available
          </p>
        </div>

        {courses.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center rounded-xl border border-dashed border-input bg-surface/50">
            <span className="text-muted-foreground text-sm font-medium">
              No courses in this category yet.
            </span>
            <Link
              href="/courses"
              className="mt-4 text-xs font-semibold text-primary hover:underline"
            >
              Browse all courses &rarr;
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
