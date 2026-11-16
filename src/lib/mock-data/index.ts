// Categories
export type { Category } from "@/types";
export {
  CATEGORIES,
  getAllCategories,
  getCategoryBySlug,
  getCategoryById,
} from "./categories";

// Instructors
export type { Instructor } from "@/types";
export {
  INSTRUCTORS,
  getInstructorBySlug,
  getInstructorById,
} from "./instructors";

// Courses
export type {
  Course,
  Lesson,
  CourseSection,
  LessonResource,
} from "@/types";
export {
  COURSES,
  getAllCourses,
  getPublishedCourses,
  getCourseBySlug,
  getCourseById,
  getCoursesByCategory,
  getCoursesByInstructor,
  getFeaturedCourses,
} from "./courses";

// Reviews
export type { Review } from "@/types";
export { REVIEWS, getReviewsForCourse, getAverageRating } from "./reviews";

// Testimonials
export type { Testimonial } from "@/types";
export { TESTIMONIALS, getFeaturedTestimonials } from "./testimonials";

// Students & Enrollments
export type { User, Enrollment } from "@/types";
export {
  STUDENTS,
  ENROLLMENTS,
  getStudentById,
  getEnrollmentsByStudent,
  getEnrollmentByStudentAndCourse,
  getEnrollmentWithCourse,
  getEnrollmentsByStudentWithCourses,
  getCompletedEnrollments,
  getActiveEnrollments,
} from "./students";

// Quizzes
export type { Quiz, QuizQuestion, QuizAttempt } from "@/types";
export {
  QUIZZES,
  QUIZ_QUESTIONS,
  QUIZ_ATTEMPTS,
  getQuizById,
  getQuizByCourseId,
  getQuizByLessonId,
  getQuestionsForQuiz,
  getAttemptsForQuiz,
  getAttemptsForStudentAndQuiz,
} from "./quizzes";

// Assignments
export type { Assignment, AssignmentSubmission } from "@/types";
export {
  ASSIGNMENTS,
  ASSIGNMENT_SUBMISSIONS,
  getAssignmentById,
  getAssignmentsForCourse,
  getSubmissionsForAssignment,
  getSubmissionForStudent,
  getSubmissionById,
} from "./assignments";

// Certificates
export type { Certificate } from "@/types";
export {
  CERTIFICATES,
  getCertificateById,
  getCertificatesForStudent,
  getCertificateByStudentAndCourse,
} from "./certificates";

// Orders & Payments
export type { Order, OrderItem, Payment } from "@/types";
export {
  ORDERS,
  getOrderById,
  getOrderWithItems,
  getOrdersByStudent,
  getOrdersForStudent,
  getOrderByOrderNumber,
  PAYMENTS,
  getPaymentById,
  getPaymentByOrderId,
  getPaymentsByMethod,
  getPendingPayments,
} from "./orders";

// Notifications
export type { Notification } from "@/types";
export {
  NOTIFICATIONS,
  getNotificationsForUser,
  getUnreadNotificationsForUser,
} from "./notifications";

// Instructor Applications
export type { InstructorApplication } from "@/types";
export {
  INSTRUCTOR_APPLICATIONS,
  getApplicationById,
  getApplicationById as getInstructorApplicationById,
} from "./applications";

// Activities
export type { ActivityRecord } from "@/types";
export { ACTIVITIES } from "./activities";

// Coupons
export type { Coupon } from "@/types";
export {
  COUPONS,
  getCouponByCode,
  getActiveCoupons,
} from "./coupons";

// Blog
export type { BlogArticle, BlogCategory } from "@/types";
export type Article = import("@/types").BlogArticle;
export {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  getAllArticles,
  getFeaturedArticles,
  getArticleBySlug,
  getArticlesByCategory,
  getArticlesByTag,
  getRecentArticles,
  getRelatedArticles,
  getAllBlogCategories,
  getBlogCategoryBySlug,
} from "./blog";

// CMS
export type {
  CmsPage,
  CmsHomepageSection,
  CmsNavigationMenu,
  CmsNavigationItem,
  CmsMediaAsset,
  CmsFaq,
  CmsRevision,
} from "@/types";
export {
  CMS_PAGES,
  CMS_HOMEPAGE_SECTIONS,
  CMS_NAVIGATION_MENUS,
  CMS_MEDIA_ASSETS,
  CMS_FAQS,
  getCmsPages,
  getCmsPageBySlug,
  getCmsPageById,
  getCmsHomepageSections,
  getCmsNavigationMenus,
  getCmsMediaAssets,
  getCmsFaqs,
} from "./cms";

// Notes
export type { StudentNote } from "@/types";
export {
  STUDENT_NOTES,
  getNotesForStudent,
  getNotesForLesson,
  getNotesForCourse,
} from "./notes";

// Formatters
export { formatPrice, formatDate } from "@/lib/formatters";

// Selectors & utilities
export type { FilterOptions, ArticleFilterOptions, OrderFilterOptions } from "./selectors";
export {
  filterCourses,
  filterArticles,
  filterOrders,
  getDashboardStats,
  getInstructorStats,
  calculateProgress,
  formatCurrency,
  getPaymentStatusLabel,
  getOrderStatusLabel,
} from "./selectors";
