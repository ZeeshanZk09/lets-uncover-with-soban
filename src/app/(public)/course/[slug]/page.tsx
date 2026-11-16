import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Star, Play, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CourseEnrollCard } from "@/components/shared/course-enroll-card";
import { getCourseBySlug, getReviewsForCourse, getAverageRating, COURSES } from "@/lib/mock-data";

export async function generateStaticParams() {
  return COURSES.filter((c) => c.status === "published").map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Course not found" };
  return {
    title: `${course.title} — Lets Uncover`,
    description: course.shortDescription,
  };
}

export default async function CourseDetailPage({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const reviews = getReviewsForCourse(course.id);
  const avgRating = getAverageRating(course.id);

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span className="mx-1">/</span>
          <Link href="/courses" className="hover:text-primary transition-colors">
            Courses
          </Link>
          <span className="mx-1">/</span>
          <span className="text-foreground font-medium truncate">{course.title}</span>
        </nav>

        <div className="lg:grid lg:grid-cols-12 gap-12">
          {/* Main content */}
          <div className="lg:col-span-8 space-y-10">
            <div className="relative aspect-video rounded-2xl border border-input bg-surface overflow-hidden shadow-sm">
              <Image
                src={course.image}
                alt={course.title}
                className="h-full w-full object-cover"
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                priority
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <button
                  type="button"
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 hover:bg-white text-primary transition-all shadow-lg transform hover:scale-105"
                  aria-label="Play course overview preview video"
                >
                  <Play className="h-6 w-6 ml-0.5 fill-current" />
                </button>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="secondary">{course.category?.name ?? "General"}</Badge>
                <Badge variant="outline">{course.level}</Badge>
                <Badge variant="outline">{course.language}</Badge>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{course.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {course.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm border-y border-border py-4">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                    {course.instructor?.name.charAt(0) ?? "L"}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Taught by</p>
                    <Link
                      href={course.instructor ? `/instructors/${course.instructor.slug}` : "#"}
                      className="font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {course.instructor?.name}
                    </Link>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 pl-4 border-l border-border">
                  <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
                  <span className="font-bold">{avgRating.toFixed(1)}</span>
                  <span className="text-muted-foreground">({course.reviewCount} reviews)</span>
                </div>

                <div className="pl-4 border-l border-border">
                  <p className="text-xs text-muted-foreground">Enrolled Learners</p>
                  <p className="font-semibold text-foreground">
                    {course.studentCount.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <section>
              <h2 className="text-xl font-bold mb-4">About this course</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{course.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4 rounded-xl border border-border p-5 bg-surface/50">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    What you&apos;ll learn
                  </h3>
                  <ul className="space-y-2.5 text-sm text-foreground">
                    {course.learningOutcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2">
                        <Check className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4 rounded-xl border border-border p-5 bg-surface/50">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Requirements
                  </h3>
                  <ul className="space-y-2.5 text-sm text-muted-foreground">
                    {course.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2">
                        <span className="h-4 w-4 shrink-0 mt-0.5 text-primary">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Curriculum */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Course Curriculum</h2>
                <span className="text-xs text-muted-foreground">
                  {course.sectionCount} modules • {course.lessonCount} lectures
                </span>
              </div>
              <div className="space-y-3">
                {course.sections.map((section, idx) => (
                  <div
                    key={section.id}
                    className="rounded-xl border border-border bg-surface overflow-hidden"
                  >
                    <div className="p-4 bg-surface-muted/50 font-semibold text-sm flex items-center justify-between">
                      <span>
                        Module {idx + 1}: {section.title}
                      </span>
                      <span className="text-xs text-muted-foreground font-normal">
                        {section.lessons.length} lessons
                      </span>
                    </div>
                    <div className="divide-y divide-border">
                      {section.lessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          className="p-3.5 flex items-center justify-between text-sm hover:bg-surface-muted/30 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-muted-foreground w-5 text-center">
                              {lesson.order}
                            </span>
                            <span className="font-medium text-foreground">{lesson.title}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            {lesson.isPreview && (
                              <span className="text-[10px] font-semibold text-primary uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10">
                                Free Preview
                              </span>
                            )}
                            <span className="text-xs text-muted-foreground">
                              {lesson.duration}m
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Instructor Profile */}
            {course.instructor && (
              <section className="rounded-2xl border border-border p-6 bg-surface">
                <h2 className="text-xl font-bold mb-4">Instructor Profile</h2>
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl shrink-0">
                    {course.instructor.name.charAt(0)}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg text-foreground">
                      <Link
                        href={`/instructors/${course.instructor.slug}`}
                        className="hover:text-primary transition-colors"
                      >
                        {course.instructor.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-primary font-medium">{course.instructor.headline}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {course.instructor.bio}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Reviews */}
            <section>
              <h2 className="text-xl font-bold mb-6">Student Reviews ({reviews.length})</h2>
              {reviews.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="rounded-xl border border-border p-5 bg-surface space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-foreground">
                          {review.studentName}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" />
                          <span className="text-xs font-bold">{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs font-medium text-foreground">{review.title}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No student reviews published yet.</p>
              )}
            </section>
          </div>

          {/* Sticky sidebar */}
          <div className="lg:col-span-4 mt-8 lg:mt-0">
            <CourseEnrollCard course={course} />
          </div>
        </div>
      </div>
    </div>
  );
}
