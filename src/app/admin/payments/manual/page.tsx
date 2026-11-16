import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PAYMENTS, type Payment } from "@/lib/mock-data";
import { ManualPaymentsClient } from "@/components/admin/manual-payments-client";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default async function AdminManualPaymentsPage() {
  const manualPayments = PAYMENTS.filter(
    (p: Payment) => p.method === "manual" || p.status === "pending" || p.method === "bank-transfer"
  );

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Manual Bank & Wallet Payment Verifications"
      pageDescription="Inspect bank transfer deposit slips, JazzCash/Easypaisa transaction IDs, and activate course enrollments"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Payments", href: "/admin/payments" },
        { label: "Manual Review", href: "" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Manual Payment Queue</h1>
          <p className="text-sm text-muted-foreground">
            Verify offline remittances deposited into Lets Uncover commercial bank accounts before releasing course access.
          </p>
        </div>

        <ManualPaymentsClient initialPayments={manualPayments} />
      </div>
    </DashboardShell>
  );
}
