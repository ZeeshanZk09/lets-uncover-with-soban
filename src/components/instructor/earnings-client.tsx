"use client";

import React, { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  Download,
  Building,
  CreditCard,
  CheckCircle2,
  X,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/formatters";

interface EarningsClientProps {
  instructorCourses: {
    id: string;
    title: string;
    studentsCount: number;
    price: number;
    totalRevenue: number;
  }[];
  totalGrossRevenue: number;
}

export function EarningsClient({
  instructorCourses,
  totalGrossRevenue,
}: Readonly<EarningsClientProps>) {
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState<number>(45000);
  const [payoutMethod, setPayoutMethod] = useState<"bank" | "jazzcash" | "easypaisa">("bank");
  const [payoutSuccess, setPayoutSuccess] = useState(false);

  const availableBalance = Math.round(totalGrossRevenue * 0.75); // simulated 75% instructor share
  const pendingClearance = 24500;
  const totalWithdrawn = 180000;

  const [payoutHistory, setPayoutHistory] = useState([
    {
      id: "po-1",
      date: "2024-02-01",
      method: "Meezan Bank Ltd (PK00MEZN...)",
      amount: 60000,
      status: "Completed",
    },
    {
      id: "po-2",
      date: "2024-01-05",
      method: "Meezan Bank Ltd (PK00MEZN...)",
      amount: 120000,
      status: "Completed",
    },
  ]);

  const handleRequestPayout = (e: React.FormEvent) => {
    e.preventDefault();
    if (payoutAmount <= 0) return;

    setPayoutSuccess(true);
    setPayoutHistory([
      {
        id: `po-${Date.now()}`,
        date: new Date().toISOString().split("T")[0]!,
        method:
          payoutMethod === "bank"
            ? "Meezan Bank (PK34MEZN...)"
            : payoutMethod === "jazzcash"
            ? "JazzCash (0300-XXXXXXX)"
            : "Easypaisa (0312-XXXXXXX)",
        amount: payoutAmount,
        status: "Processing",
      },
      ...payoutHistory,
    ]);

    setTimeout(() => {
      setPayoutSuccess(false);
      setIsPayoutModalOpen(false);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Available for Payout
            </CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{formatPrice(availableBalance)}</p>
            <button
              onClick={() => setIsPayoutModalOpen(true)}
              className="mt-3 w-full py-1.5 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
              <span>Request Payout</span>
            </button>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Gross Lifetime Revenue
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatPrice(totalGrossRevenue)}</p>
            <p className="text-xs text-muted-foreground mt-1">Across all published courses</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Pending Clearance
            </CardTitle>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-amber-600">{formatPrice(pendingClearance)}</p>
            <p className="text-xs text-muted-foreground mt-1">Clears in 7 business days</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Total Withdrawn
            </CardTitle>
            <ShieldCheck className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatPrice(totalWithdrawn)}</p>
            <p className="text-xs text-muted-foreground mt-1">Disbursed via bank transfer</p>
          </CardContent>
        </Card>
      </div>

      {/* Course Revenue Breakdown Table */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold tracking-tight">Course Revenue Breakdown</h2>
        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Course Title</th>
                  <th className="p-4 font-semibold">Active Students</th>
                  <th className="p-4 font-semibold">Unit Price</th>
                  <th className="p-4 font-semibold text-right">Gross Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {instructorCourses.map((c) => (
                  <tr key={c.id} className="hover:bg-surface-muted/30 transition-colors">
                    <td className="p-4 font-semibold text-foreground">{c.title}</td>
                    <td className="p-4 text-muted-foreground">{c.studentsCount} students</td>
                    <td className="p-4 text-muted-foreground">{formatPrice(c.price)}</td>
                    <td className="p-4 text-right font-bold text-foreground">
                      {formatPrice(c.totalRevenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Payout History Table */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold tracking-tight">Payout & Disbursement History</h2>
        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface-muted/60 border-b border-border text-xs text-muted-foreground uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-semibold">Transaction ID</th>
                  <th className="p-4 font-semibold">Date</th>
                  <th className="p-4 font-semibold">Payout Destination</th>
                  <th className="p-4 font-semibold">Amount</th>
                  <th className="p-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {payoutHistory.map((po) => (
                  <tr key={po.id} className="hover:bg-surface-muted/30 transition-colors">
                    <td className="p-4 font-mono text-xs text-muted-foreground">{po.id}</td>
                    <td className="p-4 text-xs text-muted-foreground">{po.date}</td>
                    <td className="p-4 text-xs text-foreground font-medium">{po.method}</td>
                    <td className="p-4 font-bold text-foreground">{formatPrice(po.amount)}</td>
                    <td className="p-4 text-right">
                      <Badge
                        variant={po.status === "Completed" ? "secondary" : "outline"}
                        className="text-[10px]"
                      >
                        {po.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Payout Request Modal */}
      {isPayoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-surface rounded-2xl border border-border shadow-2xl max-w-md w-full p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-foreground">Request Instructor Payout</h3>
              <button
                onClick={() => setIsPayoutModalOpen(false)}
                className="p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {payoutSuccess && (
              <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-xs font-semibold text-green-700 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                <span>Payout request queued! Processing within 24–48 hours.</span>
              </div>
            )}

            <form onSubmit={handleRequestPayout} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">Payout Method</label>
                <select
                  value={payoutMethod}
                  onChange={(e) => setPayoutMethod(e.target.value as "bank" | "jazzcash" | "easypaisa")}
                  className="w-full text-xs sm:text-sm p-2.5 rounded-lg border border-input bg-background"
                >
                  <option value="bank">Pakistani Bank Account (IBAN)</option>
                  <option value="jazzcash">JazzCash Mobile Wallet</option>
                  <option value="easypaisa">Easypaisa Mobile Wallet</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-foreground">
                  Withdrawal Amount (PKR) &bull; Max: {formatPrice(availableBalance)}
                </label>
                <input
                  type="number"
                  min="5000"
                  max={availableBalance}
                  step="1000"
                  value={payoutAmount}
                  onChange={(e) => setPayoutAmount(Number(e.target.value))}
                  className="w-full text-sm p-2.5 rounded-lg border border-input bg-background font-bold text-primary"
                />
              </div>

              <div className="p-3 bg-surface-muted rounded-lg text-[11px] text-muted-foreground space-y-1">
                <p>Destination: <strong>Meezan Bank Ltd &bull; Account: Soban Tariq</strong></p>
                <p>IBAN: <strong>PK34MEZN0001020304050607</strong></p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPayoutModalOpen(false)}
                  className="px-4 py-2 text-xs rounded-lg border border-border hover:bg-surface-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={payoutAmount <= 0 || payoutAmount > availableBalance}
                  className="px-5 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  Confirm Payout
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
