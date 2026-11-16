import type {
  CmsPage,
  CmsHomepageSection,
  CmsNavigationMenu,
  CmsMediaAsset,
  CmsFaq,
} from "@/types";

export const CMS_PAGES: CmsPage[] = [
  {
    id: "page-1",
    title: "Home",
    slug: "/",
    status: "published",
    author: "Soban Tariq",
    sectionsCount: 11,
    seoTitle: "Lets Uncover — Pakistan's Premier Online Skills & Freelancing Platform",
    seoDescription:
      "Learn high-demand digital skills, freelancing methodologies, digital marketing, AI automation and start earning online with Lets Uncover.",
    publishedAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-11-20T14:30:00Z",
    createdAt: "2023-01-01T08:00:00Z",
    revisions: [
      {
        id: "rev-1-3",
        version: 3,
        author: "Soban Tariq",
        timestamp: "2024-11-20T14:30:00Z",
        changeSummary: "Updated featured courses and winter promo banner",
        status: "published",
      },
      {
        id: "rev-1-2",
        version: 2,
        author: "Admin Editor",
        timestamp: "2024-08-10T11:20:00Z",
        changeSummary: "Added AI course section and student testimonials",
        status: "archived",
      },
      {
        id: "rev-1-1",
        version: 1,
        author: "Soban Tariq",
        timestamp: "2024-01-15T10:00:00Z",
        changeSummary: "Initial Next.js homepage release",
        status: "archived",
      },
    ],
  },
  {
    id: "page-2",
    title: "About Us",
    slug: "/about",
    status: "published",
    author: "Soban Tariq",
    sectionsCount: 5,
    seoTitle: "About Lets Uncover — Our Story, Mission & Vision",
    seoDescription:
      "Discover the story behind Lets Uncover, founded in 2018 to bridge the knowledge gap in freelancing and online earning in Pakistan.",
    publishedAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-10-05T09:15:00Z",
    createdAt: "2023-01-01T08:00:00Z",
    revisions: [
      {
        id: "rev-2-2",
        version: 2,
        author: "Soban Tariq",
        timestamp: "2024-10-05T09:15:00Z",
        changeSummary: "Updated mission statement and milestones",
        status: "published",
      },
      {
        id: "rev-2-1",
        version: 1,
        author: "Admin Editor",
        timestamp: "2024-01-15T10:00:00Z",
        changeSummary: "Initial version",
        status: "archived",
      },
    ],
  },
  {
    id: "page-3",
    title: "Success Stories",
    slug: "/success-stories",
    status: "published",
    author: "Admin Editor",
    sectionsCount: 4,
    seoTitle: "Student Success Stories — Real Results from Lets Uncover Learners",
    seoDescription:
      "Read genuine stories from learners who launched profitable freelancing careers and digital agencies through Lets Uncover.",
    publishedAt: "2024-02-01T12:00:00Z",
    updatedAt: "2024-11-12T16:45:00Z",
    createdAt: "2023-05-10T10:00:00Z",
    revisions: [
      {
        id: "rev-3-1",
        version: 1,
        author: "Admin Editor",
        timestamp: "2024-11-12T16:45:00Z",
        changeSummary: "Added 6 new verified student video testimonials",
        status: "published",
      },
    ],
  },
  {
    id: "page-4",
    title: "Become an Instructor",
    slug: "/become-an-instructor",
    status: "published",
    author: "Soban Tariq",
    sectionsCount: 6,
    seoTitle: "Teach on Lets Uncover — Share Your Practical Skills with Thousands",
    seoDescription:
      "Join Lets Uncover as an instructor. Teach digital marketing, design, code, e-commerce, or business skills and earn competitive revenue share.",
    publishedAt: "2024-03-01T09:00:00Z",
    updatedAt: "2024-09-18T14:20:00Z",
    createdAt: "2023-06-15T11:00:00Z",
    revisions: [
      {
        id: "rev-4-1",
        version: 1,
        author: "Soban Tariq",
        timestamp: "2024-09-18T14:20:00Z",
        changeSummary: "Streamlined applicant qualification criteria",
        status: "published",
      },
    ],
  },
  {
    id: "page-5",
    title: "Free Website Offer",
    slug: "/free-website-offer",
    status: "published",
    author: "Admin Editor",
    sectionsCount: 4,
    seoTitle: "Get Your Free Website — Promotional Offer by Lets Uncover",
    seoDescription:
      "Explore the Lets Uncover free website initiative to help Pakistani businesses and freelancers establish their professional digital presence.",
    publishedAt: "2024-04-10T11:30:00Z",
    updatedAt: "2024-10-22T08:10:00Z",
    createdAt: "2024-04-10T11:30:00Z",
    revisions: [
      {
        id: "rev-5-1",
        version: 1,
        author: "Admin Editor",
        timestamp: "2024-10-22T08:10:00Z",
        changeSummary: "Terms clarification and application form update",
        status: "published",
      },
    ],
  },
  {
    id: "page-6",
    title: "Manual Payment Instructions",
    slug: "/manual-payment",
    status: "published",
    author: "Finance Team",
    sectionsCount: 3,
    seoTitle: "Manual Payment Guide — Bank Transfer, JazzCash & Easypaisa",
    seoDescription:
      "Official instructions for completing manual tuition fee transfers via Pakistani banking apps, JazzCash, and Easypaisa.",
    publishedAt: "2024-01-20T10:00:00Z",
    updatedAt: "2024-11-01T15:00:00Z",
    createdAt: "2024-01-20T10:00:00Z",
    revisions: [
      {
        id: "rev-6-1",
        version: 1,
        author: "Finance Team",
        timestamp: "2024-11-01T15:00:00Z",
        changeSummary: "Updated verification timeline and reference instructions",
        status: "published",
      },
    ],
  },
  {
    id: "page-7",
    title: "Schedule a Call",
    slug: "/schedule-a-call",
    status: "review",
    author: "Admin Editor",
    sectionsCount: 3,
    seoTitle: "Schedule a 1-on-1 Consultation — Lets Uncover",
    seoDescription:
      "Book a personalized consultation session to evaluate your skills, choose the right course, or discuss customized business training.",
    publishedAt: undefined,
    updatedAt: "2024-11-18T10:00:00Z",
    createdAt: "2024-10-15T09:00:00Z",
    revisions: [
      {
        id: "rev-7-1",
        version: 1,
        author: "Admin Editor",
        timestamp: "2024-11-18T10:00:00Z",
        changeSummary: "Draft consultation booking schedule integration",
        status: "review",
      },
    ],
  },
  {
    id: "page-8",
    title: "Privacy Policy",
    slug: "/privacy-policy",
    status: "published",
    author: "Legal Compliance",
    sectionsCount: 6,
    seoTitle: "Privacy Policy — Lets Uncover Education",
    seoDescription:
      "How Lets Uncover collects, protects, and handles personal data and account credentials.",
    publishedAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-06-01T12:00:00Z",
    createdAt: "2024-01-01T00:00:00Z",
    revisions: [
      {
        id: "rev-8-1",
        version: 1,
        author: "Legal Compliance",
        timestamp: "2024-06-01T12:00:00Z",
        changeSummary: "Annual privacy compliance review",
        status: "published",
      },
    ],
  },
  {
    id: "page-9",
    title: "Terms and Conditions",
    slug: "/terms-and-conditions",
    status: "published",
    author: "Legal Compliance",
    sectionsCount: 7,
    seoTitle: "Terms of Service & Course Enrollment Agreement — Lets Uncover",
    seoDescription:
      "General terms and conditions for students, instructors, and visitors of the Lets Uncover platform.",
    publishedAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-06-01T12:00:00Z",
    createdAt: "2024-01-01T00:00:00Z",
    revisions: [
      {
        id: "rev-9-1",
        version: 1,
        author: "Legal Compliance",
        timestamp: "2024-06-01T12:00:00Z",
        changeSummary: "Course access policies and certification clauses",
        status: "published",
      },
    ],
  },
  {
    id: "page-10",
    title: "DMCA Policy",
    slug: "/dmca",
    status: "published",
    author: "Legal Compliance",
    sectionsCount: 4,
    seoTitle: "Digital Millennium Copyright Act (DMCA) Notice — Lets Uncover",
    seoDescription:
      "Copyright ownership, infringement notifications, and DMCA takedown procedures.",
    publishedAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
    createdAt: "2024-01-01T00:00:00Z",
    revisions: [
      {
        id: "rev-10-1",
        version: 1,
        author: "Legal Compliance",
        timestamp: "2024-01-01T00:00:00Z",
        changeSummary: "Standard DMCA statutory requirements",
        status: "published",
      },
    ],
  },
];

export const CMS_HOMEPAGE_SECTIONS: CmsHomepageSection[] = [
  {
    id: "sec-hero",
    key: "hero",
    name: "Hero Header & Value Proposition",
    description: "Main headline, subheading, trust badges, and primary call-to-actions",
    enabled: true,
    order: 1,
    lastEdited: "2024-11-20",
  },
  {
    id: "sec-trust",
    key: "trust-strip",
    name: "Trust & Credibility Metrics",
    description: "Key verifiable achievements: 20Lac+ learners, 4.9 average rating, 9M+ reach",
    enabled: true,
    order: 2,
    lastEdited: "2024-11-15",
  },
  {
    id: "sec-categories",
    key: "featured-categories",
    name: "Featured Categories Grid",
    description: "Top skill domains: Freelancing, Digital Marketing, AI Automation, E-commerce",
    enabled: true,
    order: 3,
    lastEdited: "2024-11-18",
  },
  {
    id: "sec-courses",
    key: "featured-courses",
    name: "Featured & Popular Courses",
    description: "Curated course cards highlighting bestsellers, pricing, and enroll button",
    enabled: true,
    order: 4,
    lastEdited: "2024-11-20",
  },
  {
    id: "sec-why-learn",
    key: "why-learn",
    name: "Why Learn with Lets Uncover",
    description: "Core differentiators: Practical methodology, mentorship, Urdu instruction",
    enabled: true,
    order: 5,
    lastEdited: "2024-10-10",
  },
  {
    id: "sec-process",
    key: "learning-process",
    name: "3-Stage Learning Roadmap",
    description: "Step-by-step journey: Foundations, Practical Execution, and Monetization",
    enabled: true,
    order: 6,
    lastEdited: "2024-10-12",
  },
  {
    id: "sec-instructors",
    key: "featured-instructors",
    name: "Featured Mentors & Instructors",
    description: "Profiles of verified domain practitioners with student counts and reviews",
    enabled: true,
    order: 7,
    lastEdited: "2024-11-05",
  },
  {
    id: "sec-testimonials",
    key: "testimonials",
    name: "Student Testimonials & Reviews",
    description: "Authentic quotes and career outcomes from graduates across Pakistan",
    enabled: true,
    order: 8,
    lastEdited: "2024-11-14",
  },
  {
    id: "sec-blog",
    key: "latest-articles",
    name: "Latest Educational Articles",
    description: "Latest insights on SEO, freelancing trends, and AI tools for creators",
    enabled: true,
    order: 9,
    lastEdited: "2024-11-19",
  },
  {
    id: "sec-faq",
    key: "faq-preview",
    name: "Frequently Asked Questions Preview",
    description: "Common questions answered with link to comprehensive FAQ directory",
    enabled: true,
    order: 10,
    lastEdited: "2024-10-25",
  },
  {
    id: "sec-cta",
    key: "final-cta",
    name: "Final Conversion Banner",
    description: "Bottom call-to-action urging learners to join the next batch",
    enabled: true,
    order: 11,
    lastEdited: "2024-11-01",
  },
];

export const CMS_NAVIGATION_MENUS: CmsNavigationMenu[] = [
  {
    id: "menu-header",
    name: "Primary Header Navigation",
    location: "header",
    items: [
      { id: "nav-1", label: "Courses", href: "/courses", order: 1, isExternal: false, visible: true },
      { id: "nav-2", label: "Instructors", href: "/instructors", order: 2, isExternal: false, visible: true },
      { id: "nav-3", label: "Success Stories", href: "/success-stories", order: 3, isExternal: false, visible: true },
      { id: "nav-4", label: "Blog", href: "/blog", order: 4, isExternal: false, visible: true },
      { id: "nav-5", label: "About", href: "/about", order: 5, isExternal: false, visible: true },
      { id: "nav-6", label: "Contact", href: "/contact", order: 6, isExternal: false, visible: true },
    ],
  },
  {
    id: "menu-footer",
    name: "Main Footer Menu",
    location: "footer",
    items: [
      { id: "ft-1", label: "Browse Courses", href: "/courses", order: 1, isExternal: false, visible: true },
      { id: "ft-2", label: "Become an Instructor", href: "/become-an-instructor", order: 2, isExternal: false, visible: true },
      { id: "ft-3", label: "Free Website Offer", href: "/free-website-offer", order: 3, isExternal: false, visible: true },
      { id: "ft-4", label: "Manual Payment", href: "/manual-payment", order: 4, isExternal: false, visible: true },
      { id: "ft-5", label: "Schedule a Call", href: "/schedule-a-call", order: 5, isExternal: false, visible: true },
      { id: "ft-6", label: "Frequently Asked Questions", href: "/faq", order: 6, isExternal: false, visible: true },
      { id: "ft-7", label: "Privacy Policy", href: "/privacy-policy", order: 7, isExternal: false, visible: true },
      { id: "ft-8", label: "Terms & Conditions", href: "/terms-and-conditions", order: 8, isExternal: false, visible: true },
      { id: "ft-9", label: "DMCA Policy", href: "/dmca", order: 9, isExternal: false, visible: true },
    ],
  },
];

export const CMS_MEDIA_ASSETS: CmsMediaAsset[] = [
  {
    id: "media-1",
    name: "Client Hunting Banner",
    filename: "client-hunting-cover.webp",
    url: "https://images.unsplash.com/photo-1556742502-ec7c0e98565f?w=1200&q=80",
    type: "image",
    mimeType: "image/webp",
    size: "142 KB",
    dimensions: { width: 1200, height: 675 },
    altText: "Client Hunting and Freelancing Mastery cover image",
    uploadedAt: "2024-01-10T11:00:00Z",
    usageCount: 4,
  },
  {
    id: "media-2",
    name: "Google Ads Masterclass",
    filename: "google-ads-cover.webp",
    url: "https://images.unsplash.com/photo-1460353581041-429d8a291336?w=1200&q=80",
    type: "image",
    mimeType: "image/webp",
    size: "186 KB",
    dimensions: { width: 1200, height: 675 },
    altText: "Google Ads dashboard analytics cover image",
    uploadedAt: "2024-02-14T09:30:00Z",
    usageCount: 3,
  },
  {
    id: "media-3",
    name: "Soban Tariq Portrait",
    filename: "soban-tariq-founder.webp",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80",
    type: "image",
    mimeType: "image/webp",
    size: "94 KB",
    dimensions: { width: 600, height: 600 },
    altText: "Soban Tariq, Founder and Chief Instructor at Lets Uncover",
    uploadedAt: "2023-11-05T14:15:00Z",
    usageCount: 12,
  },
  {
    id: "media-4",
    name: "AI Automation Workflow",
    filename: "ai-automation-banner.webp",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80",
    type: "image",
    mimeType: "image/webp",
    size: "210 KB",
    dimensions: { width: 1200, height: 675 },
    altText: "Futuristic digital abstract AI automation background",
    uploadedAt: "2024-03-20T16:00:00Z",
    usageCount: 2,
  },
  {
    id: "media-5",
    name: "Lets Uncover Logo Emblem",
    filename: "lets-uncover-logo.svg",
    url: "/logos/lu-emblem.svg",
    type: "image",
    mimeType: "image/svg+xml",
    size: "18 KB",
    dimensions: { width: 512, height: 512 },
    altText: "Official Lets Uncover monogram and brand mark",
    uploadedAt: "2023-01-01T00:00:00Z",
    usageCount: 25,
  },
  {
    id: "media-6",
    name: "Sample Certificate Template",
    filename: "certificate-preview-template.pdf",
    url: "/media/sample-certificate.pdf",
    type: "document",
    mimeType: "application/pdf",
    size: "480 KB",
    altText: "Official certificate layout for course completion",
    uploadedAt: "2024-01-18T12:00:00Z",
    usageCount: 1,
  },
];

export const CMS_FAQS: CmsFaq[] = [
  {
    id: "faq-1",
    question: "Who is the founder of Lets Uncover?",
    answer:
      "Lets Uncover was founded by Soban Tariq in 2018. Having started by sharing practical freelancing tutorials on YouTube, he built Lets Uncover into a comprehensive education platform to help youth across Pakistan acquire high-income digital skills.",
    category: "General",
    order: 1,
    status: "published",
  },
  {
    id: "faq-2",
    question: "How long does it typically take to start earning after completing a course?",
    answer:
      "While individual outcomes depend heavily on dedication, portfolio quality, and daily outreach, learners following our structured methodologies typically begin pitching clients within 4 to 8 weeks of consistent practice.",
    category: "General",
    order: 2,
    status: "published",
  },
  {
    id: "faq-3",
    question: "What payment methods are supported for Pakistani learners?",
    answer:
      "We support standard Pakistani banking transfers (HBL, Meezan, Bank Alfalah), JazzCash, and Easypaisa. For students without online banking, our manual payment review process allows you to upload your deposit receipt or transaction ID.",
    category: "Payments",
    order: 3,
    status: "published",
  },
  {
    id: "faq-4",
    question: "Do I receive a certificate of completion?",
    answer:
      "Yes, upon completing 100% of course lessons, submitting required capstone assignments, and scoring at least 70% on final assessments, a verifiable digital certificate is automatically issued in your student portal.",
    category: "Certificates",
    order: 4,
    status: "published",
  },
  {
    id: "faq-5",
    question: "Can I access the course lectures on a mobile device?",
    answer:
      "Absolutely. Our entire classroom interface is mobile-first, allowing you to stream lessons, download lesson resources, take quizzes, and track your progress on any smartphone or tablet browser.",
    category: "Courses",
    order: 5,
    status: "published",
  },
];

/* ==========================================================================
   Helper Selectors
   ========================================================================== */

export function getCmsPages(): CmsPage[] {
  return CMS_PAGES;
}

export function getCmsPageBySlug(slug: string): CmsPage | null {
  return CMS_PAGES.find((p) => p.slug === slug) ?? null;
}

export function getCmsPageById(id: string): CmsPage | null {
  return CMS_PAGES.find((p) => p.id === id) ?? null;
}

export function getCmsHomepageSections(): CmsHomepageSection[] {
  return [...CMS_HOMEPAGE_SECTIONS].sort((a, b) => a.order - b.order);
}

export function getCmsNavigationMenus(): CmsNavigationMenu[] {
  return CMS_NAVIGATION_MENUS;
}

export function getCmsMediaAssets(): CmsMediaAsset[] {
  return CMS_MEDIA_ASSETS;
}

export function getCmsFaqs(): CmsFaq[] {
  return CMS_FAQS;
}
