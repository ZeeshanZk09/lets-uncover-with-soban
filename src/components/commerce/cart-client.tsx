"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, ChevronLeft, ShoppingCart, Tag, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/formatters";
import { getCouponByCode, getCourseById, type Course } from "@/lib/mock-data";
import { ROUTES } from "@/lib/constants";

interface CartItemState {
  courseId: string;
  qty: number;
}

interface CartClientProps {
  initialItems?: CartItemState[];
}

const DEFAULT_CART_ITEMS: CartItemState[] = [
  { courseId: "crs-1", qty: 1 },
  { courseId: "crs-6", qty: 1 },
];

export function CartClient({ initialItems = DEFAULT_CART_ITEMS }: CartClientProps) {
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItemState[]>(initialItems);

  const courses = cartItems
    .map((item) => {
      const course = getCourseById(item.courseId);
      return course ? { ...course, qty: item.qty } : null;
    })
    .filter((c): c is (Course & { qty: number }) => c !== null);

  const subtotal = courses.reduce(
    (acc, c) => acc + (c.salePrice ?? c.price) * c.qty,
    0,
  );
  const discount = appliedCoupon ? 500 : 0;
  const total = Math.max(0, subtotal - discount);

  const removeItem = (courseId: string) => {
    setCartItems((prev) => prev.filter((i) => i.courseId !== courseId));
  };

  const applyCoupon = () => {
    setCouponError(null);
    if (!couponCode.trim()) return;
    const coupon = getCouponByCode(couponCode.trim().toUpperCase());
    if (coupon && coupon.active) {
      setAppliedCoupon(coupon.code);
    } else {
      setCouponError("Invalid coupon code. Try SAVE500 or WELCOME10");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto max-w-md px-4 sm:px-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-6 mx-auto">
            <ShoppingCart className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground text-sm mb-6">
            Looks like you haven&apos;t added any courses to your shopping cart yet.
          </p>
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href={ROUTES.public.courses}>
              Explore Course Catalog &rarr;
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Items List */}
      <div className="lg:col-span-8 space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-border">
          <h2 className="text-lg font-semibold tracking-tight">
            Enrolling In ({courses.length} {courses.length === 1 ? "Course" : "Courses"})
          </h2>
          <Link
            href={ROUTES.public.courses}
            className="text-xs font-medium text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Continue browsing
          </Link>
        </div>

        <div className="space-y-3">
          {courses.map((course) => {
            const salePrice = course.salePrice ?? course.price;
            const isDiscounted =
              course.salePrice != null && course.salePrice < course.price;

            return (
              <div
                key={course.id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-input bg-card p-4 shadow-sm transition-all hover:border-primary/30"
              >
                <div className="relative h-24 w-full sm:w-36 rounded-lg overflow-hidden shrink-0 bg-muted">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <Badge variant="secondary" className="text-[10px] font-medium mb-1">
                    {course.category?.name ?? "General"}
                  </Badge>
                  <h3 className="text-sm font-semibold text-foreground line-clamp-1 hover:text-primary transition-colors">
                    <Link href={`/course/${course.slug}`}>{course.title}</Link>
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Instructor: <span className="font-medium text-foreground">{course.instructor?.name}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Lifetime access &bull; Certificate included
                  </p>
                </div>

                <div className="flex items-center justify-between sm:flex-col sm:items-end sm:justify-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-border">
                  <div className="text-left sm:text-right">
                    <span className="font-bold text-base text-foreground">
                      {formatPrice(salePrice)}
                    </span>
                    {isDiscounted && (
                      <span className="text-xs text-muted-foreground line-through block">
                        {formatPrice(course.price)}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(course.id)}
                    className="p-1.5 text-muted-foreground hover:text-destructive rounded-md hover:bg-destructive/10 transition-colors"
                    aria-label={`Remove ${course.title} from cart`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Summary & Coupon */}
      <div className="lg:col-span-4">
        <div className="rounded-xl border border-input bg-card p-6 sticky top-24 shadow-sm space-y-5">
          <h2 className="text-lg font-bold tracking-tight pb-3 border-b border-border">
            Order Summary
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Standard Price</span>
              <span className="font-medium text-foreground">{formatPrice(subtotal)}</span>
            </div>

            {appliedCoupon && (
              <div className="flex justify-between text-emerald-600 font-medium">
                <span className="flex items-center gap-1">
                  <Tag className="h-3.5 w-3.5" /> Voucher ({appliedCoupon})
                </span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}

            <div className="flex justify-between items-baseline text-base font-bold border-t border-border pt-3">
              <span>Total Payable</span>
              <span className="text-xl font-extrabold text-primary">
                {formatPrice(total)}
              </span>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-border">
            <label
              htmlFor="coupon-input"
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block"
            >
              Discount Coupon
            </label>
            <div className="flex gap-2">
              <input
                id="coupon-input"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="e.g. SAVE500"
                className="flex-1 h-9 rounded-md border border-input bg-background px-3 py-1 text-xs uppercase focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button size="sm" type="button" onClick={applyCoupon}>
                Apply
              </Button>
            </div>

            {appliedCoupon && (
              <p className="text-xs text-emerald-600 flex items-center gap-1 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Voucher {appliedCoupon} applied! (PKR 500 off)
              </p>
            )}

            {couponError && (
              <p className="text-xs text-destructive font-medium">{couponError}</p>
            )}

            <div className="flex items-center gap-2 pt-1 text-[11px] text-muted-foreground">
              <span>Suggested:</span>
              <button
                type="button"
                onClick={() => setCouponCode("SAVE500")}
                className="font-semibold text-primary hover:underline"
              >
                SAVE500
              </button>
              <span>or</span>
              <button
                type="button"
                onClick={() => setCouponCode("WELCOME10")}
                className="font-semibold text-primary hover:underline"
              >
                WELCOME10
              </button>
            </div>
          </div>

          <Button asChild size="lg" className="w-full text-sm font-semibold shadow-sm">
            <Link href={ROUTES.commerce.checkout} className="flex items-center justify-center gap-2">
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>

          <div className="space-y-2 text-center text-xs text-muted-foreground pt-2">
            <p className="flex items-center justify-center gap-1">
              <span>🔒 256-bit encrypted checkout</span>
            </p>
            <p>Guaranteed 7-day money-back refund policy</p>
          </div>
        </div>
      </div>
    </div>
  );
}
