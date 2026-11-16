export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: "student" | "instructor" | "admin" | "super-admin";
  status: "active" | "inactive" | "pending" | "completed";
  joinedAt: string;
  createdAt?: string;
}

export interface Instructor {
  id: string;
  name: string;
  slug: string;
  email: string;
  avatar?: string;
  headline: string;
  title?: string;
  bio: string;
  expertise: string[];
  rating: number;
  reviewCount: number;
  studentCount: number;
  courseCount: number;
  joinedAt: string;
  social?: {
    website?: string;
    linkedin?: string;
    twitter?: string;
  };
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
  courseCount: number;
  color: string;
}

export interface Lesson {
  id: string;
  title: string;
  slug?: string;
  type: "video" | "text" | "resource" | "quiz" | "assignment";
  duration: number; // minutes
  order: number;
  isPreview: boolean;
  isCompleted?: boolean;
  description?: string;
  sectionId?: string;
  resources?: LessonResource[];
}

export interface LessonResource {
  id: string;
  name: string;
  type: "pdf" | "link" | "file" | "image";
  url?: string;
  size?: string;
}

export interface CourseSection {
  id: string;
  courseId?: string;
  title: string;
  order: number;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  category?: Category | null;
  instructorId: string;
  instructor?: Instructor | null;
  shortDescription: string;
  description: string;
  image: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  salePrice?: number | null;
  duration: number; // minutes
  lessonCount: number;
  sectionCount: number;
  rating: number;
  reviewCount: number;
  studentCount: number;
  status: "draft" | "pending-review" | "approved" | "published" | "archived";
  isFree: boolean;
  isFeatured: boolean;
  certificate: boolean;
  language: string;
  requirements: string[];
  learningOutcomes: string[];
  audience: string;
  sections: CourseSection[];
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

export interface Review {
  id: string;
  courseId: string;
  studentId: string;
  studentName: string;
  studentAvatar?: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  createdAt?: string;
  verifiedPurchase: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image?: string;
  course?: string;
  courseName?: string;
  rating: number;
  featured: boolean;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  articleCount?: number;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  authorAvatar?: string;
  category: BlogCategory;
  tags: string[];
  publishedAt: string;
  readingTime: number;
  featured: boolean;
  status?: "published" | "draft" | "review";
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  course?: Course;
  status: "active" | "completed" | "expired" | "cancelled";
  enrolledAt: string;
  completedAt?: string;
  progress: number; // 0-100
  lastAccessedAt?: string;
  certificateId?: string;
}

export interface Quiz {
  id: string;
  courseId: string;
  lessonId?: string;
  title: string;
  description: string;
  questionCount: number;
  timeLimit?: number; // minutes
  passingScore: number;
  attemptsAllowed: number;
}

export interface QuizQuestion {
  id: string;
  quizId: string;
  question: string;
  type: "multiple-choice" | "true-false";
  options: string[];
  correctAnswerIndex: number;
  points: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  score: number;
  total: number;
  passed: boolean;
  startedAt: string;
  completedAt?: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  lessonId?: string;
  title: string;
  instructions: string;
  dueDate?: string;
  points: number;
  submissionType: "text" | "file" | "both";
}

export interface AssignmentSubmission {
  id: string;
  assignmentId: string;
  studentId: string;
  submissionText?: string;
  submittedAt: string;
  status: "submitted" | "graded" | "returned";
  grade?: number;
  feedback?: string;
  gradedAt?: string;
}

export interface Certificate {
  id: string;
  studentId: string;
  courseId: string;
  course?: Course | null;
  certificateNumber: string;
  issuedAt: string;
  downloadUrl?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  studentId: string;
  student?: User;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  currency: string;
  paymentMethod?: "bank-transfer" | "easypaisa" | "jazzcash" | "manual";
  status: "pending" | "paid" | "failed" | "cancelled" | "refunded";
  paymentStatus: "pending" | "success" | "failed" | "refunded";
  createdAt: string;
  manualPaymentReference?: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  courseId: string;
  course?: Course;
  price: number;
  quantity?: number;
}

export interface Payment {
  id: string;
  orderId: string;
  order?: Order;
  method: "bank-transfer" | "easypaisa" | "jazzcash" | "manual";
  amount: number;
  status: "pending" | "success" | "failed" | "refunded" | "completed";
  reference?: string;
  submittedAt: string;
  reviewedAt?: string;
  reviewerNotes?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  link?: string;
  createdAt: string;
}

export interface InstructorApplication {
  id: string;
  applicantName: string;
  applicantEmail: string;
  expertise: string;
  experience: string;
  portfolio?: string;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
  reviewedAt?: string;
  reviewerNotes?: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: "percentage" | "fixed";
  value: number;
  minPurchase?: number;
  maxDiscount?: number;
  usageLimit?: number;
  usedCount: number;
  expiresAt?: string;
  active: boolean;
}

export interface ReportMetric {
  label: string;
  value: string | number;
  change?: string;
  trend: "up" | "down" | "neutral";
}

export interface ActivityRecord {
  id: string;
  actor: string;
  action: string;
  target: string;
  time: string;
  type: "info" | "success" | "warning" | "error";
}

export interface StudentNote {
  id: string;
  studentId: string;
  courseId: string;
  lessonId: string;
  courseTitle: string;
  lessonTitle: string;
  content: string;
  timestampSeconds?: number;
  createdAt: string;
  updatedAt: string;
}

export interface InstructorEarning {
  id: string;
  instructorId: string;
  period: string;
  courseId: string;
  courseTitle: string;
  studentCount: number;
  grossRevenue: number;
  platformFee: number;
  netEarnings: number;
  status: "pending" | "paid" | "processing";
  payoutDate?: string;
}

/* ==========================================================================
   CMS Domain Types
   ========================================================================== */

export interface CmsRevision {
  id: string;
  version: number;
  author: string;
  timestamp: string;
  createdAt?: string;
  changeSummary: string;
  summary?: string;
  status: string;
}

export interface CmsPageSection {
  id: string;
  type: "hero" | "features" | "courses" | "testimonials" | "faq" | "cta" | "rich-text" | "banner";
  title: string;
  order: number;
  enabled: boolean;
  content?: Record<string, string | number | boolean | string[]>;
}

export interface CmsPage {
  id: string;
  title: string;
  slug: string;
  status: "draft" | "review" | "published" | "scheduled" | "archived";
  author: string;
  sectionsCount: number;
  sections?: CmsPageSection[];
  seoTitle: string;
  seoDescription: string;
  metaTitle?: string;
  metaDescription?: string;
  publishedAt?: string;
  updatedAt: string;
  createdAt: string;
  revisions: CmsRevision[];
}

export interface CmsHomepageSection {
  id: string;
  key: string;
  name: string;
  title?: string;
  type?: string;
  description: string;
  subtitle?: string;
  enabled: boolean;
  isEnabled?: boolean;
  order: number;
  lastEdited: string;
}

export interface CmsNavigationItem {
  id: string;
  label: string;
  href: string;
  order: number;
  isExternal: boolean;
  visible?: boolean;
}

export interface CmsNavigationMenu {
  id: string;
  name: string;
  title?: string;
  location: "header" | "footer";
  items: CmsNavigationItem[];
}

export interface CmsMediaAsset {
  id: string;
  name: string;
  filename: string;
  url: string;
  type: "image" | "document" | "video";
  mimeType: string;
  size: string;
  fileSizeBytes?: number;
  dimensions?: { width: number; height: number };
  width?: number;
  height?: number;
  altText: string;
  uploadedAt: string;
  usageCount: number;
}

export interface CmsFaq {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  status?: "published" | "draft";
}

export type PaginatedResult<T> = {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};
