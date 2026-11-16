import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { TESTIMONIALS } from "@/lib/mock-data";
import { CmsTestimonialsClient } from "@/components/cms/cms-testimonials-client";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function CmsTestimonialsPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Student Testimonials & Proof Points"
      pageDescription="Manage authentic learner quotes, ratings, and featured success stories"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "CMS", href: "/admin/cms" },
        { label: "Testimonials", href: "/admin/cms/testimonials" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Student Success Stories</h1>
          <p className="text-sm text-muted-foreground">
            Curate social proof showcased on the homepage and success stories showcase route.
          </p>
        </div>

        <CmsTestimonialsClient initialTestimonials={TESTIMONIALS} />
      </div>
    </DashboardShell>
  );
}
