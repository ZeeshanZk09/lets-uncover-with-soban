import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { CMS_PAGES } from "@/lib/mock-data";
import { CmsPagesClient } from "@/components/cms/cms-pages-client";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function CmsPagesPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Content Pages Management"
      pageDescription="Configure SEO meta tags, revision logs, and publishing states for all public website routes"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "CMS", href: "/admin/cms" },
        { label: "Pages", href: "/admin/cms/pages" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Website Pages</h1>
          <p className="text-sm text-muted-foreground">
            Manage static and dynamic public pages, audit revision histories, and configure search
            engine descriptions.
          </p>
        </div>

        <CmsPagesClient initialPages={CMS_PAGES} />
      </div>
    </DashboardShell>
  );
}
