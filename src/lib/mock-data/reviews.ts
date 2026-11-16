import type { Review } from "@/types";

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    courseId: "crs-1",
    studentId: "std-1",
    studentName: "Ahmed Raza",
    studentAvatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    rating: 5,
    title: "Best course for getting clients",
    comment:
      "This course changed how I approach clients. I landed my first Fiverr order within two weeks of finishing it.",
    date: "2024-03-15",
    verifiedPurchase: true,
  },
  {
    id: "rev-2",
    courseId: "crs-1",
    studentId: "std-3",
    studentName: "Ali Hassan",
    studentAvatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    rating: 4,
    title: "Practical and straight to the point",
    comment:
      "Loved the proposal templates. The outreach module is exactly what I needed to start cold emailing.",
    date: "2024-04-20",
    verifiedPurchase: true,
  },
  {
    id: "rev-3",
    courseId: "crs-2",
    studentId: "std-2",
    studentName: "Fatima Noor",
    studentAvatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    rating: 5,
    title: "Google Ads made simple",
    comment:
      "I was intimidated by Google Ads, but this course broke it down clearly. Already running my first campaign.",
    date: "2024-04-01",
    verifiedPurchase: true,
  },
  {
    id: "rev-4",
    courseId: "crs-6",
    studentId: "std-5",
    studentName: "Usman Tariq",
    studentAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1272a8e396?w=400&q=80",
    rating: 5,
    title: "Went from zero to Top Rated",
    comment:
      "The gig SEO lessons alone were worth the price. My Fiverr gigs are finally getting impressions.",
    date: "2024-09-10",
    verifiedPurchase: true,
  },
  {
    id: "rev-5",
    courseId: "crs-10",
    studentId: "std-1",
    studentName: "Ahmed Raza",
    studentAvatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    rating: 4,
    title: "Great SEO fundamentals",
    comment:
      "Topic clusters clicked for me after this course. Wished there were more examples for local SEO.",
    date: "2024-07-10",
    verifiedPurchase: true,
  },
  {
    id: "rev-6",
    courseId: "crs-4",
    studentId: "std-4",
    studentName: "Zara Khan",
    studentAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    rating: 4,
    title: "Good intro to AI thumbnails",
    comment:
      "Helped me speed up my thumbnail workflow. The Figma assembly part was my favorite.",
    date: "2024-05-25",
    verifiedPurchase: true,
  },
  {
    id: "rev-7",
    courseId: "crs-7",
    studentId: "std-3",
    studentName: "Ali Hassan",
    studentAvatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    rating: 5,
    title: "YouTube roadmap that works",
    comment:
      "From niche selection to monetization, everything is covered. I've uploaded my first 10 videos.",
    date: "2024-06-18",
    verifiedPurchase: true,
  },
  {
    id: "rev-8",
    courseId: "crs-8",
    studentId: "std-4",
    studentName: "Zara Khan",
    studentAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    rating: 4,
    title: "Solid Shopify starter course",
    comment:
      "Got my store live. Payment and shipping setup was the most useful part for me.",
    date: "2024-05-10",
    verifiedPurchase: true,
  },
];

export function getReviewsForCourse(courseId: string) {
  return REVIEWS.filter((r) => r.courseId === courseId);
}

export function getAverageRating(courseId: string) {
  const reviews = getReviewsForCourse(courseId);
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return Number((sum / reviews.length).toFixed(1));
}
