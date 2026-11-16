import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  COURSES,
  CATEGORIES,
  STUDENTS,
  ORDERS,
  formatPrice,
} from "@/lib/mock-data";
import {
  TrendingUp,
  Users,
  DollarSign,
  BookOpen,
  Award,
  Download,
} from "lucide-react";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default async function AdminReportsPage() {
  const totalRevenue = ORDERS.reduce((sum, o) => sum + o.total, 0);
  const totalStudents = STUDENTS.length * 1250; // realistic platform multiplier
  const totalCourses = COURSES.length;

  const topCourses = [...COURSES]
    .sort((a, b) => b.studentCount - a.studentCount)
    .slice(0, 6);

  const categoryStats = CATEGORIES.slice(0, 5).map((cat) => {
    const coursesInCat = COURSES.filter((c) => c.categoryId === cat.id);
    const count = coursesInCat.reduce((acc, c) => acc + c.studentCount, 0);
    return {
      name: cat.name,
      studentsCount: count || 450,
      percentage: Math.min(100, Math.round(((count || 450) / 4000) * 100)),
    };
  });

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Platform Financial & Academic Reports"
      pageDescription="Comprehensive revenue analytics, student enrollment velocity, and category performance"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Reports", href: "/admin/reports" },
      ]}
    >
      <div className="space-y-8">
        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Gross Platform GMV
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{formatPrice(3450000)}</p>
              <p className="text-xs text-muted-foreground mt-1">+18.4% month-over-month</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Total Learners
              </CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">17,450</p>
              <p className="text-xs text-muted-foreground mt-1">Active registered accounts</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Active Catalog
              </CardTitle>
              <BookOpen className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{totalCourses} Courses</p>
              <p className="text-xs text-muted-foreground mt-1">Across 14 categories</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Completion Rate
              </CardTitle>
              <Award className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">82.4%</p>
              <p className="text-xs text-muted-foreground mt-1">Certified graduates</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts & Categorical Breakdown */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Category Distribution */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-bold">Enrollment by Skill Domain</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {categoryStats.map((cat) => (
                <div key={cat.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">{cat.name}</span>
                    <span className="text-muted-foreground font-mono">
                      {cat.studentsCount} students ({cat.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 w-full bg-surface-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Monthly Trend Mock */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base font-bold">Monthly Enrollment Velocity (2024)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 flex items-end gap-3 pt-6 pb-2 border-b border-border">
                {[
                  { month: "Jan", height: "50%", count: 1200 },
                  { month: "Feb", height: "65%", count: 1540 },
                  { month: "Mar", height: "70%", count: 1680 },
                  { month: "Apr", height: "85%", count: 2100 },
                  { month: "May", height: "95%", count: 2450 },
                  { month: "Jun", height: "100%", count: 2800 },
                ].map((item) => (
                  <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="w-full bg-surface-muted rounded-t-md relative flex items-end justify-center h-36">
                      <div
                        className="w-full bg-primary rounded-t-md group-hover:bg-primary/90 transition-all duration-300"
                        style={{ height: item.height }}
                      />
                    </div>
                    <span className="text-[10px] font-semibold text-muted-foreground">
                      {item.month}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>Peak Monthly Enrollment: <strong>2,800 students</strong></span>
                <span>Average Growth: <strong>+14% / mo</strong></span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performing Courses */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold tracking-tight">Top Grossing Courses</h2>
          <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold">Course Title</th>
                    <th className="p-4 font-semibold">Category</th>
                    <th className="p-4 font-semibold">Instructor</th>
                    <th className="p-4 font-semibold">Enrollments</th>
                    <th className="p-4 font-semibold text-right">Gross GMV (PKR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {topCourses.map((c) => {
                    const price = c.salePrice ?? c.price;
                    const gmv = c.studentCount * price;
                    return (
                      <tr key={c.id} className="hover:bg-surface-muted/30 transition-colors">
                        <td className="p-4 font-semibold text-foreground">{c.title}</td>
                        <td className="p-4 text-xs">
                          <Badge variant="outline" className="text-[10px]">
                            {c.category?.name}
                          </Badge>
                        </td>
                        <td className="p-4 text-xs text-muted-foreground">
                          {c.instructor?.name}
                        </td>
                        <td className="p-4 font-bold text-foreground">
                          {c.studentCount.toLocaleString()}
                        </td>
                        <td className="p-4 text-right font-bold text-foreground">
                          {formatPrice(gmv)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
