import Link from "next/link";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { ORDERS, getStudentById, formatPrice } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ShoppingBag } from "lucide-react";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default async function AdminOrdersPage() {
  const enrichedOrders = ORDERS.map((o) => {
    const student = getStudentById(o.studentId);
    return {
      ...o,
      studentName: student?.name ?? o.studentId,
      studentEmail: student?.email ?? "learner@example.com",
    };
  });

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Commerce Orders & Purchases"
      pageDescription="Inspect course checkouts, PKR payments, and customer fulfillment logs"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Orders", href: "/admin/orders" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Order Log</h1>
          <p className="text-sm text-muted-foreground">
            Complete transaction records across all course registrations.
          </p>
        </div>

        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Order Reference</th>
                  <th className="p-4 font-semibold">Customer</th>
                  <th className="p-4 font-semibold">Total Amount</th>
                  <th className="p-4 font-semibold">Date Placed</th>
                  <th className="p-4 font-semibold">Payment Status</th>
                  <th className="p-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {enrichedOrders.map((o) => {
                  const isPaid = o.paymentStatus === "success" || o.status === "paid";
                  return (
                    <tr key={o.id} className="hover:bg-surface-muted/30 transition-colors">
                      <td className="p-4 font-mono font-semibold text-foreground">
                        {o.orderNumber}
                      </td>

                      <td className="p-4">
                        <p className="font-semibold text-foreground">{o.studentName}</p>
                        <p className="text-xs text-muted-foreground">{o.studentEmail}</p>
                      </td>

                      <td className="p-4 font-bold text-foreground">
                        {formatPrice(o.total)}
                      </td>

                      <td className="p-4 text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(o.createdAt).toLocaleDateString()}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        <Badge
                          variant={isPaid ? "secondary" : "outline"}
                          className="text-[10px]"
                        >
                          {o.paymentStatus.toUpperCase()}
                        </Badge>
                      </td>

                      <td className="p-4 text-right whitespace-nowrap">
                        <Link
                          href={`/admin/orders/${o.id}`}
                          className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1 text-foreground"
                        >
                          <span>Details</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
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
