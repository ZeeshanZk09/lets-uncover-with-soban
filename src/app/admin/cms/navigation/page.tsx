import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { CMS_NAVIGATION_MENUS } from "@/lib/mock-data";
import { CmsNavigationClient } from "@/components/cms/cms-navigation-client";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function CmsNavigationPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Navigation Menus & Header/Footer Links"
      pageDescription="Configure top navigation header items, footer menu columns, and custom links"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "CMS", href: "/admin/cms" },
        { label: "Navigation", href: "/admin/cms/navigation" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Navigation Architecture</h1>
          <p className="text-sm text-muted-foreground">
            Control the primary user pathways, header links, and footer compliance shortcuts.
          </p>
        </div>

        <CmsNavigationClient initialMenus={CMS_NAVIGATION_MENUS} />
      </div>
    </DashboardShell>
  );
}
