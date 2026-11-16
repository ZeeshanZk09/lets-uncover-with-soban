import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { TESTIMONIALS } from "@/lib/mock-data";
import { CmsTestimonialsClient } from "@/components/cms/cms-testimonials-client";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default async function AdminTestimonialsPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Testimonials Management"
      pageDescription="Curate student success stories, proof points, and quotes"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Testimonials", href: "/admin/testimonials" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Student Testimonials</h1>
          <p className="text-sm text-muted-foreground">
            Manage featured social proof for marketing funnels and success stories pages.
          </p>
        </div>

        <CmsTestimonialsClient initialTestimonials={TESTIMONIALS} />
      </div>
    </DashboardShell>
  );
}
