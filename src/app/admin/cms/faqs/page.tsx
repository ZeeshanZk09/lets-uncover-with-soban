import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { CMS_FAQS } from "@/lib/mock-data";
import { CmsFaqsClient } from "@/components/cms/cms-faqs-client";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function CmsFaqsPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Frequently Asked Questions (FAQ) Management"
      pageDescription="Author and organize accordion questions displayed across public landing pages"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "CMS", href: "/admin/cms" },
        { label: "FAQs", href: "/admin/cms/faqs" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Public FAQs</h1>
          <p className="text-sm text-muted-foreground">
            Manage inquiries concerning course access, manual payments, certificates, and
            prerequisites.
          </p>
        </div>

        <CmsFaqsClient initialFaqs={CMS_FAQS} />
      </div>
    </DashboardShell>
  );
}
