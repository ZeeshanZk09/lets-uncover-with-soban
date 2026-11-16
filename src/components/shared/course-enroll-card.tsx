"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ShoppingCart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, formatDuration } from "@/lib/formatters";
import type { Course } from "@/types";

interface CourseEnrollCardProps {
  course: Course;
}

export function CourseEnrollCard({ course }: CourseEnrollCardProps) {
  const [addedToCart, setAddedToCart] = useState(false);
  const salePrice = course.salePrice ?? course.price;
  const isDiscounted = course.salePrice != null && course.salePrice < course.price;

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  return (
    <div className="rounded-2xl border border-input bg-surface p-6 shadow-sm sticky top-24">
      <div className="mb-6">
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-bold tracking-tight text-foreground">
            {formatPrice(salePrice)}
          </span>
          {isDiscounted && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(course.price)}
            </span>
          )}
        </div>
        {isDiscounted && (
          <span className="inline-block rounded-md bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300 px-2 py-0.5 text-xs font-semibold">
            Save {formatPrice(course.price - (course.salePrice ?? 0))}
          </span>
        )}
      </div>

      <div className="space-y-3">
        <Button asChild className="w-full py-3 text-base font-semibold shadow-sm">
          <Link href="/checkout">
            Enroll in This Course <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
        <Button
          variant="outline"
          className="w-full"
          onClick={handleAddToCart}
        >
          {addedToCart ? (
            <span className="flex items-center gap-1.5 text-green-600 font-medium">
              <Check className="h-4 w-4" /> Added to Cart!
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </span>
          )}
        </Button>
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
          What&apos;s Included
        </h3>
        <ul className="space-y-2.5 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <Check className="h-4 w-4 shrink-0 text-primary" />
            <span>{course.lessonCount} video & practical lessons</span>
          </li>
          <li className="flex items-center gap-2">
            <Check className="h-4 w-4 shrink-0 text-primary" />
            <span>{course.sectionCount} organized modules</span>
          </li>
          <li className="flex items-center gap-2">
            <Check className="h-4 w-4 shrink-0 text-primary" />
            <span>{formatDuration(course.duration)} of training</span>
          </li>
          {course.certificate && (
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-primary" />
              <span>Verifiable digital certificate</span>
            </li>
          )}
          <li className="flex items-center gap-2">
            <Check className="h-4 w-4 shrink-0 text-primary" />
            <span>Direct instructor Q&A support</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
