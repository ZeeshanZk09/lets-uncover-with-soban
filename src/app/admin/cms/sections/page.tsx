import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { CMS_HOMEPAGE_SECTIONS } from "@/lib/mock-data";
import { CmsSectionsClient } from "@/components/cms/cms-sections-client";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function CmsSectionsPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Homepage Modular Sections"
      pageDescription="Reorder, toggle, and customize modular blocks displayed across the public storefront"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "CMS", href: "/admin/cms" },
        { label: "Sections", href: "/admin/cms/sections" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Homepage Layout Blocks</h1>
          <p className="text-sm text-muted-foreground">
            Arrange conversion sections, testimonials, course pillars, and trust badges dynamically.
          </p>
        </div>

        <CmsSectionsClient initialSections={CMS_HOMEPAGE_SECTIONS} />
      </div>
    </DashboardShell>
  );
}
