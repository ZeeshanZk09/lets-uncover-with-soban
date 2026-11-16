import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { CATEGORIES } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function AdminCategoriesPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Course Categories & Disciplines"
      pageDescription="Taxonomy structuring, course count aggregations, and category slugs"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Categories", href: "/admin/categories" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Taxonomy Categories ({CATEGORIES.length})
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage course verticals, public category filter chips, and navigation anchors.
          </p>
        </div>

        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Category Name</th>
                  <th className="p-4 font-semibold">URL Slug</th>
                  <th className="p-4 font-semibold">Course Count</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Storefront</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {CATEGORIES.map((cat) => (
                  <tr key={cat.id} className="hover:bg-surface-muted/30 transition-colors">
                    <td className="p-4 font-semibold text-foreground">{cat.name}</td>

                    <td className="p-4 text-xs font-mono text-muted-foreground">
                      /courses/{cat.slug}
                    </td>

                    <td className="p-4 font-bold text-foreground">
                      {cat.courseCount ?? 0} {cat.courseCount === 1 ? "Course" : "Courses"}
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      <Badge variant="secondary" className="text-[10px]">
                        Active
                      </Badge>
                    </td>

                    <td className="p-4 text-right whitespace-nowrap">
                      <Link
                        href={`/courses/${cat.slug}`}
                        target="_blank"
                        className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1 text-foreground"
                      >
                        <span>View</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
