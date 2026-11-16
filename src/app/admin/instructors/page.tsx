import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { INSTRUCTORS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Star, Users, BookOpen, ArrowRight } from "lucide-react";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default async function AdminInstructorsPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Faculty & Instructors Directory"
      pageDescription="Oversee lead educators, course authors, student ratings, and instructor applications"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Instructors", href: "/admin/instructors" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Lead Instructors ({INSTRUCTORS.length})</h1>
            <p className="text-sm text-muted-foreground">
              Educators delivering verified training across digital freelancing and technical skills.
            </p>
          </div>

          <Link
            href="/admin/instructor-applications"
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5 shadow-sm"
          >
            <span>Review Applications</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Instructor</th>
                  <th className="p-4 font-semibold">Title / Niche</th>
                  <th className="p-4 font-semibold">Courses Taught</th>
                  <th className="p-4 font-semibold">Total Students</th>
                  <th className="p-4 font-semibold">Rating</th>
                  <th className="p-4 font-semibold text-right">Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {INSTRUCTORS.map((inst) => (
                  <tr key={inst.id} className="hover:bg-surface-muted/30 transition-colors">
                    <td className="p-4 font-semibold text-foreground">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center">
                          {inst.name.charAt(0)}
                        </div>
                        <div>
                          <p>{inst.name}</p>
                          <p className="text-xs text-muted-foreground">{inst.slug}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 text-xs text-muted-foreground">{inst.title}</td>

                    <td className="p-4 font-medium text-foreground">
                      {inst.courseCount} Courses
                    </td>

                    <td className="p-4 font-bold text-foreground">
                      {inst.studentCount.toLocaleString()}
                    </td>

                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-500">
                        <Star className="h-3.5 w-3.5 fill-amber-500" />
                        {inst.rating.toFixed(1)}
                      </span>
                    </td>

                    <td className="p-4 text-right whitespace-nowrap">
                      <Link
                        href={`/instructors/${inst.slug}`}
                        target="_blank"
                        className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors text-foreground inline-flex items-center gap-1"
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
