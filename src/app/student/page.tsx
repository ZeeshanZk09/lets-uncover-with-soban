import Link from "next/link";
import Image from "next/image";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import {
  getEnrollmentsByStudentWithCourses,
  getNotificationsForUser,
  getCertificatesForStudent,
} from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play, Clock, ShieldCheck, Award, BookOpen } from "lucide-react";

const STUDENT_USER = {
  name: "Ahmed Raza",
  email: "ahmed.raza@example.com",
};

export default async function StudentDashboard() {
  const enrollments = getEnrollmentsByStudentWithCourses("std-1");
  const notifications = getNotificationsForUser("std-1").slice(0, 5);
  const certificates = getCertificatesForStudent("std-1");

  const inProgress = enrollments.filter((e) => e.status === "active" && e.progress < 100);
  const completed = enrollments.filter((e) => e.status === "completed" || e.progress >= 100);

  const avgProgress =
    enrollments.length > 0
      ? Math.round(enrollments.reduce((acc, e) => acc + e.progress, 0) / enrollments.length)
      : 0;

  return (
    <DashboardShell
      role="student"
      userName={STUDENT_USER.name}
      userEmail={STUDENT_USER.email}
     
      pageTitle="Learning Overview"
      pageDescription="Welcome back, Ahmed! Continue your curriculum where you left off"
      breadcrumbs={[{ label: "Dashboard", href: "/student" }]}
    >
      <div className="space-y-8">
        {/* KPI Summary Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Enrolled Courses
              </CardTitle>
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <BookOpen className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{enrollments.length}</p>
              <p className="text-[11px] text-muted-foreground mt-1">Active programs</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                In-Progress
              </CardTitle>
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Play className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{inProgress.length}</p>
              <p className="text-[11px] text-muted-foreground mt-1">Requires completion</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Overall Progress
              </CardTitle>
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Clock className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{avgProgress}%</p>
              <p className="text-[11px] text-muted-foreground mt-1">Across all courses</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Certificates
              </CardTitle>
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Award className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{certificates.length}</p>
              <p className="text-[11px] text-muted-foreground mt-1">Verified credentials</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content: Continue Learning + Notifications */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="h-full flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-bold">Continue Learning</CardTitle>
                  <Link
                    href="/student/courses"
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    View All Courses &rarr;
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="space-y-4">
                  {inProgress.length > 0 ? (
                    inProgress.map((enr) => {
                      const firstLessonId = enr.course.sections[0]?.lessons[0]?.id;
                      return (
                        <div
                          key={enr.course.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl border border-border bg-background gap-4 hover:border-primary/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="relative h-14 w-20 rounded-lg overflow-hidden border border-border shrink-0 bg-surface-muted">
                              <Image
                                src={enr.course.image}
                                alt={enr.course.title}
                                fill
                                className="object-cover"
                                sizes="80px"
                              />
                            </div>
                            <div className="space-y-1">
                              <p className="text-sm font-bold text-foreground line-clamp-1">
                                {enr.course.title}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Instructor: {enr.course.instructor?.name}
                              </p>
                              <div className="flex items-center gap-2 pt-1">
                                <div className="h-1.5 w-24 bg-surface-muted rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-primary rounded-full"
                                    style={{ width: `${enr.progress}%` }}
                                  />
                                </div>
                                <span className="text-[10px] font-semibold text-primary">
                                  {enr.progress}%
                                </span>
                              </div>
                            </div>
                          </div>

                          {firstLessonId && (
                            <Link
                              href={`/student/learn/${enr.course.id}/${firstLessonId}`}
                              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5 shrink-0"
                            >
                              <Play className="h-3 w-3 fill-current" />
                              <span>Resume</span>
                            </Link>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-12 space-y-2">
                      <p className="text-sm font-medium text-foreground">
                        All courses completed!
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Explore our catalog for new skills and certifications.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right column: Recent notifications & activity */}
          <div className="lg:col-span-1">
            <Card className="h-full flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-bold">Recent Updates</CardTitle>
                  <Link
                    href="/student/notifications"
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    All Notices
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="space-y-3">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="flex items-start gap-3 p-2.5 rounded-lg border border-border/60 bg-surface-muted/30"
                    >
                      <div className="h-2 w-2 rounded-full bg-primary shrink-0 mt-1.5" />
                      <div className="space-y-0.5">
                        <p className="text-xs font-semibold text-foreground line-clamp-1">
                          {n.title}
                        </p>
                        <p className="text-[11px] text-muted-foreground line-clamp-2">
                          {n.message}
                        </p>
                        <span className="text-[10px] text-muted-foreground block pt-0.5">
                          {new Date(n.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Completed Courses Section */}
        {completed.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-base font-bold tracking-tight">Completed Programs</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {completed.map((enr) => (
                <Card key={enr.course.id} className="p-4 border-green-500/30 bg-green-500/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-foreground">{enr.course.title}</p>
                      <p className="text-xs text-muted-foreground">Certified Mastery</p>
                    </div>
                    <Badge variant="secondary" className="bg-green-600/10 text-green-700 text-xs">
                      100% Complete
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
