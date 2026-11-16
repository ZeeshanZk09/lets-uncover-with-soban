"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  CheckCircle2,
  XCircle,
  Eye,
  X,
  Building,
  Calendar,
  AlertCircle,
  DollarSign,
} from "lucide-react";
import type { Payment } from "@/types";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface ManualPaymentsClientProps {
  initialPayments: Payment[];
}

export function ManualPaymentsClient({
  initialPayments,
}: Readonly<ManualPaymentsClientProps>) {
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const handleApprove = (id: string) => {
    setPayments(
      payments.map((p) => (p.id === id ? { ...p, status: "completed" } : p))
    );
    setNotification("Payment approved! Course enrollment granted to student.");
    setTimeout(() => setNotification(null), 3000);
    setSelectedPayment(null);
  };

  const handleReject = (id: string) => {
    setPayments(
      payments.map((p) => (p.id === id ? { ...p, status: "failed" } : p))
    );
    setNotification("Payment marked as rejected.");
    setTimeout(() => setNotification(null), 3000);
    setSelectedPayment(null);
  };

  return (
    <div className="space-y-6">
      {notification && (
        <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-xl text-xs font-semibold text-green-700 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="h-4 w-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* Manual Review Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
              <tr>
                <th className="p-4 font-semibold">Reference ID</th>
                <th className="p-4 font-semibold">Order</th>
                <th className="p-4 font-semibold">Amount (PKR)</th>
                <th className="p-4 font-semibold">Method</th>
                <th className="p-4 font-semibold">Submitted On</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Review Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-xs text-muted-foreground">
                    No manual payment requests currently in verification queue.
                  </td>
                </tr>
              ) : (
                payments.map((p) => {
                  const isCompleted = p.status === "completed";
                  const isPending = p.status === "pending";

                  return (
                    <tr key={p.id} className="hover:bg-surface-muted/30 transition-colors">
                      <td className="p-4 font-mono font-semibold text-foreground">
                        {p.reference ?? p.id}
                      </td>

                      <td className="p-4 font-mono text-xs">
                        <Link
                          href={`/admin/orders/${p.orderId}`}
                          className="text-primary hover:underline"
                        >
                          {p.orderId}
                        </Link>
                      </td>

                      <td className="p-4 font-bold text-foreground">
                        {formatPrice(p.amount)}
                      </td>

                      <td className="p-4 text-xs text-muted-foreground uppercase">
                        {p.method}
                      </td>

                      <td className="p-4 text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(p.submittedAt).toLocaleDateString()}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        <Badge
                          variant={isCompleted ? "secondary" : isPending ? "outline" : "destructive"}
                          className="text-[10px]"
                        >
                          {p.status.toUpperCase()}
                        </Badge>
                      </td>

                      <td className="p-4 text-right whitespace-nowrap">
                        <button
                          onClick={() => setSelectedPayment(p)}
                          className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-surface-muted transition-colors inline-flex items-center gap-1 text-foreground"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Inspect Receipt</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inspect Receipt Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-surface rounded-2xl border border-border shadow-2xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground">
                  Verify Manual Transfer
                </h3>
                <p className="text-xs text-muted-foreground font-mono">
                  Ref: {selectedPayment.reference ?? selectedPayment.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedPayment(null)}
                className="p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Receipt Preview Canvas */}
            <div className="rounded-xl border border-dashed border-border bg-surface-muted/40 p-5 text-center space-y-2">
              <Building className="h-8 w-8 mx-auto text-primary" />
              <p className="text-xs font-semibold text-foreground">
                Manual Transfer Deposit Slip & Reference
              </p>
              <div className="text-[11px] text-muted-foreground space-y-1 pt-1">
                <p>Transfer Amount: <strong>{formatPrice(selectedPayment.amount)}</strong></p>
                <p>Destination: <strong>Meezan Bank Ltd &bull; Lets Uncover Account</strong></p>
                <p>Transaction Time: <strong>{new Date(selectedPayment.submittedAt).toLocaleString()}</strong></p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border gap-2">
              <button
                onClick={() => handleReject(selectedPayment.id)}
                className="px-4 py-2 rounded-lg border border-red-500/30 text-red-600 hover:bg-red-500/10 text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
              >
                <XCircle className="h-4 w-4" />
                <span>Reject</span>
              </button>

              <button
                onClick={() => handleApprove(selectedPayment.id)}
                className="px-5 py-2 rounded-lg bg-green-600 text-white text-xs font-semibold hover:bg-green-700 transition-colors inline-flex items-center gap-1.5 shadow-sm"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Approve & Enroll</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
