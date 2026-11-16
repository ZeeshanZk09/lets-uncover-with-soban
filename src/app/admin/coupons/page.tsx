import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { COUPONS, formatPrice } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

export default function AdminCouponsPage() {
  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle="Promotional Coupons & Discounts"
      pageDescription="Create and manage checkout discount codes, percentage vouchers, and flat PKR reductions"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Coupons", href: "/admin/coupons" },
      ]}
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Active Coupons</h1>
          <p className="text-sm text-muted-foreground">
            Promotional codes redeemable in the cart and checkout checkout flows.
          </p>
        </div>

        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Coupon Code</th>
                  <th className="p-4 font-semibold">Discount Type</th>
                  <th className="p-4 font-semibold">Value</th>
                  <th className="p-4 font-semibold">Usage Rules</th>
                  <th className="p-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COUPONS.map((coupon) => (
                  <tr key={coupon.id} className="hover:bg-surface-muted/30 transition-colors">
                    <td className="p-4">
                      <span className="font-mono font-bold text-sm text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                        {coupon.code}
                      </span>
                    </td>

                    <td className="p-4 text-xs font-semibold text-foreground uppercase">
                      {coupon.type}
                    </td>

                    <td className="p-4 font-bold text-foreground">
                      {coupon.type === "percentage"
                        ? `${coupon.value}% OFF`
                        : `${formatPrice(coupon.value)} OFF`}
                    </td>

                    <td className="p-4 text-xs text-muted-foreground">
                      Storewide discount on all LMS programs
                    </td>

                    <td className="p-4 text-right whitespace-nowrap">
                      <Badge
                        variant={coupon.active ? "secondary" : "destructive"}
                        className="text-[10px]"
                      >
                        {coupon.active ? "Active" : "Disabled"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
