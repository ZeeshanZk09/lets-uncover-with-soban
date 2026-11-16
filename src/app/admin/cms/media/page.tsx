import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { CMS_MEDIA_ASSETS } from "@/lib/mock-data";
import { CmsMediaClient } from "@/components/cms/cms-media-client";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function CmsMediaPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Media Asset Library"
      pageDescription="Optimized course artwork, promotional banners, and CDN media assets"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "CMS", href: "/admin/cms" },
        { label: "Media library", href: "/admin/cms/media" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Media Library</h1>
          <p className="text-sm text-muted-foreground">
            Central repository of responsive WebP and PNG assets used across course catalogs and
            marketing sections.
          </p>
        </div>

        <CmsMediaClient initialAssets={CMS_MEDIA_ASSETS} />
      </div>
    </DashboardShell>
  );
}
