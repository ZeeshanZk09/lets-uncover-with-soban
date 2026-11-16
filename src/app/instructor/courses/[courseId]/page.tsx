import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Users,
  Star,
  Layers,
  Edit,
  GraduationCap,
  Eye,
  Clock,
  ArrowRight,
  TrendingUp,
  DollarSign,
} from "lucide-react";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  getCourseById,
  getReviewsForCourse,
  COURSES,
} from "@/lib/mock-data";

export async function generateStaticParams() {
  return COURSES.map((course) => ({
    courseId: course.id,
  }));
}

import { formatPrice, formatDuration } from "@/lib/formatters";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

interface PageProps {
  params: Promise<{ courseId: string }>;
}

export default async function InstructorCourseOverviewPage({ params }: PageProps) {
  const { courseId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    notFound();
  }

  const reviews = getReviewsForCourse(course.id);
  const price = course.salePrice ?? course.price;
  const estimatedRevenue = course.studentCount * price;

  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle={course.title}
      pageDescription={`Course Performance & Management for ${course.category?.name}`}
      breadcrumbs={[
        { label: "Dashboard", href: "/instructor" },
        { label: "Courses", href: "/instructor/courses" },
        { label: course.title, href: "" },
      ]}
    >
      <div className="space-y-8">
        {/* Course Header Banner */}
        <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start justify-between shadow-sm">
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <div className="relative h-28 w-44 rounded-xl overflow-hidden border border-border bg-surface-muted shrink-0 shadow-sm">
              <Image
                src={course.image}
                alt={course.title}
                fill
                className="object-cover"
                sizes="176px"
              />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={course.status === "published" ? "secondary" : "outline"} className="text-xs">
                  {course.status.toUpperCase()}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {course.level}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {course.category?.name}
                </Badge>
              </div>

              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                {course.title}
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 max-w-2xl">
                {course.description}
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-border">
            <Link
              href={`/instructor/courses/${course.id}/curriculum`}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5 shadow-sm"
            >
              <Layers className="h-4 w-4" />
              <span>Curriculum</span>
            </Link>

            <Link
              href={`/instructor/courses/${course.id}/students`}
              className="px-4 py-2 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1.5 text-foreground"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Enrolled Students</span>
            </Link>

            <Link
              href={`/instructor/courses/${course.id}/edit`}
              className="px-4 py-2 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1.5 text-foreground"
            >
              <Edit className="h-4 w-4" />
              <span>Edit Info</span>
            </Link>

            <Link
              href={`/course/${course.slug}`}
              target="_blank"
              className="p-2 rounded-lg border border-border hover:bg-surface-muted transition-colors text-muted-foreground hover:text-foreground"
              title="View Public Page"
            >
              <Eye className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Enrolled Students
              </CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{course.studentCount}</p>
              <p className="text-xs text-muted-foreground mt-1">Verified enrollments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Gross Course Value
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{formatPrice(estimatedRevenue)}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Unit price: {formatPrice(price)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Student Satisfaction
              </CardTitle>
              <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{course.rating.toFixed(1)} / 5.0</p>
              <p className="text-xs text-muted-foreground mt-1">{course.reviewCount} verified reviews</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Instructional Duration
              </CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{formatDuration(course.duration)}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {course.sections.length} modules &bull; {course.lessonCount} lessons
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Curriculum Preview & Recent Reviews */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold tracking-tight">Curriculum Outline</h2>
              <Link
                href={`/instructor/courses/${course.id}/curriculum`}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Open Curriculum Builder &rarr;
              </Link>
            </div>

            <div className="space-y-3">
              {course.sections.map((section, sIdx) => (
                <div
                  key={section.id}
                  className="bg-surface rounded-xl border border-border p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-foreground">
                      Section {sIdx + 1}: {section.title}
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {section.lessons.length} lessons
                    </span>
                  </div>

                  <div className="divide-y divide-border/40 text-xs">
                    {section.lessons.map((lesson) => (
                      <div
                        key={lesson.id}
                        className="py-2 flex items-center justify-between text-muted-foreground"
                      >
                        <span className="truncate pr-2">{lesson.title}</span>
                        <span className="shrink-0 text-[10px]">
                          {formatDuration(lesson.duration)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Student Feedback */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold tracking-tight">Recent Feedback</h2>
            <div className="bg-surface rounded-xl border border-border p-5 space-y-4 shadow-sm">
              {reviews.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-6">
                  No student reviews yet.
                </p>
              ) : (
                reviews.slice(0, 3).map((r) => (
                  <div key={r.id} className="space-y-1.5 pb-3 border-b border-border last:border-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-foreground">
                        {r.studentName ?? "Student"}
                      </span>
                      <div className="flex items-center text-amber-500">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-amber-500" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground italic leading-relaxed">
                      &ldquo;{r.comment}&rdquo;
                    </p>
                    <span className="text-[10px] text-muted-foreground block">
                      {new Date(r.date ?? r.createdAt ?? "2024-03-01").toLocaleDateString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
