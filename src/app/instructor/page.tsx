import Link from "next/link";
import {
  BookOpen,
  Users,
  Star,
  Plus,
  ArrowRight,
  ClipboardList,
  CheckCircle2,
  Clock,
  DollarSign,
} from "lucide-react";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getInstructorStats,
  getCoursesByInstructor,
  ASSIGNMENT_SUBMISSIONS,
  formatPrice,
} from "@/lib/mock-data";

const INSTRUCTOR_USER = { name: "Soban Tariq", email: "soban@letsuncover.pk" };

export default async function InstructorDashboard() {
  const stats = getInstructorStats("inst-1");
  const instructorCourses = getCoursesByInstructor("inst-1");
  const pendingSubmissions = ASSIGNMENT_SUBMISSIONS.filter((s) => s.status === "submitted");

  return (
    <DashboardShell
      role="instructor"
      userName={INSTRUCTOR_USER.name}
      userEmail={INSTRUCTOR_USER.email}
     
      pageTitle="Teaching Dashboard"
      pageDescription="Overview of your active courses, student progress, and pending grading tasks"
      breadcrumbs={[{ label: "Dashboard", href: "/instructor" }]}
    >
      <div className="space-y-8">
        {/* KPI Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Total Courses
              </CardTitle>
              <BookOpen className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.totalCourses}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.publishedCourses} published • {stats.totalCourses - stats.publishedCourses} draft/review
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Enrolled Students
              </CardTitle>
              <Users className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.totalStudents.toLocaleString()}</p>
              <p className="text-xs text-emerald-600 mt-1 font-medium">Across all your courses</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Instructor Rating
              </CardTitle>
              <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.averageRating.toFixed(2)} / 5.0</p>
              <p className="text-xs text-muted-foreground mt-1">Based on student feedback</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Pending Submissions
              </CardTitle>
              <ClipboardList className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{pendingSubmissions.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Requiring grading & feedback</p>
            </CardContent>
          </Card>
        </div>

        {/* Courses & Quick Actions Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Course Table */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Your Teaching Courses</h2>
                <p className="text-xs text-muted-foreground">Manage curriculum, view enrolled students, or edit details</p>
              </div>
              <Button asChild size="sm">
                <Link href="/instructor/courses/new">
                  <Plus className="h-4 w-4 mr-1" /> New Course
                </Link>
              </Button>
            </div>

            <div className="space-y-3">
              {instructorCourses.slice(0, 5).map((course) => (
                <div
                  key={course.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-border bg-surface shadow-sm hover:border-primary/40 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        variant={course.status === "published" ? "default" : "secondary"}
                        className="text-[10px]"
                      >
                        {course.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{course.level}</span>
                    </div>
                    <h3 className="font-semibold text-sm truncate">{course.title}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {course.studentCount.toLocaleString()} students • {course.sectionCount} modules • {formatPrice(course.salePrice ?? course.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/instructor/courses/${course.id}/curriculum`}>
                        Curriculum
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/instructor/courses/${course.id}`}>
                        Overview
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Button asChild variant="ghost" size="sm">
                <Link href="/instructor/courses" className="text-xs text-primary font-medium">
                  View all {instructorCourses.length} courses &rarr;
                </Link>
              </Button>
            </div>
          </div>

          {/* Sidebar Widgets */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-sm font-bold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link
                  href="/instructor/courses/new"
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-surface-muted transition-colors text-sm font-medium"
                >
                  <span className="flex items-center gap-2">
                    <Plus className="h-4 w-4 text-primary" /> Create New Course Draft
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
                <Link
                  href="/instructor/submissions"
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-surface-muted transition-colors text-sm font-medium"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Grade Submissions
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
                <Link
                  href="/instructor/earnings"
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-surface-muted transition-colors text-sm font-medium"
                >
                  <span className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-amber-600" /> View Earnings & Payouts
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </CardContent>
            </Card>

            {/* Pending Tasks */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-sm font-bold flex items-center justify-between">
                  <span>Pending Grading</span>
                  <Badge variant="secondary">{pendingSubmissions.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {pendingSubmissions.length > 0 ? (
                  pendingSubmissions.map((sub) => (
                    <div key={sub.id} className="p-3 rounded-lg bg-surface-muted/60 border border-border text-xs space-y-1">
                      <div className="flex items-center justify-between font-semibold">
                        <span>Assignment {sub.assignmentId}</span>
                        <span className="text-[10px] text-muted-foreground">
                          {new Date(sub.submittedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-muted-foreground truncate">Student ID: {sub.studentId}</p>
                      <Link
                        href={`/instructor/submissions/${sub.id}`}
                        className="text-primary font-medium hover:underline inline-block mt-1"
                      >
                        Grade now &rarr;
                      </Link>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-muted-foreground text-center py-4">
                    All student submissions are graded!
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
