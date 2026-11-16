import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { PAYMENTS, formatPrice, type Payment } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CreditCard, Clock } from "lucide-react";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default async function AdminPaymentsPage() {
  const pendingCount = PAYMENTS.filter((p: Payment) => p.status === "pending").length;

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Payment Gateway & Remittance Logs"
      pageDescription="Complete ledger of bank remittances, digital wallets, and manual receipts"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Payments", href: "/admin/payments" },
      ]}
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Payments Ledger</h1>
            <p className="text-sm text-muted-foreground">
              Review transaction status, customer references, and deposit records.
            </p>
          </div>

          <Link
            href="/admin/payments/manual"
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-1.5 shadow-sm"
          >
            <Clock className="h-4 w-4" />
            <span>Manual Verification Queue ({pendingCount})</span>
          </Link>
        </div>

        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Payment ID / Ref</th>
                  <th className="p-4 font-semibold">Order</th>
                  <th className="p-4 font-semibold">Channel / Method</th>
                  <th className="p-4 font-semibold">Amount (PKR)</th>
                  <th className="p-4 font-semibold">Timestamp</th>
                  <th className="p-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PAYMENTS.map((p: Payment) => {
                  const isSuccess = p.status === "success";
                  const isPending = p.status === "pending";

                  return (
                    <tr key={p.id} className="hover:bg-surface-muted/30 transition-colors">
                      <td className="p-4 font-mono font-semibold text-foreground">
                        {p.reference ?? p.id}
                      </td>

                      <td className="p-4 font-mono text-xs">
                        <Link
                          href={`/admin/orders/${p.orderId}`}
                          className="text-primary hover:underline font-semibold"
                        >
                          {p.orderId}
                        </Link>
                      </td>

                      <td className="p-4 text-xs font-semibold text-foreground uppercase">
                        {p.method}
                      </td>

                      <td className="p-4 font-bold text-foreground">
                        {formatPrice(p.amount)}
                      </td>

                      <td className="p-4 text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(p.submittedAt).toLocaleDateString()}
                      </td>

                      <td className="p-4 text-right whitespace-nowrap">
                        <Badge
                          variant={isSuccess ? "secondary" : isPending ? "outline" : "destructive"}
                          className="text-[10px]"
                        >
                          {p.status.toUpperCase()}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
