import Link from "next/link";
import { notFound } from "next/navigation";
import {
  User,
  BookOpen,
  ShoppingBag,
  Award,
  ChevronLeft,
  Mail,
  Calendar,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  getStudentById,
  getEnrollmentsByStudentWithCourses,
  getOrdersByStudent,
  getCertificatesForStudent,
  STUDENTS,
  formatPrice,
} from "@/lib/mock-data";

export async function generateStaticParams() {
  return STUDENTS.map((student) => ({
    studentId: student.id,
  }));
}

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

interface PageProps {
  params: Promise<{ studentId: string }>;
}

export default async function AdminStudentDetailPage({ params }: PageProps) {
  const { studentId } = await params;
  const student = getStudentById(studentId);

  if (!student) {
    notFound();
  }

  const enrollments = getEnrollmentsByStudentWithCourses(student.id);
  const orders = getOrdersByStudent(student.id);
  const certificates = getCertificatesForStudent(student.id);

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle={`Student &bull; ${student.name}`}
      pageDescription="Complete learner profile, curriculum progress, order history, and credentials"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Students", href: "/admin/students" },
        { label: student.name, href: "" },
      ]}
    >
      <div className="space-y-8">
        {/* Profile Summary Header */}
        <div className="bg-surface rounded-xl border border-border p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 text-primary font-bold text-2xl flex items-center justify-center shrink-0">
              {student.name.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-foreground">
                  {student.name}
                </h1>
                <Badge variant="secondary" className="text-[10px]">
                  Active Student
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{student.email}</p>
              <p className="text-[11px] text-muted-foreground">
                Student ID: <code className="font-mono">{student.id}</code> &bull; Joined{" "}
                {new Date(student.joinedAt ?? student.createdAt ?? "2024-01-01").toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-border">
            <a
              href={`mailto:${student.email}`}
              className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1.5 text-foreground"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email Learner</span>
            </a>
          </div>
        </div>

        {/* 3 Metrics: Courses, Orders, Certificates */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Enrolled Courses
              </CardTitle>
              <BookOpen className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{enrollments.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Active subscriptions</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Total Orders Placed
              </CardTitle>
              <ShoppingBag className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{orders.length}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Spent: {formatPrice(orders.reduce((acc: number, o: { total: number }) => acc + o.total, 0))}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                Earned Certificates
              </CardTitle>
              <Award className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{certificates.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Verified credentials</p>
            </CardContent>
          </Card>
        </div>

        {/* Enrolled Courses Table */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold tracking-tight">Enrolled Courses & Progress</h2>
          <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold">Course</th>
                    <th className="p-4 font-semibold">Enrolled On</th>
                    <th className="p-4 font-semibold">Progress</th>
                    <th className="p-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {enrollments.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-6 text-center text-xs text-muted-foreground">
                        No active enrollments for this student.
                      </td>
                    </tr>
                  ) : (
                    enrollments.map((enr) => (
                      <tr key={enr.course.id} className="hover:bg-surface-muted/30 transition-colors">
                        <td className="p-4">
                          <p className="font-semibold text-foreground">{enr.course.title}</p>
                          <p className="text-xs text-muted-foreground">
                            Instructor: {enr.course.instructor?.name}
                          </p>
                        </td>
                        <td className="p-4 text-xs text-muted-foreground">
                          {new Date(enr.enrolledAt).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          <div className="space-y-1 w-32">
                            <span className="font-semibold text-xs text-foreground">
                              {enr.progress}%
                            </span>
                            <div className="h-1.5 w-full bg-surface-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary rounded-full"
                                style={{ width: `${enr.progress}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge
                            variant={enr.progress >= 100 ? "secondary" : "outline"}
                            className="text-[10px]"
                          >
                            {enr.progress >= 100 ? "Completed" : "In Progress"}
                          </Badge>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Order History Table */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold tracking-tight">Order & Transaction History</h2>
          <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold">Order ID</th>
                    <th className="p-4 font-semibold">Date</th>
                    <th className="p-4 font-semibold">Total Amount</th>
                    <th className="p-4 font-semibold">Payment Status</th>
                    <th className="p-4 font-semibold text-right">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-xs text-muted-foreground">
                        No orders recorded.
                      </td>
                    </tr>
                  ) : (
                    orders.map((order) => (
                      <tr key={order.id} className="hover:bg-surface-muted/30 transition-colors">
                        <td className="p-4 font-mono font-semibold text-foreground">
                          {order.id}
                        </td>
                        <td className="p-4 text-xs text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-4 font-bold text-foreground">
                          {formatPrice(order.total)}
                        </td>
                        <td className="p-4">
                          <Badge
                            variant={order.paymentStatus === "success" ? "secondary" : "outline"}
                            className="text-[10px]"
                          >
                            {order.paymentStatus.toUpperCase()}
                          </Badge>
                        </td>
                        <td className="p-4 text-right">
                          <Link
                            href={`/admin/orders/${order.id}`}
                            className="text-xs font-semibold text-primary hover:underline"
                          >
                            Details &rarr;
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
