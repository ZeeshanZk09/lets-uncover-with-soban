"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, Play } from "lucide-react";
import { formatPrice, formatDuration } from "@/lib/formatters";
import type { Course } from "@/types";
import { ROUTES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface CourseCardProps {
  course: Course;
  variant?: "default" | "compact";
}

export function CourseCard({ course, variant = "default" }: CourseCardProps) {
  const salePrice = course.salePrice ?? course.price;
  const isDiscounted = course.salePrice != null && course.salePrice < course.price;
  const href = ROUTES.public.course(course.slug);
  const isDefault = variant === "default";

  if (variant === "compact") {
    return (
      <Link
        href={href}
        className="flex items-center gap-4 rounded-xl border border-input bg-background p-3 hover:bg-surface-muted transition-colors group"
      >
        <Image
          src={course.image}
          alt={course.title}
          width={96}
          height={64}
          className="h-16 w-24 rounded-lg object-cover"
          priority={isDefault}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <Badge variant="outline" className="text-[10px]">
              {course.level}
            </Badge>
            {isDiscounted && (
              <Badge variant="destructive" className="text-[10px]">
                Sale
              </Badge>
            )}
          </div>
          <h3 className="mt-1 text-sm font-semibold leading-tight group-hover:text-primary transition-colors">
            {course.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-1">
            {course.shortDescription}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="font-semibold">{formatPrice(salePrice)}</span>
          {isDiscounted && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(course.price)}
            </span>
          )}
        </div>
      </Link>
    );
  }

  return (
    <Card className="hover:shadow-md transition-shadow group">
      <CardHeader className="pt-5">
        <div className="relative">
          <Image
            src={course.image}
            alt={course.title}
            className="aspect-[4/3] rounded-lg object-cover"
            fill
            sizes="(max-width: 768px) 40vw, (max-width: 1024px) 25vw, 18rem"
            priority={isDefault}
          />
          <div className="absolute top-2 left-2 flex gap-1">
            <Badge variant="outline" className="text-[10px]">
              {course.level}
            </Badge>
            {isDiscounted && (
              <Badge variant="destructive" className="text-[10px]">
                Sale
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-5">
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
            <span className="text-xs font-semibold">{course.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">
            ({course.reviewCount})
          </span>
        </div>
        <CardTitle className="text-base font-semibold leading-tight group-hover:text-primary transition-colors">
          {course.title}
        </CardTitle>
        <p className="text-xs text-muted-foreground line-clamp-2 mt-1 mb-3">
          {course.shortDescription}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
          <span>
            <Play className="h-3 w-3 mr-1" /> {formatDuration(course.duration)}
          </span>
          <span>{course.studentCount} students</span>
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex items-center justify-between">
          <span className="font-semibold">{formatPrice(salePrice)}</span>
          {isDiscounted && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(course.price)}
            </span>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
