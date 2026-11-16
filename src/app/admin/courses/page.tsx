import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { COURSES, formatPrice } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function AdminCoursesPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Course Catalog & Curriculums"
      pageDescription="Global course database, pricing configurations, and publication statuses"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Courses", href: "/admin/courses" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">All Courses ({COURSES.length})</h1>
          <p className="text-sm text-muted-foreground">
            Audit instructional content, review modules, and manage live storefront listings.
          </p>
        </div>

        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Course Title</th>
                  <th className="p-4 font-semibold">Category</th>
                  <th className="p-4 font-semibold">Instructor</th>
                  <th className="p-4 font-semibold">Students</th>
                  <th className="p-4 font-semibold">Price (PKR)</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COURSES.map((c) => {
                  const isPublished = c.status === "published";
                  return (
                    <tr key={c.id} className="hover:bg-surface-muted/30 transition-colors">
                      <td className="p-4 font-semibold text-foreground">{c.title}</td>

                      <td className="p-4 text-xs">
                        <Badge variant="outline" className="text-[10px]">
                          {c.category?.name}
                        </Badge>
                      </td>

                      <td className="p-4 text-xs text-muted-foreground">{c.instructor?.name}</td>

                      <td className="p-4 font-bold text-foreground">
                        {c.studentCount.toLocaleString()}
                      </td>

                      <td className="p-4 font-bold text-foreground">
                        {formatPrice(c.salePrice ?? c.price)}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        <Badge
                          variant={isPublished ? "secondary" : "outline"}
                          className="text-[10px]"
                        >
                          {c.status.toUpperCase()}
                        </Badge>
                      </td>

                      <td className="p-4 text-right whitespace-nowrap">
                        <Link
                          href={`/admin/courses/${c.id}`}
                          className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1 text-foreground"
                        >
                          <span>Review</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
