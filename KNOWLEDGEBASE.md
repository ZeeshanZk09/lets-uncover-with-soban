# KNOWLEDGEBASE.md — Lets Uncover

> **Purpose:** Centralized, evidence-aware product and domain knowledge for rebuilding Lets Uncover from its existing WordPress-based ecosystem into a Next.js application.
>
> **Research snapshot:** 16 November 2026  
> **Primary public domain:** https://letsuncover.pk/  
> **Related course storefront observed:** https://courses.letsuncover.pk/
>
> **Important:** This document records publicly observable information and project decisions supplied by the owner. It is not a substitute for access to WordPress Admin, hosting, source code, plugin configuration, database dumps, payment-provider accounts, or the existing developer's technical handover.

---

## 1. Project Identity

- **Product / brand:** Lets Uncover
- **Primary website:** https://letsuncover.pk/
- **Related course storefront:** https://courses.letsuncover.pk/
- **Business focus:** Online learning, freelancing, digital skills, online earning, digital marketing, and practical business skills.
- **Founder publicly identified by the website:** Soban Tariq.
- **Public positioning:** Practical, career-focused digital-skills education, with an emphasis on helping learners develop skills and pursue online earning opportunities.
- **Primary audience indicated by content:** Beginners and learners interested in freelancing, digital marketing, design, e-commerce, YouTube, client acquisition, and related online business skills.
- **Language context:** The brand's public educational positioning includes Urdu/Hindi learning content; exact language availability per course must be verified individually.

### 1.1 Public brand story

The About page says the platform originated from an observation in 2018: people found online earning difficult and experienced earners were not readily sharing knowledge. Lets Uncover was created to provide learning related to online earning and freelancing.

The public About page states that 9M+ people have benefited from the platform. This is a **website-published marketing claim**, not an independently verified active-user count.

The homepage also displays other scale/experience claims, including “20Lac+ Students Trained” and “23 Years Of Experienced.” These statements should be preserved as observed content for reference but must be confirmed with the business owner before being reused in a redesigned site. Do not silently reconcile apparently different figures.

### 1.2 Mission and goal (publicly stated)

- **Mission:** Create value and build an equal, accessible learning environment.
- **Goal:** Help reduce poverty through online earning and freelancing education by teaching skills and how to sell them.

Source: https://letsuncover.pk/about-us/

---

## 2. Confirmed Rebuild Decisions

The following are project-owner decisions from the development discussion. Treat them as constraints unless the owner explicitly changes them.

### 2.1 Technology stack

| Concern                       | Decision                                                                         |
| ----------------------------- | -------------------------------------------------------------------------------- |
| Web framework                 | **Next.js**                                                                      |
| Routing                       | Next.js App Router                                                               |
| Language                      | TypeScript                                                                       |
| Database target               | PostgreSQL                                                                       |
| ORM                           | Drizzle ORM, not Prisma                                                          |
| Styling                       | Tailwind CSS                                                                     |
| UI component foundation       | shadcn/ui and carefully selected compatible component sources                    |
| Validation                    | Zod                                                                              |
| Forms                         | React Hook Form where useful                                                     |
| Mutations in eventual backend | Next.js Server Actions as the preferred internal mutation mechanism              |
| Architecture                  | Modular monolith with ERP-scale feature separation                               |
| Current phase                 | Frontend-first; use centralized, realistic mock data                             |
| Design workflow               | Stitch for UI design generation; Figma is not the selected design workflow       |
| Rendering                     | Server Components by default; minimize Client Components                         |
| Quality                       | Strict TypeScript, ESLint, maintainability, modularity, security and performance |

### 2.2 Architecture and engineering expectations

- Keep UI, domain/business logic, data access, validation, and infrastructure separate.
- Organize code by business feature/domain.
- Keep feature components in their owning feature; only genuinely reusable primitives belong in shared components.
- Make section-level components reusable and focused.
- Keep utility functions centralized and purposeful.
- Support parallel development by multiple developers/agents through clear module boundaries and contracts.
- Avoid giant components, giant files, duplicated logic, circular dependencies, and unrelated responsibilities mixed together.
- Do not use `any`.
- Do not replace ESLint with Biome.
- Use server-side rendering and Server Components wherever appropriate.
- Avoid unnecessary animation and heavy client-side JavaScript.
- Mobile-first and responsive behavior are mandatory.
- Do not compromise performance for visual effects.
- Use realistic, substantial, coherent mock data so the product does not look like a demo.
- Source image assets from suitable platforms, verifying licensing/usage rights before production use.

### 2.3 Frontend-first boundary

The current phase is frontend-only.

Implement now:

- Complete public website UI.
- Complete student-facing UI.
- Complete instructor-facing UI.
- Complete admin/CMS UI.
- Shared design system and responsive layouts.
- Realistic centralized mock data.
- Functional UI interactions and meaningful loading, empty, error, and success states.

Do not prematurely implement production persistence, live payments, production authentication, database-backed workflows, or execute the WordPress migration during this phase.

The frontend must nevertheless be designed so mock data can later be replaced with real server-side queries without rewriting presentation components.

### 2.4 API and Server Actions clarification

The preferred future architecture is Server Actions for internal application mutations and server-side query functions for reads. Avoid creating a separate REST API for every internal operation.

This does **not** mean that Server Actions avoid HTTP/network communication: they use Next.js's server invocation mechanism. API routes remain appropriate for real external interfaces such as payment webhooks, provider callbacks, health checks, and integrations.

---

## 3. Public Website — Observed Information Architecture

The primary website navigation observed during research includes:

- Course / Courses
- Instructors
- Contact
- Blog
- More
  - About Us
  - Free Website
- Login
- Shopping Cart

The navigation and footer are repeated across public pages. Some pages expose the same course-category links in multiple navigation locations.

### 3.1 Observed public routes

| Route                                 | Page / purpose                                                                        | Evidence                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `/`                                   | Homepage                                                                              | https://letsuncover.pk/                                   |
| `/about-us/`                          | Brand story, mission, goal, skills taught, contact details                            | https://letsuncover.pk/about-us/                          |
| `/contact/`                           | Contact form and contact information                                                  | https://letsuncover.pk/contact/                           |
| `/blog/`                              | Blog listing with pagination                                                          | https://letsuncover.pk/blog/                              |
| `/faq/`                               | Frequently asked questions                                                            | https://letsuncover.pk/faq/                               |
| `/get-your-free-website/`             | Free website promotional/lead page                                                    | https://letsuncover.pk/get-your-free-website/             |
| `/profile/sobankhan/?view=instructor` | Instructor profile page for Soban Tariq                                               | https://letsuncover.pk/profile/sobankhan/?view=instructor |
| `/instructor-registration/`           | Become a teacher/instructor entry point; automated crawl hit bot verification         | https://letsuncover.pk/instructor-registration/           |
| `/manual-payment/`                    | Manual payment information/workflow entry point; automated crawl hit bot verification | https://letsuncover.pk/manual-payment/                    |
| `/success-stories/`                   | Success stories link surfaced in footer; page could not be reliably retrieved         | https://letsuncover.pk/success-stories/                   |
| `/meeting/`                           | Meeting/consultation booking page surfaced in search                                  | https://letsuncover.pk/meeting/                           |

**Route inventory is based on publicly observed links and search indexing.** It is not proof that these are every WordPress route, hidden page, member-only route, or legacy URL. Crawl the full WordPress sitemap and admin page list before finalizing route migration.

### 3.2 Homepage content and sections observed

The homepage contains or advertises:

1. Brand welcome / hero area.
2. Main message around empowering the learner one course at a time.
3. Short description positioning the platform around freelancing and digital skills in Pakistan.
4. Course/category discovery.
5. Featured courses with pricing, discounts, ratings, and category labels.
6. Instructor/learning credibility content.
7. Experience/achievement claims.
8. Learning journey / classroom explanation.
9. Learning stages:
   - Foundation & Fundamentals
   - Practical Implementation
   - Monetization & Growth
10. More course cards and “Check All Courses” action.
11. “Get Your Free Website” promotional CTA.
12. Footer contact, company, support, and policy links.

The homepage currently surfaces categories such as Digital Marketing, Video Editing, Artificial Intelligence, Business Automation, Graphic Designing, and Ecommerce. The navigation/category taxonomy also includes additional topics listed below. These two lists are not identical; the new system should support admin-managed categories rather than hardcoding a single list.

### 3.3 Homepage course examples observed

Examples surfaced by the homepage include:

- Google Ads Mastery Course
- Email Marketing Mastery by Soban Tariq
- Thumbnail Design Mastery with AI
- Client Hunting Methodology by Soban Tariq
- Digital Products Business – The Readymade Business System
- Fiverr Methodology 2.0 by Lets Uncover
- YouTube Business Course
- Shopify Website Creation
- Upwork Methodology Series
- WordPress Website Creation
- NFT Methodology Series
- Online Advertisement Course By Let’s Uncover
- LinkedIn Freelancing Course by Lets Uncover

Course prices, discounts, ratings, enrollment counts, and duration are dynamic and may differ between pages or over time. Treat values in this document as research observations, not authoritative current commercial data.

---

## 4. Course Categories and Taxonomy

The primary site's navigation exposed these category links:

1. Freelancing
2. Paid Advertisement
3. Client Hunting
4. YouTube
5. WordPress
6. Shopify
7. Crypto
8. Digital Marketing
9. Print on Demand
10. Affiliate Marketing
11. Graphic Designing
12. Dropshipping

Other category labels observed in course cards or course data include:

- Business
- Fiverr
- Upwork
- Video Editing
- Artificial Intelligence
- Business Automation
- Ecommerce

### 4.1 Taxonomy design implications

The new platform should support:

- Admin-managed categories.
- Parent/child categories if required.
- Courses assigned to one or more categories.
- Category descriptions and images.
- Category landing pages.
- Category SEO metadata.
- Slugs and redirect mapping.
- Course counts and featured category controls.

Do not assume every category is a top-level category. Confirm existing WordPress taxonomy hierarchy and term relationships during migration discovery.

---

## 5. Course Catalogue and Course Detail Knowledge

### 5.1 Public course-card data observed

Course cards/profile listings may show:

- Course title.
- Thumbnail/cover image.
- Instructor.
- Category/taxonomy.
- Rating and review count.
- Enrollment/student count.
- Duration.
- Original price.
- Discounted price.
- Enroll Course / Start Learning CTA.

The exact fields vary between listing contexts.

### 5.2 Course detail example: Client Hunting Methodology

Public storefront page observed:
https://courses.letsuncover.pk/

The page displayed a course titled **Client Hunting Methodology by Soban Tariq** with:

- Price shown as Rs. 2,499.
- Previous/reference price shown as Rs. 17,000.
- Difficulty label: All Levels.
- Enrolled count displayed: 1,137.
- Duration displayed: 3 hours 55 minutes.
- Certificate of Completion indicator.
- Add to cart action.
- About Course content section.
- Customer reviews section.
- Review count shown: 101.

The primary domain's instructor profile showed a different duration and enrollment figure for the same course at the time of crawl. This reinforces that course metadata is dynamic and should be sourced from the canonical live system/database, not copied from static research notes.

### 5.3 Review data observed

The storefront includes customer reviews with:

- Review text.
- Reviewer display name.
- Review date.
- Associated course.
- Aggregate review count.

The new system should consider review moderation, verified-enrollment status, rating aggregation, and historical review migration. Confirm whether reviews are stored in WordPress comments, LMS tables, WooCommerce/product reviews, or a third-party plugin.

### 5.4 Course data model implications

The target domain should be capable of representing:

- Course title and slug.
- Short and long descriptions.
- Featured image/thumbnail.
- Instructor ownership and multiple instructor assignments if supported.
- Category relationships.
- Course level.
- Duration.
- Price and sale price.
- Free/paid status.
- Publication status.
- Curriculum/sections/lessons.
- Preview lessons.
- Enrollment count (prefer derived/maintained data, not arbitrary UI literals).
- Ratings and reviews.
- Certificate eligibility.
- SEO metadata.
- Access rules.
- Course visibility and availability.

This is a recommended target capability list, not confirmation that every item exists in the current WordPress system.

---

## 6. Instructor and Teacher Information

### 6.1 Public instructor profile observed

The primary website exposes an instructor profile for **Soban Tariq**:
https://letsuncover.pk/profile/sobankhan/?view=instructor

The profile displayed:

- Instructor name.
- Biography.
- Course count.
- Student count.
- Aggregate rating and review count.
- Course list.
- Course instructor/category associations.
- Contact/footer links.

At crawl time, the profile displayed 16 courses, 17,120 students, and a 4.96 rating based on 424 ratings/reviews. These are dynamic public display values and must be rechecked before reuse.

### 6.2 Instructor recruitment

The footer includes a “Become a Teacher” link leading to:
https://letsuncover.pk/instructor-registration/

The route returned bot verification during automated research, so its form fields and workflow were not verified.

The new system should account for an instructor application/recruitment workflow only after confirming:

- Application fields.
- Required credentials/portfolio.
- Review/approval process.
- Instructor account creation rules.
- Course publishing permissions.
- Instructor compensation/commission rules, if applicable.

Do not assume every registered user is automatically an instructor.

---

## 7. Login, Registration, Cart and Account UI Observed

### 7.1 Primary website

The public site exposes a login interface with:

- Username or Email.
- Password.
- Remember Me.
- Login to account.
- Lost Password.
- Register.
- Google reCAPTCHA notice.

The primary site also displays a shopping cart with a PKR currency indicator and cart count.

### 7.2 Separate course storefront

The related storefront exposes:

- Account.
- Login.
- Registration.
- Email and password fields.
- First name and last name during registration.
- Forgot password flow.
- Store search.
- Cart.
- Product/course detail and Add to cart.
- “My Courses (Members Only)” navigation item.

This suggests a separate storefront/account experience exists alongside the primary domain. **Do not assume these two domains currently share one authentication database or session.** Verify SSO, user synchronization, cookies, account identity, and purchase-to-LMS enrollment behavior with the current developer.

### 7.3 Migration implications

Account migration must reconcile identities across all connected WordPress/WooCommerce/LMS systems:

- WordPress user ID.
- Username.
- Email.
- Display name.
- First/last name.
- User metadata.
- Role/capabilities.
- LMS enrollment records.
- Store customer ID, if distinct.
- Orders and payment references.
- Course access entitlements.

Email alone may not be a safe unique migration key if duplicates, changed emails, or separate account stores exist. Create an explicit identity reconciliation strategy.

---

## 8. Storefront / Commerce Observations

The related course storefront at https://courses.letsuncover.pk/ displayed:

- Store navigation: Home, a featured course, My Courses (Members Only), Contact, About Us.
- Account access.
- Cart.
- Product/course search.
- Product/course detail.
- Price and sale price.
- Add to cart.
- Reviews.
- FAQ page.
- Privacy Policy, Terms of Service, and DMCA links.
- Contact phone numbers.

The primary domain also exposes a manual payment link. The manual payment route could not be inspected because automated access returned bot verification.

### 8.1 Commerce workflows to verify with the current developer

- Is the storefront powered by WooCommerce?
- Which payment gateways are active?
- Are manual bank transfers/easypaisa/jazzcash or other local payment methods used?
- How is manual payment proof submitted and reviewed?
- What order statuses exist?
- When is course enrollment granted?
- Are refunds supported?
- Are coupons/discounts supported?
- Are taxes or invoices generated?
- Are orders and LMS enrollments linked by WooCommerce order ID, plugin metadata, or custom tables?
- Are free courses enrolled without an order?
- Can admins manually grant/revoke course access?
- How are duplicate payments and webhook retries handled?

Do not implement payment or enrollment rules from assumptions. Payment provider configuration and actual production behavior must be confirmed.

---

## 9. Blog and Content Publishing

### 9.1 Blog listing observed

Route:
https://letsuncover.pk/blog/

The blog listing includes:

- Blog title.
- Featured image.
- Author.
- Publication date.
- Category label.
- Pagination.
- Introductory blog description/positioning.

The crawl showed pagination through at least 10 pages.

### 9.2 Example recent article titles observed

- How to Create Helpful Content That Matches Search Intent
- Keyword Research Strategies for Modern SEO Content
- On-Page SEO Content Optimization Techniques That Improve Rankings
- How to Build a Winning Topic Cluster Strategy
- Top SEO Content Trends in 2026
- SEO Content Strategy 2026: How to Rank
- How to Use AI to Write SEO Blogs 10x Faster Without Getting Penalized
- How to Build a 5-Star Upwork Profile from Scratch
- Top 7 Fiverr Niches Trending in Pakistan Right Now
- How to Rank Fiverr Gig on Page 1
- How to Scale Freelancing Income from 50K to 2 Lakh/Month
- Pinterest Ads: The Underrated Traffic Source for Pakistani Freelancers
- Email Marketing 101
- WordPress for Beginners 2026
- How to Withdraw Money from Fiverr & Upwork in Pakistan
- SEO Basics: How to Rank a Website on Google in Pakistan
- How to Start a YouTube Channel in Pakistan and Make Money
- Upwork Proposal Writing
- Google Ads vs Facebook Ads

The observed blog listing showed an author named “sidra” for multiple recent posts. Verify actual author accounts and editorial workflow in WordPress.

### 9.3 CMS requirements implied by public content

The target CMS should support:

- Draft/published content.
- Title and slug.
- Rich body content.
- Featured image.
- Author.
- Categories/tags.
- Publication date.
- SEO title and description.
- Social sharing metadata.
- Pagination.
- Legacy URL redirects.
- Revision/history support if currently used or required.

Preserve original publication dates, authorship, slugs, and media references during migration where possible.

---

## 10. About, FAQ, Contact and Lead Generation

### 10.1 About page

The About page includes:

- Brand story.
- Skills taught: Freelancing, Digital Marketing, Graphic Design, Online Earning.
- Mission.
- Goal.
- Instructor invitation.
- Contact details.

Source: https://letsuncover.pk/about-us/

### 10.2 FAQ content observed

The FAQ pages discuss:

- Founder identity.
- Time required to start earning online.
- Choosing a suitable skill.
- Choosing a freelancing platform.
- Finding clients beyond Fiverr and Upwork.
- Reasons to choose Lets Uncover.
- Free learning availability.

The course storefront FAQ states Soban Tariq is the founder and says he began teaching freelancing on the Lets Uncover YouTube channel in 2019. The primary About page says the platform story began in 2018. These statements may refer to different milestones; do not treat them as contradictory without owner confirmation.

Sources:

- https://letsuncover.pk/faq/
- https://courses.letsuncover.pk/pages/faqs

### 10.3 Contact page

The public Contact page displays:

- Contact form.
- Office address.
- Email address.
- Pakistan phone number.
- US phone number.
- Social links.
- WhatsApp and email support links.
- Privacy, terms, and DMCA links.

Observed public contact information:

- Pakistan: +92 336 1176620
- US: +1 (307) 207-2771
- Email: info@letsuncover.pk
- Address shown: 30 N Gould St, STE 4000, Sheridan, WY 82801

Verify these details with the owner before using them in the new production website.

### 10.4 Free website lead page

The public navigation links to:
https://letsuncover.pk/get-your-free-website/

The route is a lead/promotion page and should be inspected manually for:

- Offer eligibility.
- Form fields.
- CTA.
- Lead destination.
- Follow-up workflow.
- Any terms or limitations.

The crawl did not provide enough detail to document its complete behavior.

### 10.5 Meeting / consultation page

Search indexing surfaced:
https://letsuncover.pk/meeting/

The indexed page promotes booking a one-on-one consultation with Soban Tariq on digital marketing, freelancing, client hunting, and AI. It references a scheduling/meeting CTA and public credibility claims. The page could not be reliably opened during this research; inspect manually and verify the actual booking provider, availability, payment rules, and confirmation workflow.

---

## 11. Public Claims and Dynamic Metrics — Treat Carefully

The public website contains several metrics that may be marketing content or dynamically calculated values:

- 9M+ people benefited (About page).
- 20Lac+ students trained (homepage).
- 23 years of experience (homepage section).
- Instructor profile course/student/rating counts.
- Course-specific enrollment counts.
- Course ratings and review counts.
- Course duration and pricing.

These metrics are not necessarily calculated from the same database or time window. Before migration or redesign:

1. Identify each metric's source.
2. Determine whether it is manually maintained or dynamically calculated.
3. Confirm which value is approved for public use.
4. Preserve historical values only if there is a business requirement.
5. Never fabricate or silently “correct” business metrics.

---

## 12. Migration: WordPress to Next.js + PostgreSQL

**Non-negotiable project objective:** Existing users must not be lost. Relevant user and LMS data must be recovered and migrated into the new platform.

### 12.1 Do not assume the source schema

The public website alone does not reveal:

- WordPress version.
- MySQL/MariaDB version.
- Active LMS plugin.
- WooCommerce version.
- Membership plugins.
- Custom plugins.
- Custom post types.
- Custom database tables.
- User metadata keys.
- Payment integrations.
- Storage/video provider.
- Authentication/session sharing across domains.

These must be discovered from the existing developer and a read-only inspection of the actual installation.

### 12.2 Likely source data areas to investigate

Standard WordPress tables may include:

- `wp_users`
- `wp_usermeta`
- `wp_posts`
- `wp_postmeta`
- `wp_terms`
- `wp_term_taxonomy`
- `wp_term_relationships`
- `wp_comments`
- `wp_commentmeta`
- `wp_options`

If WooCommerce is active, inspect its actual version-specific order storage. Newer WooCommerce installations may use HPOS tables; do not assume all orders live in `wp_posts`/`wp_postmeta`.

Inspect all plugin-created tables and custom tables. LMS records may be stored in custom tables, post types, post metadata, user metadata, or a combination.

### 12.3 Data to inventory and preserve

At minimum investigate:

- All user accounts, including inactive/suspended accounts.
- Usernames and emails.
- Password hash format and compatibility.
- Names and profile fields.
- Roles and capabilities.
- User metadata.
- Instructor profiles.
- Course records and taxonomies.
- Sections/modules/lessons.
- Lesson content and attachments.
- Enrollments and access entitlements.
- Course progress and completion.
- Quiz definitions and questions.
- Quiz attempts and answers.
- Assessment results.
- Certificates and verification identifiers.
- Reviews and ratings.
- Orders, order items, refunds and payment references.
- Coupons/discount records if used.
- Blog posts, pages, authors, taxonomies and SEO metadata.
- Media/attachment records and physical files.
- Manual payment submissions and approvals.
- Instructor applications.
- Contact/lead submissions if required by retention policy.
- Relevant audit/history records.

### 12.4 MySQL/MariaDB to PostgreSQL

A MySQL/MariaDB database backup is **not normally restored directly as a PostgreSQL database backup**. The engines have different SQL dialects, types, identity behavior, indexes, constraints, and system catalogs.

The correct approach is:

1. Obtain a complete source backup.
2. Restore it to a temporary MySQL/MariaDB instance.
3. Inspect schema and data.
4. Design the target PostgreSQL schema using Drizzle.
5. Create explicit source-to-target mapping.
6. Extract records in a controlled way.
7. Transform incompatible types, dates, booleans, JSON, IDs, and relationships.
8. Load into PostgreSQL in dependency order.
9. Preserve source IDs where useful and safe, or maintain a source-to-target ID map.
10. Reconcile foreign keys and relationships.
11. Validate counts and sample records.
12. Run application-level verification.

Use a migration tool or controlled ETL scripts where appropriate, but never rely on a blind SQL dump conversion for a complex LMS.

### 12.5 Password and account continuity

- WordPress password hashes must be inspected.
- Never export or log plaintext passwords.
- Confirm whether the selected authentication library can verify the legacy hash format.
- If compatible, use a secure migration-on-login strategy only after testing.
- If incompatible, use a controlled password-reset/recovery process.
- Preserve account identity, course access, and historical learning records even if a password reset is required.
- Reconcile users across `letsuncover.pk` and `courses.letsuncover.pk`; do not assume one shared user table.

### 12.6 Migration safety gates

- Full backup before extraction.
- Backup integrity verification.
- Test restore.
- Test migration on a staging database.
- Record source counts.
- Record target counts.
- Verify representative users and their enrollments.
- Verify course progress, attempts, certificates, orders and payments.
- Verify media files.
- Plan final delta synchronization or a write-freeze/cutover window.
- Maintain rollback path.
- Do not decommission WordPress until owner signs off on migration acceptance.

---

## 13. Target Domain Modules

The new platform should be organized as a modular monolith with clear business boundaries.

Suggested domains:

1. Identity and Authentication
2. Roles and Permissions
3. Student Profiles
4. Instructor Profiles and Applications
5. Course Catalogue
6. Course Categories and Taxonomy
7. Curriculum / Sections / Lessons
8. Enrollment and Access Entitlements
9. Learning Progress
10. Assessments / Quizzes / Exams
11. Attempts / Answers / Results
12. Certificates and Verification
13. Reviews and Ratings
14. Commerce / Cart / Orders
15. Payments / Manual Payments / Refunds
16. CMS Pages and Page Sections
17. Blog / Authors / Categories
18. Media Library and Storage
19. Contact and Lead Management
20. Notifications and Email
21. Reporting and Analytics
22. Audit Logs
23. SEO and Redirect Management
24. Platform Settings

These are recommended domain boundaries based on public functionality and project scope. Confirm exact scope against the SRS and existing installation.

---

## 14. Recommended Frontend Mock Data

The frontend phase should use centralized, relationally consistent mock data.

Create realistic datasets for:

- Students with varied profile states.
- Instructors and their courses.
- Courses across all observed categories.
- Course curricula and lesson types.
- Enrollments in different statuses.
- Learning progress at different completion levels.
- Quiz/assessment attempts and results.
- Certificates.
- Orders and payment statuses.
- Reviews.
- Blog articles and authors.
- CMS pages and sections.
- Notifications.
- Admin users and roles.

Mock records should use stable IDs and coherent foreign-key-like references. A course displayed in the catalogue should be the same course referenced in student enrollment and instructor dashboards.

Clearly label mock data in code and keep it outside visual components. Do not present mock payment or enrollment operations as real transactions.

---

## 15. SEO, URLs and Redirect Preservation

The rebuild must preserve search visibility where possible.

Inventory:

- All indexed WordPress URLs.
- Course/category slugs.
- Blog post slugs.
- Page slugs.
- Canonical URLs.
- Meta titles and descriptions.
- Open Graph metadata.
- Structured data.
- XML sitemap behavior.
- Robots directives.
- Image alt text.
- Existing redirects.
- Search Console indexed URLs and important landing pages.

Create a URL mapping from every relevant legacy URL to its new canonical destination. Use permanent redirects only when the destination is equivalent. Avoid redirecting every removed URL to the homepage.

The primary and course subdomain may currently have separate URL patterns; decide whether the new product consolidates them or retains a storefront subdomain only after business and SEO review.

---

## 16. Security and Privacy Considerations

The new platform will handle personal information, account credentials, learning records, orders, and possibly payment-related data.

Requirements:

- Server-side authorization for every protected operation.
- Secure session cookies.
- Password hashing through a maintained authentication implementation.
- Rate limiting and abuse protection for login and recovery.
- Input validation and output encoding.
- Safe rich-text rendering.
- Secure media upload and access control.
- No secrets in client bundles.
- No sensitive data in logs.
- Audit important administrative actions.
- Payment verification must happen server-side.
- Protect student records from other students.
- Protect instructor access to only assigned/authorized learners and courses.
- Define data retention and deletion policies with the owner.

Publicly visible reCAPTCHA notices indicate bot protection on some login forms; confirm the current provider and where protection is enforced.

---

## 17. Open Questions — Must Be Answered Before Backend/Migration

### WordPress and hosting

- What WordPress version and PHP version are running?
- MySQL or MariaDB, and which version?
- Who has hosting, SSH, database and WordPress Admin access?
- Is there a staging environment?
- What theme and child theme are active?
- Which custom plugins were developed?
- Are there custom post types and custom tables?

### LMS

- Which LMS plugin is active and what version?
- Are there additional membership, video, quiz, certificate or reporting plugins?
- Where are courses, lessons, progress, quiz attempts and certificates stored?
- Are courses drip-released or prerequisite-based?
- Are there cohorts, bundles, subscriptions or lifetime-access rules?
- How are instructors assigned and compensated?

### Accounts

- Do the primary domain and course subdomain share WordPress users?
- Is SSO enabled?
- Are usernames unique across both systems?
- How are duplicate emails handled?
- Are inactive, blocked, deleted or pending users present?
- What password hash algorithm/version is in use?

### Commerce and payments

- Is WooCommerce used on either domain?
- Which payment gateways are active?
- Is manual payment enabled and how is proof approved?
- What order statuses and refund workflows exist?
- What exact event grants course access?
- Are coupons, bundles, subscriptions or installment plans used?

### Content and media

- Where are lesson videos hosted?
- Are videos downloadable or protected?
- Are there private attachments?
- Which SEO plugin is active?
- Which media/CDN provider is used?
- Are there external forms, email marketing, analytics or CRM integrations?

### Operations

- What is the required downtime window?
- Can old-site writes be frozen during final migration?
- Who approves migration reconciliation?
- What are backup retention and rollback expectations?
- Which old URLs must remain unchanged?

---

## 18. Research Findings vs. Unknowns

### Publicly observed

- Public website and related course storefront exist on separate hostnames.
- Public navigation includes courses/categories, instructor, contact, blog, about, free website, login and cart.
- Soban Tariq is publicly identified as founder and instructor.
- Course cards show ratings, reviews, categories, prices, discounts, instructors and sometimes duration/enrollment.
- A course detail/storefront experience includes cart, account, reviews and My Courses.
- Public blog and FAQ pages exist.
- Become a Teacher and Manual Payment links are exposed.
- Public contact details and social links are displayed.

### Not verified from public research

- Exact WordPress theme and plugin stack.
- Exact LMS plugin and version.
- Database schema and table names.
- Whether both domains share a database/session.
- Full list of user roles and capabilities.
- Exact instructor/admin dashboards.
- Complete lesson player and student classroom behavior.
- Payment provider implementation.
- Video/file storage provider.
- Password hash compatibility.
- Exact number of active users, courses, orders or enrollments.
- Full sitemap and all member-only routes.
- Actual backup/restore and migration feasibility.

Do not turn any unverified item into a factual implementation assumption.

---

## 19. Reference Links

### Primary public website

- Homepage: https://letsuncover.pk/
- About: https://letsuncover.pk/about-us/
- Contact: https://letsuncover.pk/contact/
- Blog: https://letsuncover.pk/blog/
- FAQ: https://letsuncover.pk/faq/
- Free Website: https://letsuncover.pk/get-your-free-website/
- Instructor profile: https://letsuncover.pk/profile/sobankhan/?view=instructor
- Instructor registration: https://letsuncover.pk/instructor-registration/
- Manual payment: https://letsuncover.pk/manual-payment/
- Success stories: https://letsuncover.pk/success-stories/
- Meeting/consultation: https://letsuncover.pk/meeting/

### Related course storefront

- Storefront: https://courses.letsuncover.pk/
- Storefront FAQ: https://courses.letsuncover.pk/pages/faqs

### Public company profile

- LinkedIn: https://pk.linkedin.com/company/lets-uncover

### Research source notes

The research snapshot was gathered from publicly indexed and crawlable pages on 16 November 2026. Some pages returned bot verification, timeout, or incomplete content. Page content, pricing, course counts, ratings, and public claims can change.

---

## 20. Instructions for Development Agents

1. Read `SRS.md`, `DESIGN.md`, `ARCHITECTURE.md`, `RULES.md`, and this file before implementation.
2. Treat project-owner decisions in Section 2 as binding.
3. Treat public website observations as reference evidence, not as an instruction to reproduce every old design decision.
4. Rebuild and improve the user experience; do not blindly copy poor or inconsistent legacy UI.
5. Preserve all existing relevant users and LMS history during migration.
6. Never invent database tables, plugin behavior, payment rules, or migration mappings.
7. Ask for the current developer's technical handover and source database inspection before finalizing migration design.
8. During frontend-only work, use realistic centralized mock data and do not implement production persistence prematurely.
9. Keep all code modular, typed, testable and suitable for parallel work.
10. Prefer server-side rendering and Server Components; use client-side code only where interaction requires it.
11. Use Next.js, not NestJS; Drizzle, not Prisma.
12. Use Server Actions for appropriate internal mutations in the future backend; do not claim they eliminate network communication.
13. Any conflict between documents must be reported and resolved explicitly.
14. Never delete or overwrite the legacy WordPress environment before migration validation and signed-off cutover.

---

**End of KNOWLEDGEBASE.md**
