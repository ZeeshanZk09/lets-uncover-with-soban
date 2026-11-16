export const SITE_NAME = "Lets Uncover";
export const SITE_DESCRIPTION =
  "Practical digital-skills education for freelancing, digital marketing, design, and online earning.";
export const SITE_URL = "https://letsuncover.pk/";
export const CURRENCY = "PKR";
export const DEFAULT_LOCALE = "en-PK";

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export const CONTAINER_MAX_WIDTHS = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1400px",
} as const;

export const ROUTES = {
  public: {
    root: "/",
    about: "/about",
    courses: "/courses",
    category: (category: string) => `/courses/${category}`,
    course: (slug: string) => `/course/${slug}`,
    instructors: "/instructors",
    instructor: (slug: string) => `/instructors/${slug}`,
    successStories: "/success-stories",
    blog: "/blog",
    blogPost: (slug: string) => `/blog/${slug}`,
    contact: "/contact",
    faq: "/faq",
    becomeInstructor: "/become-an-instructor",
    applyInstructor: "/become-an-instructor/apply",
    scheduleCall: "/schedule-a-call",
    freeWebsiteOffer: "/free-website-offer",
    manualPayment: "/manual-payment",
    privacyPolicy: "/privacy-policy",
    termsAndConditions: "/terms-and-conditions",
    dmca: "/dmca",
  },
  auth: {
    login: "/login",
    register: "/register",
    forgotPassword: "/forgot-password",
    resetPassword: "/reset-password",
    verifyEmail: "/verify-email",
  },
  commerce: {
    cart: "/cart",
    checkout: "/checkout",
    checkoutPayment: "/checkout/payment",
    checkoutManualPayment: "/checkout/manual-payment",
    checkoutSuccess: "/checkout/success",
    checkoutPending: "/checkout/pending",
    checkoutFailed: "/checkout/failed",
  },
  student: {
    root: "/student",
    courses: "/student/courses",
    course: (courseId: string) => `/student/courses/${courseId}`,
    learn: (courseId: string, lessonId: string) =>
      `/student/learn/${courseId}/${lessonId}`,
    notes: "/student/notes",
    quizzes: "/student/quizzes",
    quiz: (quizId: string) => `/student/quizzes/${quizId}`,
    assignments: "/student/assignments",
    assignment: (assignmentId: string) => `/student/assignments/${assignmentId}`,
    certificates: "/student/certificates",
    notifications: "/student/notifications",
    profile: "/student/profile",
    settings: "/student/settings",
  },
  instructor: {
    root: "/instructor",
    courses: "/instructor/courses",
    newCourse: "/instructor/courses/new",
    course: (courseId: string) => `/instructor/courses/${courseId}`,
    editCourse: (courseId: string) => `/instructor/courses/${courseId}/edit`,
    curriculum: (courseId: string) =>
      `/instructor/courses/${courseId}/curriculum`,
    students: (courseId: string) => `/instructor/courses/${courseId}/students`,
    quizzes: "/instructor/quizzes",
    assignments: "/instructor/assignments",
    submissions: "/instructor/submissions",
    submission: (submissionId: string) =>
      `/instructor/submissions/${submissionId}`,
    earnings: "/instructor/earnings",
    profile: "/instructor/profile",
    settings: "/instructor/settings",
  },
  admin: {
    root: "/admin",
    students: "/admin/students",
    student: (studentId: string) => `/admin/students/${studentId}`,
    instructors: "/admin/instructors",
    applications: "/admin/instructor-applications",
    application: (applicationId: string) =>
      `/admin/instructor-applications/${applicationId}`,
    courses: "/admin/courses",
    course: (courseId: string) => `/admin/courses/${courseId}`,
    categories: "/admin/categories",
    orders: "/admin/orders",
    order: (orderId: string) => `/admin/orders/${orderId}`,
    payments: "/admin/payments",
    manualPayments: "/admin/payments/manual",
    reviews: "/admin/reviews",
    testimonials: "/admin/testimonials",
    blog: "/admin/blog",
    coupons: "/admin/coupons",
    reports: "/admin/reports",
    settings: "/admin/settings",
    cms: {
      root: "/admin/cms",
      pages: "/admin/cms/pages",
      sections: "/admin/cms/sections",
      navigation: "/admin/cms/navigation",
      blog: "/admin/cms/blog",
      media: "/admin/cms/media",
      faqs: "/admin/cms/faqs",
      testimonials: "/admin/cms/testimonials",
    },
  },
} as const;

export const COURSE_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
export const LESSON_TYPES = ["video", "text", "resource", "quiz", "assignment"] as const;
export const ORDER_STATUS = ["pending", "paid", "failed", "cancelled", "refunded"] as const;
export const PAYMENT_STATUS = ["pending", "success", "failed", "refunded"] as const;
export const ENROLLMENT_STATUS = ["active", "completed", "expired", "cancelled"] as const;
export const COURSE_STATUS = ["draft", "pending-review", "approved", "published", "archived"] as const;

export type CourseLevel = (typeof COURSE_LEVELS)[number];
export type OrderStatus = (typeof ORDER_STATUS)[number];
export type PaymentStatus = (typeof PAYMENT_STATUS)[number];
export type EnrollmentStatus = (typeof ENROLLMENT_STATUS)[number];
export type CourseStatus = (typeof COURSE_STATUS)[number];
