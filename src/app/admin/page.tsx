import Link from "next/link";
import { BookOpen, Users, ShoppingBag, TrendingUp } from "lucide-react";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getDashboardStats, ACTIVITIES, type ActivityRecord } from "@/lib/mock-data";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function AdminDashboard() {
  const stats = getDashboardStats();

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Executive Administration"
      pageDescription="Operational telemetry, platform revenue, pending approvals, and system audit trail"
      breadcrumbs={[{ label: "Dashboard", href: "/admin" }]}
    >
      <div className="space-y-8">
        {/* KPI Cards */}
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
              <p className="text-xs text-muted-foreground mt-1">Published in storefront</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Total Students
              </CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.totalStudents}</p>
              <p className="text-xs text-muted-foreground mt-1">Active registered learners</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Orders Completed
              </CardTitle>
              <ShoppingBag className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.totalOrders}</p>
              <p className="text-xs text-muted-foreground mt-1">Paid customer checkouts</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Total Platform GMV
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats.totalRevenue}</p>
              <p className="text-xs text-muted-foreground mt-1">Gross merchandise volume (PKR)</p>
            </CardContent>
          </Card>
        </div>

        {/* Action Queues & Audit Trail */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-bold">Platform Activity Feed</CardTitle>
                  <span className="text-xs text-muted-foreground">Live Telemetry</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {ACTIVITIES.slice(0, 5).map((a: ActivityRecord) => {
                    let activityColor = "bg-primary";
                    if (a.type === "success") {
                      activityColor = "bg-green-500";
                    } else if (a.type === "warning") {
                      activityColor = "bg-amber-500";
                    }

                    return (
                      <div
                        key={a.id}
                        className="flex items-start gap-3 p-3 rounded-xl border border-border/60 bg-surface-muted/20"
                      >
                        <div
                          className={`h-2.5 w-2.5 rounded-full shrink-0 mt-1.5 ${activityColor}`}
                        />
                        <div className="space-y-0.5 flex-1">
                          <p className="text-xs sm:text-sm font-semibold text-foreground">
                            {a.actor}{" "}
                            <span className="font-normal text-muted-foreground">{a.action}</span>
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {a.target} &bull; {a.time}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pending Approval Queues */}
          <div>
            <Card className="shadow-sm h-full flex flex-col justify-between">
              <CardHeader>
                <CardTitle className="text-base font-bold">Pending Review Queue</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 flex-1">
                <Link
                  href="/admin/instructor-applications"
                  className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-background hover:border-primary/50 transition-colors  group"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                      Instructor Applications
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Bilal Ahmed &bull; WordPress Dev
                    </p>
                  </div>
                  <Badge variant="outline" className="text-[10px] text-amber-600 border-amber-300">
                    Pending
                  </Badge>
                </Link>

                <Link
                  href="/admin/payments/manual"
                  className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-background hover:border-primary/50 transition-colors  group"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                      Manual Bank Payments
                    </p>
                    <p className="text-[11px] text-muted-foreground">REF-9102 &bull; PKR 3,999</p>
                  </div>
                  <Badge variant="outline" className="text-[10px] text-amber-600 border-amber-300">
                    Action Needed
                  </Badge>
                </Link>

                <Link
                  href="/admin/cms"
                  className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-background hover:border-primary/50 transition-colors  group"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                      CMS Workspace
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Homepage blocks & navigation
                    </p>
                  </div>
                  <span className="text-xs text-primary font-semibold group-hover:underline">
                    Manage &rarr;
                  </span>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
