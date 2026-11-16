import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Switch } from "@/components/ui/switch";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default async function AdminSettingsPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="System Architecture & Configuration"
      pageDescription="Global LMS parameters, currency settings in PKR, and security preferences"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Settings", href: "/admin/settings" },
      ]}
    >
      <div className="max-w-2xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Platform Configuration</h1>
          <p className="text-sm text-muted-foreground">
            Control global features, currency defaults, and automated enrollment rules.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm space-y-6">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Commerce & Currency
            </h3>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">Base Currency: PKR</p>
                <p className="text-xs text-muted-foreground">
                  Pakistani Rupee is the primary transactional currency across storefront checkouts.
                </p>
              </div>
              <Switch defaultChecked disabled />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">Manual Payment Verification</p>
                <p className="text-xs text-muted-foreground">
                  Require administrator receipt check before granting automated video classroom access.
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-foreground">Instructor Self-Publishing</p>
                <p className="text-xs text-muted-foreground">
                  Allow approved lead instructors to publish new curriculum lectures without prior review.
                </p>
              </div>
              <Switch />
            </div>
          </div>

          <div className="pt-6 border-t border-border">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
              System Environment
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Running Next.js App Router with Tailwind CSS v4 and shadcn/ui. Schema designed for PostgreSQL database integration.
            </p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
