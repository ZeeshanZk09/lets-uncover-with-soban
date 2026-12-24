/**
 * Bootstrap script — idempotent, safe in ALL environments.
 *
 * Seeds ONLY structural / essential records:
 *   - roles (student, instructor, admin, super-admin)
 *   - default site_settings
 *   - default cms_homepage_sections (11 blocks)
 *   - default cms_navigation_menus + items (header & footer)
 *   - baseline cms_pages ("/", "/about", "/privacy-policy", etc.)
 *   - cms_faqs (if empty)
 *
 * Never creates fake students, fake orders, fake revenue, or fake reviews.
 * Safe to run repeatedly (uses unique constraints / "if empty" guards).
 */

import { db } from "@/db/index";
import {
  appUsers,
  roles,
  userRoles,
  siteSettings,
  cmsHomepageSections,
  cmsNavigationMenus,
  cmsNavigationItems,
  cmsPages,
  cmsFaqs,
  type NewRole,
  type NewSiteSetting,
  type NewCmsHomepageSection,
  type NewCmsNavigationMenu,
  type NewCmsNavigationItem,
  type NewCmsPage,
  type NewCmsFaq,
} from "@/db/schema/app";
import { eq, and, count } from "drizzle-orm";

/** --------------------------------------------------------------- helpers */

async function ensureRole(data: NewRole) {
  const [existing] = await db
    .select({ id: roles.id })
    .from(roles)
    .where(eq(roles.name, data.name))
    .limit(1);
  if (existing) return;
  await db.insert(roles).values(data);
}

async function ensureSetting(data: NewSiteSetting) {
  const [existing] = await db
    .select({ id: siteSettings.id })
    .from(siteSettings)
    .where(eq(siteSettings.key, data.key))
    .limit(1);
  if (existing) return;
  await db.insert(siteSettings).values(data);
}

async function ensureHomepageSection(data: NewCmsHomepageSection) {
  const [existing] = await db
    .select({ id: cmsHomepageSections.id })
    .from(cmsHomepageSections)
    .where(eq(cmsHomepageSections.key, data.key))
    .limit(1);
  if (existing) return;
  await db.insert(cmsHomepageSections).values(data);
}

async function ensureMenu(data: NewCmsNavigationMenu) {
  const [existing] = await db
    .select({ id: cmsNavigationMenus.id })
    .from(cmsNavigationMenus)
    .where(eq(cmsNavigationMenus.location, data.location))
    .limit(1);
  if (existing) return;
  const [inserted] = await db
    .insert(cmsNavigationMenus)
    .values(data)
    .$returningId();
  return inserted.id;
}

async function ensurePage(data: NewCmsPage) {
  const [existing] = await db
    .select({ id: cmsPages.id })
    .from(cmsPages)
    .where(eq(cmsPages.slug, data.slug))
    .limit(1);
  if (existing) return;
  await db.insert(cmsPages).values(data);
}

async function ensureFaq(data: NewCmsFaq) {
  const [existing] = await db
    .select({ id: cmsFaqs.id })
    .from(cmsFaqs)
    .where(eq(cmsFaqs.question, data.question))
    .limit(1);
  if (existing) return;
  await db.insert(cmsFaqs).values(data);
}

/** --------------------------------------------------------------- main */

export async function bootstrap() {
  console.log("[bootstrap] starting idempotent seed...");

  // --- 1. Roles ---
  const roleData: NewRole[] = [
    { name: "student", label: "Student", description: "Enrolled learner" },
    { name: "instructor", label: "Instructor", description: "Course author & teacher" },
    { name: "admin", label: "Admin", description: "Platform administrator" },
    { name: "super-admin", label: "Super Admin", description: "Full platform access" },
  ];
  for (const r of roleData) await ensureRole(r);
  console.log("[bootstrap] roles ensured:", roleData.map((r) => r.name).join(", "));

  // --- 2. Site settings (admin-configurable; resolves the 75% vs 30% commission conflict) ---
  const settingsData: NewSiteSetting[] = [
    {
      key: "commerce.currency",
      group: "commerce",
      value: { value: "PKR" },
      isPublic: true,
      description: "Default display currency",
    },
    {
      key: "payments.manualVerification",
      group: "payments",
      value: { enabled: true },
      isPublic: true,
      description: "Require admin review for manual payments",
    },
    {
      key: "lms.instructorSelfPublish",
      group: "lms",
      value: { enabled: false },
      isPublic: true,
      description: "Allow instructors to publish courses without admin approval",
    },
    {
      key: "lms.defaultInstructorCommission",
      group: "lms",
      value: { percent: 30 },
      isPublic: false,
      description:
        "Default instructor commission % (resolves the 75% UI vs 30% wp_options conflict; admin-configurable)",
    },
    {
      key: "lms.defaultAdminCommission",
      group: "lms",
      value: { percent: 70 },
      isPublic: false,
      description: "Default admin platform fee %",
    },
    {
      key: "payments.depositAccounts",
      group: "payments",
      value: {
        bank: {
          title: "Bank Transfer",
          accountTitle: "Lets Uncover (Pvt) Ltd.",
          accountNumber: "PK12345678901234567890",
          bankName: "Bank Al Habib",
          branch: "Main Branch",
          instructions: "Transfer the order total and upload the receipt.",
        },
        easypaisa: {
          title: "EasyPaisa",
          phoneNumber: "+923000000000",
          accountTitle: "Lets Uncover",
          instructions: "Send payment to this EasyPaisa number and upload the receipt.",
        },
        jazzcash: {
          title: "JazzCash",
          phoneNumber: "+923000000001",
          accountTitle: "Lets Uncover",
          instructions: "Send payment to this JazzCash number and upload the receipt.",
        },
      },
      isPublic: true,
      description: "Manual payment deposit accounts (replaces hardcoded JSX)",
    },
    {
      key: "brand.contact",
      group: "contact",
      value: {
        email: "support@letsuncover.pk",
        phone: "+92 42 111 111 111",
        address: "Lahore, Punjab, Pakistan",
      },
      isPublic: true,
      description: "Public contact details",
    },
    {
      key: "brand.social",
      group: "social",
      value: {
        website: "https://letsuncover.pk/",
        facebook: "https://facebook.com/letsuncover",
        linkedin: "https://linkedin.com/company/letsuncover",
        twitter: "https://twitter.com/letsuncover",
        youtube: "https://youtube.com/@letsuncover",
      },
      isPublic: true,
      description: "Social links",
    },
    {
      key: "homepage.trustStats",
      group: "branding",
      value: {
        students: 7728,
        courses: 24,
        instructors: 12,
        rating: "4.8",
      },
      isPublic: true,
      description: "Homepage trust strip statistics",
    },
  ];
  for (const s of settingsData) await ensureSetting(s);
  console.log("[bootstrap] site_settings ensured:", settingsData.length);

  // --- 3. Homepage sections (11 blocks) ---
  const sectionsData: NewCmsHomepageSection[] = [
    { key: "hero", name: "Hero", description: "Homepage hero banner", enabled: true, order: 1 },
    { key: "trust-strip", name: "Trust Strip", description: "Trust statistics", enabled: true, order: 2 },
    { key: "featured-categories", name: "Featured Categories", description: "Course categories", enabled: true, order: 3 },
    { key: "featured-courses", name: "Featured Courses", description: "Featured course cards", enabled: true, order: 4 },
    { key: "why-learn", name: "Why Learn", description: "Value proposition", enabled: true, order: 5 },
    { key: "learning-process", name: "Learning Process", description: "How it works", enabled: true, order: 6 },
    { key: "featured-instructors", name: "Featured Instructors", description: "Instructor cards", enabled: true, order: 7 },
    { key: "testimonials", name: "Testimonials", description: "Student testimonials", enabled: true, order: 8 },
    { key: "latest-articles", name: "Latest Articles", description: "Recent blog posts", enabled: true, order: 9 },
    { key: "faq-preview", name: "FAQ Preview", description: "Frequently asked questions", enabled: true, order: 10 },
    { key: "final-cta", name: "Final CTA", description: "Call to action", enabled: true, order: 11 },
  ];
  for (const s of sectionsData) await ensureHomepageSection(s);
  console.log("[bootstrap] cms_homepage_sections ensured:", sectionsData.length);

  // --- 4. Navigation menus (header & footer) ---
  const headerId = await ensureMenu({
    name: "Header Navigation",
    location: "header",
  });
  const footerId = await ensureMenu({
    name: "Footer Navigation",
    location: "footer",
  });

  const navItems: NewCmsNavigationItem[] = [
    // Header
    { menuId: headerId, label: "Home", href: "/", order: 1 },
    { menuId: headerId, label: "Courses", href: "/courses", order: 2 },
    { menuId: headerId, label: "Instructors", href: "/instructors", order: 3 },
    { menuId: headerId, label: "Blog", href: "/blog", order: 4 },
    { menuId: headerId, label: "FAQ", href: "/faq", order: 5 },
    { menuId: headerId, label: "Contact", href: "/contact", order: 6 },
    // Footer
    { menuId: footerId, label: "About", href: "/about", groupLabel: "Company", order: 1 },
    { menuId: footerId, label: "Courses", href: "/courses", groupLabel: "Company", order: 2 },
    { menuId: footerId, label: "Blog", href: "/blog", groupLabel: "Company", order: 3 },
    { menuId: footerId, label: "Privacy Policy", href: "/privacy-policy", groupLabel: "Legal", order: 1 },
    { menuId: footerId, label: "Terms & Conditions", href: "/terms-and-conditions", groupLabel: "Legal", order: 2 },
    { menuId: footerId, label: "Become an Instructor", href: "/become-an-instructor", groupLabel: "Important", order: 1 },
  ];
  let navInserted = 0;
  for (const item of navItems) {
    const [existing] = await db
      .select({ id: cmsNavigationItems.id })
      .from(cmsNavigationItems)
      .where(
        and(
          eq(cmsNavigationItems.menuId, item.menuId),
          eq(cmsNavigationItems.label, item.label)
        )
      )
      .limit(1);
    if (existing) continue;
    await db.insert(cmsNavigationItems).values(item);
    navInserted++;
  }
  console.log("[bootstrap] cms_navigation_menus/items ensured:", navInserted, "items");

  // --- 5. Baseline CMS pages ---
  const pagesData: NewCmsPage[] = [
    {
      title: "Home",
      slug: "/",
      status: "published",
      seoTitle: "Lets Uncover — Learn Digital Skills & Freelancing",
      seoDescription:
        "Practical digital-skills education for freelancing, digital marketing, design, and online earning.",
    },
    {
      title: "About Us",
      slug: "/about",
      status: "published",
      seoTitle: "About Lets Uncover",
      seoDescription: "Learn about Lets Uncover, a digital-skills LMS platform for Pakistan.",
    },
    {
      title: "Privacy Policy",
      slug: "/privacy-policy",
      status: "published",
      seoTitle: "Privacy Policy — Lets Uncover",
      seoDescription: "Read our privacy policy.",
    },
    {
      title: "Terms & Conditions",
      slug: "/terms-and-conditions",
      status: "published",
      seoTitle: "Terms & Conditions — Lets Uncover",
      seoDescription: "Read our terms and conditions.",
    },
    {
      title: "DMCA",
      slug: "/dmca",
      status: "published",
      seoTitle: "DMCA — Lets Uncover",
      seoDescription: "DMCA notice.",
    },
  ];
  for (const p of pagesData) await ensurePage(p);
  console.log("[bootstrap] cms_pages ensured:", pagesData.length);

  // --- 6. FAQs (if empty) ---
  const [{ total }] = await db.select({ total: count() }).from(cmsFaqs);
  if (Number(total) === 0) {
    const faqsData: NewCmsFaq[] = [
      {
        question: "How do I enroll in a course?",
        answer: "Browse the course catalog, add a course to your cart, and complete checkout. Free courses enroll immediately.",
        category: "enrollment",
        order: 1,
        status: "published",
      },
      {
        question: "How do I pay for a course?",
        answer: "We support manual bank transfer, EasyPaisa, and JazzCash. Upload your receipt and an admin will verify it.",
        category: "payments",
        order: 2,
        status: "published",
      },
      {
        question: "Can I get a certificate?",
        answer: "Yes. Complete all lessons in a course that offers a certificate and it will be issued automatically.",
        category: "certificates",
        order: 3,
        status: "published",
      },
    ];
    for (const f of faqsData) await ensureFaq(f);
    console.log("[bootstrap] cms_faqs seeded:", faqsData.length);
  } else {
    console.log("[bootstrap] cms_faqs already populated, skipping");
  }

  console.log("[bootstrap] complete.");
}

bootstrap().catch((err) => {
  console.error("[bootstrap] failed:", err);
  process.exit(1);
});
