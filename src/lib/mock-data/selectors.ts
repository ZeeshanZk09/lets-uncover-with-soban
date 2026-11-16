import type { Course, BlogArticle, Order, Payment, User } from "@/types";
import { COURSES } from "./courses";
import { BLOG_ARTICLES } from "./blog";
import { ORDERS } from "./orders";
import { PAYMENTS } from "./orders";
import { ENROLLMENTS } from "./students";
import { formatPrice } from "../formatters";

export interface FilterOptions {
  search?: string;
  category?: string;
  level?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "featured" | "newest" | "price-low" | "price-high" | "rating";
  page?: number;
  pageSize?: number;
}

export function filterCourses(options: FilterOptions = {}) {
  let results = COURSES.filter((c) => c.status === "published");

  if (options.search) {
    const q = options.search.toLowerCase();
    results = results.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }

  if (options.category) {
    results = results.filter((c) => c.categoryId === options.category);
  }

  if (options.level) {
    results = results.filter((c) => c.level === options.level);
  }

  if (options.minPrice !== undefined) {
    results = results.filter((c) => c.price >= options.minPrice!);
  }

  if (options.maxPrice !== undefined) {
    results = results.filter((c) => c.price <= options.maxPrice!);
  }

  const sort = options.sort ?? "featured";
  results = [...results].sort((a, b) => {
    switch (sort) {
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "price-low":
        return (a.salePrice ?? a.price) - (b.salePrice ?? b.price);
      case "price-high":
        return (b.salePrice ?? b.price) - (a.salePrice ?? a.price);
      case "rating":
        return b.rating - a.rating;
      case "featured":
      default:
        return Number(b.isFeatured) - Number(a.isFeatured) ||
          b.rating - a.rating;
    }
  });

  const page = options.page ?? 1;
  const pageSize = options.pageSize ?? 12;
  const total = results.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = results.slice(start, start + pageSize);

  return {
    data,
    total,
    page,
    pageSize,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}

export interface ArticleFilterOptions {
  search?: string;
  category?: string;
  page?: number;
  pageSize?: number;
}

export function filterArticles(options: ArticleFilterOptions = {}) {
  let results = BLOG_ARTICLES;

  if (options.search) {
    const q = options.search.toLowerCase();
    results = results.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }

  if (options.category) {
    results = results.filter((a) => a.category.slug === options.category);
  }

  const page = options.page ?? 1;
  const pageSize = options.pageSize ?? 9;
  const total = results.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = results.slice(start, start + pageSize);

  return {
    data,
    total,
    page,
    pageSize,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}

export interface OrderFilterOptions {
  search?: string;
  status?: string;
  paymentStatus?: string;
  page?: number;
  pageSize?: number;
}

export function filterOrders(options: OrderFilterOptions = {}) {
  let results = ORDERS;

  if (options.search) {
    const q = options.search.toLowerCase();
    results = results.filter(
      (o) =>
        o.orderNumber.toLowerCase().includes(q) ||
        o.status.toLowerCase().includes(q),
    );
  }

  if (options.status) {
    results = results.filter((o) => o.status === options.status);
  }

  if (options.paymentStatus) {
    results = results.filter((o) => o.paymentStatus === options.paymentStatus);
  }

  results = [...results].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  const page = options.page ?? 1;
  const pageSize = options.pageSize ?? 10;
  const total = results.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = results.slice(start, start + pageSize);

  return {
    data,
    total,
    page,
    pageSize,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
}

export function getDashboardStats() {
  const publishedCourses = COURSES.filter((c) => c.status === "published");
  const totalStudents = ENROLLMENTS.reduce(
    (acc, e) => (e.status === "active" ? acc + 1 : acc),
    0,
  );
  const totalOrders = ORDERS.reduce((acc, o) => acc + o.total, 0);
  const paidOrders = ORDERS.filter((o) => o.paymentStatus === "success");
  const revenue = paidOrders.reduce((acc, o) => acc + o.total, 0);

  return {
    totalCourses: publishedCourses.length,
    totalStudents,
    totalOrders: ORDERS.length,
    totalRevenue: formatPrice(revenue),
    pendingPayments: ORDERS.filter((o) => o.paymentStatus === "pending")
      .length,
  };
}

export function getInstructorStats(instructorId: string) {
  const courses = COURSES.filter((c) => c.instructorId === instructorId);
  const publishedCourses = courses.filter((c) => c.status === "published");
  const totalStudents = courses.reduce(
    (acc, c) => acc + c.studentCount,
    0,
  );
  const totalEnrollments = ENROLLMENTS.filter((e) =>
    courses.some((c) => c.id === e.courseId),
  ).length;
  const avgRating =
    courses.length > 0
      ? Number(
          (courses.reduce((acc, c) => acc + c.rating, 0) / courses.length).toFixed(1),
        )
      : 0;

  return {
    totalCourses: courses.length,
    publishedCourses: publishedCourses.length,
    totalStudents,
    totalEnrollments,
    averageRating: avgRating,
  };
}

export function calculateProgress(completed: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}

export function formatCurrency(amount: number) {
  return formatPrice(amount);
}

export function getPaymentStatusLabel(status: string) {
  const labels: Record<string, string> = {
    pending: "Pending",
    success: "Successful",
    failed: "Failed",
    refunded: "Refunded",
  };
  return labels[status] ?? status;
}

export function getOrderStatusLabel(status: string) {
  const labels: Record<string, string> = {
    pending: "Pending",
    paid: "Paid",
    failed: "Failed",
    cancelled: "Cancelled",
    refunded: "Refunded",
  };
  return labels[status] ?? status;
}
