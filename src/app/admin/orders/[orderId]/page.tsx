import Link from "next/link";
import { notFound } from "next/navigation";
import { User, CreditCard, ChevronLeft } from "lucide-react";
import { DashboardShell } from "@/components/layouts/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getOrderWithItems, getStudentById, ORDERS } from "@/lib/mock-data";
import { formatPrice } from "@/lib/formatters";

export async function generateStaticParams() {
  return ORDERS.map((order) => ({
    orderId: order.id,
  }));
}

const ADMIN_USER = { name: "Platform Admin", email: "admin@letsuncover.pk" };

interface PageProps {
  params: Promise<{ orderId: string }>;
}

export default async function AdminOrderDetailPage({ params }: Readonly<PageProps>) {
  const { orderId } = await params;
  const order = getOrderWithItems(orderId);

  if (!order) {
    notFound();
  }

  const student = getStudentById(order.studentId);
  const isPaid = order.paymentStatus === "success" || order.status === "paid";

  return (
    <DashboardShell
      role="admin"
      userName={ADMIN_USER.name}
      userEmail={ADMIN_USER.email}
     
      pageTitle={`Order &bull; ${order.orderNumber}`}
      pageDescription="Inspect enrolled items, payment method, customer details, and transaction receipts"
      breadcrumbs={[
        { label: "Dashboard", href: "/admin" },
        { label: "Orders", href: "/admin/orders" },
        { label: order.orderNumber, href: "" },
      ]}
    >
      <div className="space-y-8">
        {/* Header Bar */}
        <div className="bg-surface rounded-xl border border-border p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Link
                href="/admin/orders"
                className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Back to Orders
              </Link>
              <Badge variant={isPaid ? "secondary" : "outline"} className="text-[10px]">
                {order.paymentStatus.toUpperCase()}
              </Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-mono">
              {order.orderNumber}
            </h1>
            <p className="text-xs text-muted-foreground">
              Placed on {new Date(order.createdAt).toLocaleString()} &bull; Order ID: {order.id}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-foreground">{formatPrice(order.total)}</span>
          </div>
        </div>

        {/* Customer & Payment Method Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Customer Info Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-bold">Customer Profile</CardTitle>
              <User className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent className="space-y-3 pt-2 text-xs sm:text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Full Name:</span>
                <span className="font-semibold text-foreground">
                  {student?.name ?? order.studentId}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Email:</span>
                <span className="font-semibold text-foreground">
                  {student?.email ?? "student@example.com"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Student ID:</span>
                <Link
                  href={`/admin/students/${order.studentId}`}
                  className="font-mono text-primary hover:underline font-semibold"
                >
                  {order.studentId} &rarr;
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Payment Details Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-bold">Payment & Settlement</CardTitle>
              <CreditCard className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent className="space-y-3 pt-2 text-xs sm:text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Payment Method:</span>
                <span className="font-semibold text-foreground">
                  {order.paymentMethod ? order.paymentMethod.toUpperCase() : "MANUAL BANK TRANSFER"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Currency:</span>
                <span className="font-semibold text-foreground">PKR (Pakistani Rupees)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Fulfillment:</span>
                <Badge variant="secondary" className="text-[10px]">
                  {order.status.toUpperCase()}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Items Table */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold tracking-tight">Order Line Items</h2>
          <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold">Course Item</th>
                    <th className="p-4 font-semibold">Unit Price</th>
                    <th className="p-4 font-semibold">Quantity</th>
                    <th className="p-4 font-semibold text-right">Line Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {order.items.map((item: { id: string; price: number; courseId: string; course?: { title: string; instructor?: { name: string } | null } | null }) => (
                    <tr key={item.id} className="hover:bg-surface-muted/30 transition-colors">
                      <td className="p-4">
                        <p className="font-semibold text-foreground">
                          {item.course?.title ?? item.courseId}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Instructor: {item.course?.instructor?.name ?? "Lead Instructor"}
                        </p>
                      </td>
                      <td className="p-4 text-muted-foreground">{formatPrice(item.price)}</td>
                      <td className="p-4 text-muted-foreground">1</td>
                      <td className="p-4 text-right font-bold text-foreground">
                        {formatPrice(item.price)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total Row */}
            <div className="p-4 bg-surface-muted/30 border-t border-border flex justify-end">
              <div className="space-y-1 text-right text-xs sm:text-sm">
                <div className="flex justify-between gap-8 text-muted-foreground">
                  <span>Subtotal:</span>
                  <span>{formatPrice(order.total)}</span>
                </div>
                <div className="flex justify-between gap-8 font-bold text-base text-foreground pt-1 border-t border-border">
                  <span>Total (PKR):</span>
                  <span>{formatPrice(order.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
