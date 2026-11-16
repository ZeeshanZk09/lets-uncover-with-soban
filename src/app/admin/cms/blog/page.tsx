import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/lib/mock-data";
import { CmsBlogClient } from "@/components/cms/cms-blog-client";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function CmsBlogPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Blog Editorial & Publication"
      pageDescription="Draft, schedule, publish, and manage educational articles and career guides"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "CMS", href: "/admin/cms" },
        { label: "Blog", href: "/admin/cms/blog" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Editorial Publications</h1>
          <p className="text-sm text-muted-foreground">
            Author SEO-optimized articles, manage categories, and drive organic student acquisition.
          </p>
        </div>

        <CmsBlogClient initialArticles={BLOG_ARTICLES} categories={BLOG_CATEGORIES} />
      </div>
    </DashboardShell>
  );
}
