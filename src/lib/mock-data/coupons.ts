import type { Coupon } from "@/types";

export const COUPONS: Coupon[] = [
  {
    id: "cpn-1",
    code: "WELCOME10",
    type: "percentage",
    value: 10,
    minPurchase: 2000,
    maxDiscount: 500,
    usageLimit: 1000,
    usedCount: 142,
    expiresAt: "2025-12-31",
    active: true,
  },
  {
    id: "cpn-2",
    code: "SAVE500",
    type: "fixed",
    value: 500,
    minPurchase: 3000,
    usageLimit: 500,
    usedCount: 87,
    expiresAt: "2025-06-30",
    active: true,
  },
];

export function getCouponByCode(code: string) {
  return COUPONS.find((c) => c.code === code) ?? null;
}

export function getActiveCoupons() {
  return COUPONS.filter((c) => c.active);
}
