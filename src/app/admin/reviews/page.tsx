import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { REVIEWS, getCourseById } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Star, MessageSquare } from "lucide-react";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default async function AdminReviewsPage() {
  const enrichedReviews = REVIEWS.map((r) => {
    const course = getCourseById(r.courseId);
    return {
      ...r,
      courseTitle: course?.title ?? r.courseId,
    };
  });

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Student Reviews Moderation"
      pageDescription="Audit public learner reviews, ratings, and course satisfaction scores"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Reviews", href: "/admin/reviews" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Course Reviews ({REVIEWS.length})</h1>
          <p className="text-sm text-muted-foreground">
            Student ratings and testimonials submitted upon completing course chapters.
          </p>
        </div>

        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Course</th>
                  <th className="p-4 font-semibold">Reviewer</th>
                  <th className="p-4 font-semibold">Rating</th>
                  <th className="p-4 font-semibold">Comment</th>
                  <th className="p-4 font-semibold text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {enrichedReviews.map((r) => (
                  <tr key={r.id} className="hover:bg-surface-muted/30 transition-colors">
                    <td className="p-4 font-semibold text-foreground">
                      <Link
                        href={`/admin/courses/${r.courseId}`}
                        className="hover:text-primary transition-colors"
                      >
                        {r.courseTitle}
                      </Link>
                    </td>

                    <td className="p-4 text-xs font-medium text-foreground whitespace-nowrap">
                      {r.studentName ?? "Enrolled Student"}
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      <div className="flex items-center text-amber-500">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-amber-500" />
                        ))}
                      </div>
                    </td>

                    <td className="p-4 text-xs text-muted-foreground leading-relaxed max-w-md">
                      &ldquo;{r.comment}&rdquo;
                    </td>

                    <td className="p-4 text-right text-xs text-muted-foreground whitespace-nowrap">
                      {new Date(r.date ?? r.createdAt ?? "2024-03-01").toLocaleDateString()}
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
