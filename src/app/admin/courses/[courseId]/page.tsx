import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { getCourseById, COURSES } from "@/lib/mock-data";

export async function generateStaticParams() {
  return COURSES.map((course) => ({
    courseId: course.id,
  }));
}

const ADMIN_USER = { name: "Admin", email: "admin@letsuncover.pk" };

export default async function AdminCourseDetailPage({
  params,
}: Readonly<{
  params: Promise<{ courseId: string }>;
}>) {
  const course = getCourseById((await params).courseId);

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Course detail"
      pageDescription="Review course information and status"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Courses", href: "/admin/courses" },
        { label: "Course detail", href: "" },
      ]}
    >
      <div className="max-w-2xl space-y-6">
        <h1 className="text-2xl font-bold tracking-tight">Course detail</h1>
        <div className="rounded-xl border border-input bg-background p-6">
          {course ? (
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm">
                <span className="w-32 text-muted-foreground">Title</span>
                <span className="font-medium">{course.title}</span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="w-32 text-muted-foreground">Category</span>
                <span className="font-medium">{course.category?.name}</span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="w-32 text-muted-foreground">Instructor</span>
                <span className="font-medium">{course.instructor?.name}</span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="w-32 text-muted-foreground">Status</span>
                <span
                  className={`font-medium ${course.status === "published" ? "text-green-600" : "text-amber-600"}`}
                >
                  {course.status}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="w-32 text-muted-foreground">Price</span>
                <span className="font-medium">PKR {course.price}</span>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground">Course not found.</p>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
