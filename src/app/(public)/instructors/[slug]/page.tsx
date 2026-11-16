import { notFound } from "next/navigation";
import Image from "next/image";
import { Star } from "lucide-react";
import {
  getInstructorBySlug,
  getCoursesByInstructor,
  INSTRUCTORS,
} from "@/lib/mock-data";
import { CourseCard } from "@/components/shared/course-card";

export async function generateStaticParams() {
  return INSTRUCTORS.map((instructor) => ({
    slug: instructor.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const instructor = getInstructorBySlug(slug);
  if (!instructor) return { title: "Instructor not found" };
  return {
    title: `${instructor.name} — Lets Uncover`,
    description: instructor.headline,
  };
}

export default async function InstructorProfilePage({
  params,
}: Readonly<{
  params: Promise<{ slug: string }>;
}>) {
  const { slug } = await params;
  const instructor = getInstructorBySlug(slug);
  if (!instructor) notFound();

  const courses = getCoursesByInstructor(instructor.id);

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="lg:w-1/3">
            <div className="relative h-48 w-48 rounded-full overflow-hidden border-2 border-input bg-surface mb-6">
              <ImageInstructor src={instructor.avatar ?? undefined} alt={instructor.name} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{instructor.name}</h1>
            <p className="text-lg text-muted-foreground">{instructor.headline}</p>
            <div className="flex items-center gap-2 mt-2">
              <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
              <span className="text-lg font-semibold">{instructor.rating}</span>
              <span className="text-muted-foreground text-sm ml-1">
                ({instructor.reviewCount} reviews)
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8 p-4 rounded-xl border border-input bg-surface-muted">
              <div className="text-center">
                <p className="text-2xl font-bold">{instructor.courseCount}</p>
                <p className="text-xs text-muted-foreground">Courses</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{instructor.studentCount}</p>
                <p className="text-xs text-muted-foreground">Students</p>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Expertise
              </h3>
              <div className="flex flex-wrap gap-2">
                {instructor.expertise.map((topic) => (
                  <span
                    key={topic}
                    className="text-xs px-2 py-1 rounded-md border border-input bg-background text-muted-foreground"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:w-2/3">
            <div className="prose prose-lg text-muted-foreground max-w-none mb-8">
              {instructor.bio}
            </div>
            <h2 className="text-2xl font-bold mb-6">Courses by {instructor.name}</h2>
            {courses.length === 0 ? (
              <p className="text-muted-foreground">No courses yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageInstructor({ src, alt }: Readonly<{ src?: string; alt: string }>) {
  return (
    <Image
      src={src ?? "https://images.unsplash.com/photo-1535713875002-d1d0cf378f37?w=400&q=80"}
      alt={alt}
      className="h-full w-full object-cover"
      fill
      priority
    />
  );
}
