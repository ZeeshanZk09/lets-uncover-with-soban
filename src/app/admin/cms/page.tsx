import Link from "next/link";
import {
  FileText,
  LayoutTemplate,
  Menu,
  Image as ImageIcon,
  HelpCircle,
  MessageSquare,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CMS_PAGES,
  CMS_HOMEPAGE_SECTIONS,
  CMS_NAVIGATION_MENUS,
  CMS_MEDIA_ASSETS,
  CMS_FAQS,
  TESTIMONIALS,
} from "@/lib/mock-data";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function AdminCmsDashboardPage() {
  const publishedPages = CMS_PAGES.filter((p) => p.status === "published").length;
  const draftPages = CMS_PAGES.length - publishedPages;

  const cmsModules = [
    {
      title: "Content Pages",
      href: "/admin/cms/pages",
      icon: <FileText className="h-5 w-5 text-primary" />,
      count: `${CMS_PAGES.length} Pages`,
      description: "Manage About, Terms, Privacy, DMCA, and custom landing pages.",
      badge: `${publishedPages} Published`,
    },
    {
      title: "Homepage Modular Sections",
      href: "/admin/cms/sections",
      icon: <LayoutTemplate className="h-5 w-5 text-primary" />,
      count: `${CMS_HOMEPAGE_SECTIONS.length} Sections`,
      description: "Control Hero, Stats, Category discovery, and CTA section order.",
      badge: "Configurable",
    },
    {
      title: "Navigation Menus",
      href: "/admin/cms/navigation",
      icon: <Menu className="h-5 w-5 text-primary" />,
      count: `${CMS_NAVIGATION_MENUS.length} Menus`,
      description: "Header primary menu, footer columns, and custom links.",
      badge: "Header & Footer",
    },
    {
      title: "Media Asset Library",
      href: "/admin/cms/media",
      icon: <ImageIcon className="h-5 w-5 text-primary" />,
      count: `${CMS_MEDIA_ASSETS.length} Assets`,
      description: "CDN images, promotional banners, and course artwork.",
      badge: "WebP / AVIF",
    },
    {
      title: "FAQ Management",
      href: "/admin/cms/faqs",
      icon: <HelpCircle className="h-5 w-5 text-primary" />,
      count: `${CMS_FAQS.length} Questions`,
      description: "Public accordion FAQs categorized by enrollment and payments.",
      badge: "Live on Site",
    },
    {
      title: "Student Testimonials",
      href: "/admin/cms/testimonials",
      icon: <MessageSquare className="h-5 w-5 text-primary" />,
      count: `${TESTIMONIALS.length} Stories`,
      description: "Curate verified student success quotes and ratings.",
      badge: "Featured",
    },
    {
      title: "Blog & Publication",
      href: "/admin/cms/blog",
      icon: <BookOpen className="h-5 w-5 text-primary" />,
      count: "Articles & News",
      description: "Educational blog articles, SEO metadata, and category tags.",
      badge: "SEO Driven",
    },
  ];

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Content Management System (CMS)"
      pageDescription="Modular page authoring, navigation structure, and brand media assets"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "CMS Workspace", href: "/admin/cms" },
      ]}
    >
      <div className="space-y-8">
        {/* KPI Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Managed Pages
              </CardTitle>
              <FileText className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{CMS_PAGES.length}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {publishedPages} published &bull; {draftPages} draft/review
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Homepage Sections
              </CardTitle>
              <LayoutTemplate className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{CMS_HOMEPAGE_SECTIONS.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Dynamic modular blocks</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Media Library
              </CardTitle>
              <ImageIcon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{CMS_MEDIA_ASSETS.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Optimized assets</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Navigation Menus
              </CardTitle>
              <Menu className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{CMS_NAVIGATION_MENUS.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Header & Footer links</p>
            </CardContent>
          </Card>
        </div>

        {/* CMS Subsystems Grid */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold tracking-tight">CMS Management Domains</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cmsModules.map((mod) => (
              <div
                key={mod.title}
                className="bg-surface rounded-xl border border-border p-5 space-y-4 flex flex-col justify-between hover:border-primary/40 transition-colors shadow-sm group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      {mod.icon}
                    </div>
                    <Badge variant="secondary" className="text-[10px]">
                      {mod.badge}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">{mod.count}</span>
                  <Link
                    href={mod.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>Manage</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Page Revisions Activity */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold tracking-tight">Recent Page Revisions & Publishing</h2>
          <div className="bg-surface rounded-xl border border-border p-5 divide-y divide-border shadow-sm">
            {CMS_PAGES.slice(0, 4).map((p) => {
              const latestRevision = p.revisions[p.revisions.length - 1];
              return (
                <div
                  key={p.id}
                  className="py-3 flex items-center justify-between gap-4 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-surface-muted flex items-center justify-center text-primary">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-foreground">{p.title}</p>
                      <p className="text-[11px] text-muted-foreground font-mono">/{p.slug}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <Badge
                      variant={p.status === "published" ? "secondary" : "outline"}
                      className="text-[10px]"
                    >
                      {p.status.toUpperCase()}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground block mt-0.5">
                      Updated{" "}
                      {new Date(latestRevision?.createdAt ?? p.updatedAt).toLocaleDateString()} by{" "}
                      {latestRevision?.author ?? "Admin"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
