import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/lib/mock-data";
import { CmsBlogClient } from "@/components/cms/cms-blog-client";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function AdminBlogPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Blog Articles"
      pageDescription="Editorial publications and category management"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Blog", href: "/admin/blog" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Blog Management</h1>
          <p className="text-sm text-muted-foreground">
            Manage your articles, author credentials, and educational posts.
          </p>
        </div>

        <CmsBlogClient initialArticles={BLOG_ARTICLES} categories={BLOG_CATEGORIES} />
      </div>
    </DashboardShell>
  );
}
