# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
# Lets Uncover — Website, CMS & Learning Management System

**Document ID:** LU-SRS-001  
**Document Version:** 1.0  
**Status:** Initial comprehensive requirements baseline  
**Product:** Lets Uncover  
**Primary public domain:** https://letsuncover.pk/  
**Document audience:** Product owner, business stakeholders, UI/UX designers, software architects, frontend developers, backend developers, QA engineers, DevOps engineers, migration engineers, and AI development agents.

---

## Document Control

| Field | Value |
|---|---|
| Document title | Lets Uncover — Software Requirements Specification |
| Version | 1.0 |
| System scope | Public website, CMS, LMS, Student Portal, Instructor Portal, Admin Panel |
| Current implementation priority | Frontend-first |
| Intended application framework | Next.js App Router |
| Language | TypeScript |
| Intended database | PostgreSQL |
| Intended ORM | Drizzle ORM |
| Intended validation | Zod |
| Intended forms | React Hook Form where appropriate |
| UI foundation | Tailwind CSS, shadcn/ui, vetted compatible component libraries |
| Legacy platform | Existing WordPress-based website/LMS |
| Currency display | PKR where applicable |

### Versioning rule

Update this document when an approved requirement changes. Do not silently remove or weaken a requirement. Record material changes in the change log below.

### Change log

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-11-16 | Initial whole-system SRS baseline |

---

# 1. Introduction

## 1.1 Purpose

This Software Requirements Specification defines the expected functional and non-functional behaviour of the complete Lets Uncover digital platform.

It is intended to act as the shared source of truth for implementation and verification. Development agents must use this document to understand:

- What the system must do.
- Who is allowed to use each capability.
- Which workflows must be supported.
- What data the system must manage.
- How the website, CMS, and LMS relate to one another.
- What quality, security, performance, and accessibility standards apply.
- What is included in the current frontend phase and what belongs to future backend phases.
- How the completed system will be tested and accepted.

This SRS describes the target production system, not merely a static design prototype.

## 1.2 Scope

Lets Uncover is an online learning and digital education platform. The target system consists of the following connected areas:

1. **Public Website** — marketing pages, course discovery, instructor discovery, articles, contact, FAQs, and public information.
2. **CMS (Content Management System)** — controlled management of website pages, navigation, blog content, media, SEO metadata, testimonials, FAQs, and other publishable content.
3. **Course Catalogue and Commerce** — course information, pricing, cart, checkout, orders, payment records, coupons where approved, and enrollment creation.
4. **LMS (Learning Management System)** — course curriculum, lessons, video/resource presentation, progress, quizzes, assignments, grading, and certificates.
5. **Student Portal** — student dashboard, enrolled courses, classroom, assessments, notes, notifications, profile, and certificates.
6. **Instructor Portal** — instructor onboarding, course authoring, curriculum management, student oversight, assessments, submissions, grading, and earnings views if applicable.
7. **Admin Panel** — platform oversight, user and role management, course approvals, instructor applications, commerce operations, content moderation, reports, and settings.
8. **Platform Services** — authentication, authorization, notifications, media/file handling, audit events, configuration, and future integrations.
9. **Legacy Data Migration** — planned migration from the existing WordPress-based system while preserving existing users and related records.

The system must provide a coherent experience across these areas while keeping permissions and responsibilities distinct.

## 1.3 Intended audience

- Business owner and decision makers.
- Product manager/business analyst.
- UI/UX designer.
- Frontend development agents.
- Backend development agents.
- Database architect.
- QA/test automation agents.
- Security reviewer.
- DevOps/deployment engineer.
- Legacy migration engineer.

## 1.4 Product goals

- Provide a modern and trustworthy public learning website.
- Help visitors discover, compare, and enroll in courses.
- Provide students with a structured learning experience.
- Enable approved instructors to manage their teaching content and student work.
- Give administrators control over users, courses, commerce, and platform operations.
- Give authorized content editors a safe CMS workflow.
- Keep content, course, user, order, and learning records logically connected.
- Preserve legacy data during the eventual migration.
- Support mobile-first use without sacrificing desktop usability.
- Keep the codebase modular and maintainable for multiple developers and AI agents.

## 1.5 Definitions and terminology

| Term | Definition |
|---|---|
| LMS | Learning Management System; manages courses, lessons, enrollments, learning progress, assessments, and certificates. |
| CMS | Content Management System; manages public website content such as pages, articles, navigation, media, FAQs, and SEO metadata. |
| Public website | Pages accessible without signing in, subject to published content rules. |
| Student | A registered learner who can access courses in which they are enrolled. |
| Instructor | An approved teaching user who can manage assigned/owned courses and related learning activities. |
| Admin | A privileged platform operator. Exact admin levels must be configurable and least-privilege. |
| Content editor | A user authorized to draft and edit CMS content but not necessarily publish it. |
| Publisher | A user authorized to approve and publish CMS content. |
| Course | A structured learning product containing metadata, curriculum, lessons, and optional assessments/resources. |
| Section/module | A logical grouping of lessons within a course. |
| Lesson | A learning unit such as a video, text lesson, resource, quiz, or assignment. |
| Enrollment | A student's authorized access relationship to a course. |
| Order | A purchase record representing one or more purchased items. |
| Payment | A payment attempt or recorded payment associated with an order. |
| Manual payment | A payment method requiring a user to submit a reference/receipt for review. |
| CMS revision | A saved version of content used for history and rollback. |
| Draft | Content not publicly published. |
| Published | Content approved and available publicly according to publication rules. |
| Mock data | Local sample data used during frontend development; not a real production record. |
| Legacy data | Existing records held by the current WordPress/LMS system. |

## 1.6 References and related project documents

- `DESIGN.md` — visual design, page inventory, interaction patterns, frontend architecture principles, and UI acceptance criteria.
- Approved brand assets and content supplied by the business.
- Existing public website: `https://letsuncover.pk/`.
- Existing WordPress/LMS implementation and database, to be inspected during discovery/migration planning.
- Future technical architecture and security documents, to be created before production backend implementation.

If this SRS and DESIGN.md appear to conflict:
1. Product behaviour and business rules are defined by this SRS.
2. Visual presentation and design tokens are defined by DESIGN.md.
3. If the conflict affects scope, permissions, money, privacy, data migration, or security, stop and request a decision rather than guessing.

---

# 2. Overall Description

## 2.1 Product perspective

The new platform will replace or succeed the current WordPress-based public website/LMS experience. It should be designed as one integrated application with distinct public, student, instructor, CMS, and admin experiences.

The CMS and LMS are related but are not the same module:

- CMS controls public-facing editorial content.
- LMS controls courses and learning delivery.
- Commerce controls orders, payments, and enrollment-related financial records.
- Admin Panel provides operational governance across modules.

A course may be managed through LMS/course administration workflows, while a blog post or homepage section is managed through CMS workflows. Shared media, user identity, permissions, and audit capabilities may be used by multiple modules.

## 2.2 System context

### Main actors

- Anonymous visitor.
- Registered student.
- Instructor applicant.
- Approved instructor.
- Content author/editor.
- Content publisher.
- Support/operator role, if approved.
- Finance/payment reviewer, if approved.
- Administrator.
- Super Administrator.
- External payment provider, if selected.
- Email/notification provider, if selected.
- Media/video provider, if selected.
- Existing WordPress system as a migration source.

## 2.3 High-level system boundaries

### Included in the target system

- Public website and public content delivery.
- CMS authoring and publication workflows.
- Course catalogue and course detail presentation.
- Registration and account access.
- Cart, checkout, order, and payment records.
- Enrollment management.
- Student learning portal.
- Instructor portal.
- Admin operations.
- Media metadata and controlled asset handling.
- Notification records and provider integration boundaries.
- Reporting and audit trail.
- Data migration from the legacy platform.

### External dependencies

Specific providers are not yet confirmed. The architecture must keep provider-specific integrations replaceable.

Potential dependencies:
- Payment gateway(s).
- Email delivery provider.
- SMS/WhatsApp provider, if approved.
- Video hosting/streaming provider.
- File/object storage provider.
- Analytics/monitoring provider.
- CAPTCHA/anti-abuse service, if required.

Do not select or integrate a paid provider without business approval.

## 2.4 User classes and privileges

| User class | Typical capabilities | Restrictions |
|---|---|---|
| Visitor | Browse published public pages, courses, instructors, and articles; contact the business | Cannot access private dashboards or protected learning content |
| Student | Manage own profile, view own enrollments, access entitled courses, submit own work | Cannot view another student's private records |
| Instructor applicant | Submit and view own application status | Cannot access instructor tools before approval |
| Instructor | Manage authorized courses, curriculum, assessments, and relevant student work | Cannot manage unrelated users, payments, or platform settings |
| CMS author | Create/edit assigned CMS content and save drafts | Cannot publish unless granted permission |
| CMS publisher | Review and publish authorized CMS content | Cannot access unrelated admin capabilities by default |
| Support operator | View limited support information and assist within granted scope | No unrestricted finance, credential, or system configuration access |
| Payment reviewer | Review payment evidence and update payment review status | Cannot change unrelated course/user settings |
| Admin | Manage assigned platform operations | Must still follow permission boundaries |
| Super Admin | Manage system-wide configuration, roles, and privileged operations | Sensitive actions must be audited and protected |

The exact role names and permission matrix must be approved before production. Apply least privilege.

## 2.5 Operating environment

Target environment:
- Modern desktop browsers.
- Modern Android and iOS browsers.
- Responsive tablet browsers.
- Next.js-compatible hosting/runtime.
- PostgreSQL in the future production backend.
- Secure HTTPS deployment.
- Managed or self-hosted media/file services selected later.

Browser support must be defined by the deployment/QA plan. Avoid relying on experimental browser APIs for core flows.

## 2.6 Design and implementation constraints

- Application framework: Next.js App Router.
- Language: TypeScript, strict mode.
- Styling: Tailwind CSS.
- UI foundation: shadcn/ui and vetted compatible components.
- Future database: PostgreSQL.
- Future ORM: Drizzle ORM.
- Validation: Zod where appropriate.
- Forms: React Hook Form for complex forms where useful.
- Do not use NestJS.
- Do not use Prisma.
- Prefer Server Components for read-oriented composition and Client Components only where interactivity requires them.
- Future server-side mutations may use Next.js Server Actions with secure server-side validation and authorization.
- Server Actions use HTTP POST requests internally; they are not a mechanism for bypassing network/security boundaries.
- Keep domain logic separate from presentation.
- No giant page components or duplicated feature implementations.
- Do not weaken TypeScript, lint, or security controls to make a task appear complete.

## 2.7 Assumptions

The following are planning assumptions, not confirmed business facts:

1. The current public website is built on WordPress.
2. Existing user and LMS records may be stored in a MySQL/MariaDB-compatible database, but the exact schema and plugins must be inspected.
3. The target platform will use PostgreSQL and Drizzle.
4. PKR is the primary displayed currency.
5. Courses are the primary sellable learning product.
6. Instructors may need an application/approval process.
7. Some payments may require manual verification.
8. Student progress, quizzes, assignments, and certificates are expected LMS capabilities.
9. CMS publishing may need draft/review/publish workflows.
10. Current development begins with frontend and mock data.
11. Existing user data must be preserved during migration.
12. Exact payment providers, policies, instructor commissions, and content approval rules are pending business confirmation.

## 2.8 Dependencies

- Access to the existing WordPress admin and database/schema for discovery.
- Business-approved brand assets and copy.
- Approved legal policies.
- Approved payment methods and payment instructions.
- Approved instructor and course information.
- Provider credentials and contracts for future integrations.
- Hosting and domain/DNS decisions.
- Migration access and backup procedures.

---

# 3. Functional Requirements

## 3.1 Requirement conventions

Each requirement has a unique identifier.

Priority:
- **M — Must:** Required for the agreed production scope.
- **S — Should:** Important; may be sequenced after must-have work.
- **C — Could:** Optional enhancement subject to time/business approval.
- **TBC — To be confirmed:** Requires a business decision.

Verification:
- **UI:** Verified through user interface behaviour.
- **API:** Verified through server/service tests.
- **DB:** Verified through database integrity tests.
- **E2E:** Verified through end-to-end workflow.
- **SEC:** Verified through security testing/review.

During the frontend-only phase, requirements involving persistence, external services, and actual authorization can be represented by mock UI states, but must not be marked production-complete.

---

# 4. Identity, Authentication and Access Control

## 4.1 Account registration

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| IAM-001 | The system shall allow a visitor to create a student account using the approved registration fields. | M | UI/API/E2E |
| IAM-002 | The system shall validate required fields and reject invalid email formats. | M | UI/API |
| IAM-003 | The system shall enforce the approved password policy on the server. | M | API/SEC |
| IAM-004 | The system shall prevent duplicate accounts according to the approved identity policy. | M | API/DB |
| IAM-005 | The system shall communicate registration success or failure without exposing sensitive implementation details. | M | UI/E2E |
| IAM-006 | The system shall support an email verification workflow if required by the approved policy. | TBC | E2E |
| IAM-007 | The system shall assign the default student role to self-registered users unless an approved alternative flow applies. | M | API/DB |
| IAM-008 | Public registration shall never allow a user to self-assign privileged roles. | M | SEC |
| IAM-009 | The system shall record account creation timestamps. | M | DB |

## 4.2 Login and logout

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| IAM-010 | The system shall allow registered users to sign in using the approved identifier and credential method. | M | UI/API/E2E |
| IAM-011 | The system shall display a generic authentication failure message that does not reveal whether an account exists. | M | SEC |
| IAM-012 | The system shall establish a secure authenticated session after successful login. | M | API/SEC |
| IAM-013 | The system shall allow users to sign out and invalidate the applicable session. | M | E2E/SEC |
| IAM-014 | The system shall redirect authenticated users to an appropriate role landing page. | M | E2E |
| IAM-015 | The system shall prevent unauthenticated access to protected routes and resources. | M | SEC/E2E |
| IAM-016 | The system shall support session expiry and re-authentication according to security policy. | M | SEC |
| IAM-017 | The system should support secure session revocation for account/security events. | S | SEC |

## 4.3 Password recovery and security

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| IAM-020 | The system shall provide a password recovery request flow. | M | E2E |
| IAM-021 | Recovery responses shall not reveal whether an email is registered. | M | SEC |
| IAM-022 | Password reset tokens shall be random, time-limited, single-use, and stored securely. | M | SEC/DB |
| IAM-023 | The system shall enforce the password policy during reset. | M | API |
| IAM-024 | The system shall invalidate or rotate relevant sessions after a successful password reset according to policy. | M | SEC |
| IAM-025 | The system shall rate-limit authentication and recovery attempts. | M | SEC |
| IAM-026 | The system shall not store plaintext passwords. | M | SEC/DB |
| IAM-027 | The system should support optional multi-factor authentication for privileged roles in a later security phase. | S | SEC |

## 4.4 Roles and permissions

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| IAM-030 | The system shall enforce role-based access control on the server. | M | SEC |
| IAM-031 | The system shall support permission checks at module and action level. | M | SEC |
| IAM-032 | The system shall separate student, instructor, CMS, and administrative permissions. | M | SEC |
| IAM-033 | The system shall prevent students from accessing another student's private records. | M | SEC |
| IAM-034 | The system shall restrict instructors to courses and student work they are authorized to manage. | M | SEC |
| IAM-035 | The system shall prevent CMS authors from publishing content unless they have publish permission. | M | SEC |
| IAM-036 | The system shall restrict payment review actions to authorized payment/admin roles. | M | SEC |
| IAM-037 | The system shall prevent privilege escalation through client-side role changes or manipulated requests. | M | SEC |
| IAM-038 | Privileged role and permission changes shall be audited. | M | DB/SEC |
| IAM-039 | The system should support custom permission groups if operational complexity requires them. | S | API |

## 4.5 Profile management

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| IAM-040 | A user shall be able to view their own profile. | M | UI/E2E |
| IAM-041 | A user shall be able to update permitted profile fields. | M | API/E2E |
| IAM-042 | The system shall validate profile updates on the server. | M | API |
| IAM-043 | Sensitive account changes shall require appropriate re-authentication or verification where necessary. | S | SEC |
| IAM-044 | Users shall not be able to edit role, approval, payment, or account-security fields through ordinary profile forms. | M | SEC |
| IAM-045 | The system shall support profile image metadata and safe image handling if profile photos are enabled. | S | SEC |

---

# 5. Public Website Requirements

## 5.1 Global public website

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| WEB-001 | The system shall provide a public homepage accessible without authentication. | M | UI/E2E |
| WEB-002 | The public website shall provide consistent global navigation and footer elements. | M | UI |
| WEB-003 | The public website shall display only published and publicly visible content. | M | API/E2E |
| WEB-004 | The public website shall provide responsive layouts for mobile, tablet, and desktop. | M | UI |
| WEB-005 | The system shall provide custom not-found and error pages. | M | UI/E2E |
| WEB-006 | The system shall expose appropriate page metadata for search engines and social sharing. | M | UI |
| WEB-007 | Public pages shall use semantic headings and accessible navigation. | M | UI |
| WEB-008 | The public website shall not expose private student, instructor, order, or admin information. | M | SEC |
| WEB-009 | The system shall provide a consistent route for each approved public page. | M | E2E |
| WEB-010 | Public content shall be manageable through the CMS where applicable. | M | E2E |

## 5.2 Homepage

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| WEB-020 | The homepage shall display the approved brand identity and primary value proposition. | M | UI |
| WEB-021 | The homepage shall display selected/featured course categories based on CMS or catalogue configuration. | M | UI/API |
| WEB-022 | The homepage shall display featured courses selected by authorized users or defined rules. | M | UI/API |
| WEB-023 | The homepage may display featured instructors when approved data exists. | S | UI/API |
| WEB-024 | The homepage may display approved testimonials/success stories. | S | UI/API |
| WEB-025 | The homepage may display recent published articles. | S | UI/API |
| WEB-026 | The homepage shall provide clear navigation to the course catalogue. | M | UI |
| WEB-027 | The homepage shall not show unpublished, expired, or disabled promotional content. | M | API |
| WEB-028 | Homepage sections that are CMS-managed shall support configured ordering and visibility. | S | API/E2E |

## 5.3 Course discovery

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| WEB-030 | Visitors shall be able to browse the course catalogue. | M | UI/E2E |
| WEB-031 | Visitors shall be able to search courses by supported title/keyword fields. | M | UI/API |
| WEB-032 | Visitors shall be able to filter courses by category. | M | UI/API |
| WEB-033 | Visitors shall be able to filter by level/difficulty when course data defines it. | S | UI/API |
| WEB-034 | Visitors shall be able to filter by price range when pricing is available. | S | UI/API |
| WEB-035 | Visitors shall be able to filter by rating when valid rating data exists. | S | UI/API |
| WEB-036 | Visitors shall be able to sort courses using supported sort options. | S | UI/API |
| WEB-037 | The system shall display active filters and provide a clear-filters action. | M | UI |
| WEB-038 | The system shall display a useful empty state when no courses match. | M | UI |
| WEB-039 | The system shall provide pagination or another controlled result-loading method. | M | UI/API |
| WEB-040 | Catalogue filters shall be usable on mobile. | M | UI |
| WEB-041 | Only published and available courses shall appear in the public catalogue. | M | API/SEC |

## 5.4 Course detail

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| WEB-050 | Each published course shall have a public detail page. | M | UI/E2E |
| WEB-051 | The detail page shall display the course title, summary, description, and available metadata. | M | UI |
| WEB-052 | The detail page shall display the instructor or instructors associated with the course where applicable. | M | UI |
| WEB-053 | The detail page shall display the course curriculum according to its visibility rules. | M | UI |
| WEB-054 | The detail page shall display price and discount information from authoritative course/offer data. | M | API |
| WEB-055 | The detail page shall provide an enrollment/purchase action when the course is purchasable. | M | E2E |
| WEB-056 | The detail page shall display reviews only when approved and available. | S | API |
| WEB-057 | The detail page shall display course requirements and learning outcomes when supplied. | S | UI |
| WEB-058 | The system shall handle unavailable, unpublished, or removed course routes safely. | M | E2E |
| WEB-059 | The course detail page shall provide a clear mobile enrollment action without obscuring content. | M | UI |

## 5.5 Instructor directory and profiles

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| WEB-060 | The public website may provide an instructor directory. | S | UI |
| WEB-061 | Public instructor profiles shall display only approved public profile fields. | M | SEC |
| WEB-062 | Instructor profiles shall list the courses that are publicly available and associated with that instructor. | M | API |
| WEB-063 | The system shall not expose private instructor application data. | M | SEC |
| WEB-064 | The directory should support search/filtering if the instructor count justifies it. | S | UI/API |

## 5.6 Blog and articles

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| WEB-070 | The system shall provide a public listing of published blog articles. | M | UI/E2E |
| WEB-071 | Each published article shall have a detail route. | M | UI/E2E |
| WEB-072 | Article pages shall display title, content, publication date, and author fields where approved. | M | UI |
| WEB-073 | Blog listing shall support category/tag filtering where configured. | S | UI/API |
| WEB-074 | Blog listing shall support pagination. | M | UI/API |
| WEB-075 | Draft, scheduled, archived, or unpublished articles shall not be publicly accessible as published content. | M | SEC |
| WEB-076 | Article pages shall support SEO metadata and canonical URLs. | M | UI |

## 5.7 Other public pages

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| WEB-080 | The system shall provide approved About, Contact, FAQ, and other business information pages. | M | UI |
| WEB-081 | The Contact page shall provide approved contact methods and an inquiry form if required. | S | UI/API |
| WEB-082 | The FAQ page shall display approved questions and answers. | M | UI |
| WEB-083 | The system may provide a success-stories page using approved stories. | S | UI |
| WEB-084 | The system may provide an instructor recruitment/application landing page. | S | UI/E2E |
| WEB-085 | Legal pages shall use business-approved legal content. | M | UI |
| WEB-086 | Promotional/offer pages shall only be active when the business confirms the offer and its validity. | M | API |
| WEB-087 | The system shall not fabricate contact details, legal policies, promotional guarantees, or business claims. | M | Content QA |

---

# 6. CMS — Content Management System Requirements

## 6.1 CMS purpose and boundaries

The CMS manages public editorial content and site presentation content. It must not become an uncontrolled alternative to LMS course management.

CMS-managed content includes, where approved:
- Static/informational pages.
- Page sections and reusable content blocks.
- Blog articles.
- Categories/tags for editorial content.
- Navigation menus.
- FAQs.
- Testimonials and success stories.
- Homepage featured content selections.
- Media library metadata.
- SEO metadata.
- Redirect records.
- Publication schedules.
- Content revisions.

Course curriculum, student progress, assessments, orders, and payments remain in their respective LMS/commerce modules.

## 6.2 CMS dashboard

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CMS-001 | Authorized CMS users shall be able to access a CMS dashboard. | M | UI/SEC |
| CMS-002 | The dashboard shall summarize content counts by status. | S | UI/API |
| CMS-003 | The dashboard shall show recent content activity available to the current user. | S | UI/API |
| CMS-004 | The dashboard shall provide shortcuts to authorized content modules. | M | UI |
| CMS-005 | CMS users shall only see modules and actions allowed by their permissions. | M | SEC |

## 6.3 Page management

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CMS-010 | Authorized users shall be able to create a page draft. | M | UI/API |
| CMS-011 | Authorized users shall be able to edit pages they are permitted to manage. | M | API/SEC |
| CMS-012 | A page shall support title, slug, content/sections, status, and relevant metadata. | M | DB |
| CMS-013 | The system shall validate page slugs and prevent conflicting public routes. | M | API/DB |
| CMS-014 | Authorized users shall be able to preview a draft without making it public. | M | E2E |
| CMS-015 | Authorized publishers shall be able to publish or unpublish a page. | M | API/SEC |
| CMS-016 | The system shall support scheduled publication if approved. | S | API |
| CMS-017 | The system shall preserve page revision history. | S | DB |
| CMS-018 | Authorized users shall be able to restore a prior revision subject to permission. | S | API |
| CMS-019 | The system shall support an archive state distinct from deletion. | S | API |
| CMS-020 | Deleting a page shall require appropriate permission and confirmation. | M | SEC |

## 6.4 Page sections and content blocks

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CMS-030 | CMS pages shall support approved reusable content block types. | S | UI/API |
| CMS-031 | Authorized editors shall be able to add, edit, remove, and reorder supported blocks. | S | UI/API |
| CMS-032 | Each block shall validate its required fields and content format. | M | API |
| CMS-033 | The system shall prevent unsupported block types from being published. | M | API |
| CMS-034 | Page previews shall reflect the actual public rendering rules. | S | E2E |
| CMS-035 | The system shall preserve responsive behaviour for CMS-authored content. | M | UI |
| CMS-036 | The CMS shall not permit arbitrary unsafe script injection through rich text or block fields. | M | SEC |

Potential initial block types:
- Hero.
- Rich text.
- Image with text.
- Image gallery.
- Featured course collection.
- Course category collection.
- Instructor collection.
- Testimonial collection.
- FAQ accordion.
- CTA/banner.
- Article collection.
- Contact information block.

The final block catalogue must be deliberately limited and documented. Do not create an unrestricted page builder unless separately approved.

## 6.5 Blog/article management

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CMS-040 | Authorized users shall be able to create and edit article drafts. | M | UI/API |
| CMS-041 | Articles shall support title, slug, excerpt, body, cover media, author, category/tag, and status as applicable. | M | DB |
| CMS-042 | Articles shall support draft, review, published, scheduled, and archived states where configured. | S | API |
| CMS-043 | The system shall validate required article fields before publication. | M | API |
| CMS-044 | The system shall support article preview. | M | E2E |
| CMS-045 | The system shall support publication date and updated date. | M | DB |
| CMS-046 | The system shall support SEO title, description, canonical URL, and social preview metadata. | M | DB |
| CMS-047 | The system shall prevent duplicate/conflicting slugs. | M | DB |
| CMS-048 | The system shall retain article revision history where enabled. | S | DB |
| CMS-049 | The system shall support author attribution according to approved editorial policy. | S | API |

## 6.6 Navigation/menu management

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CMS-050 | Authorized publishers shall be able to manage approved public navigation menus. | S | UI/API |
| CMS-051 | Menu items shall support label, destination, order, and visibility. | M | DB |
| CMS-052 | The system shall validate internal destinations and safe external URLs. | M | SEC |
| CMS-053 | The system shall support nested items only to the approved depth. | S | UI |
| CMS-054 | The system shall prevent unpublished/private routes from being exposed accidentally through public menus. | M | API |
| CMS-055 | The public navigation shall update from the published menu configuration. | S | E2E |

## 6.7 Media library

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CMS-060 | Authorized users shall be able to browse media records they are permitted to access. | M | UI/SEC |
| CMS-061 | The media library shall store metadata such as filename, type, size, dimensions, alt text, and usage references where available. | M | DB |
| CMS-062 | The system shall validate permitted file types and size limits before accepting uploads. | M | API/SEC |
| CMS-063 | The system shall prevent executable or disallowed file uploads. | M | SEC |
| CMS-064 | Images shall support meaningful alt text. | M | UI/DB |
| CMS-065 | Authorized users shall be able to update media metadata. | S | API |
| CMS-066 | The system shall warn or prevent deletion of media currently referenced by published content. | M | API |
| CMS-067 | Media storage shall be abstracted from the CMS so a provider can be changed without redesigning the content model. | S | Architecture |
| CMS-068 | The system shall not expose private uploads through public URLs without authorization. | M | SEC |

Real file upload/storage is out of scope for the frontend-only phase. The UI may use sample assets and mock upload states.

## 6.8 FAQ, testimonials, success stories

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CMS-070 | Authorized users shall be able to create and manage FAQ entries. | S | UI/API |
| CMS-071 | FAQ entries shall support question, answer, category/order, and publication state. | S | DB |
| CMS-072 | Authorized users shall be able to manage testimonial records. | S | UI/API |
| CMS-073 | Testimonial records shall support attribution/consent metadata where required by policy. | M | DB |
| CMS-074 | The system shall support moderation before testimonials/success stories are publicly displayed. | M | SEC |
| CMS-075 | The system shall not publish unapproved testimonials as verified customer statements. | M | Content QA |

## 6.9 SEO management

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CMS-080 | CMS-managed pages and articles shall support SEO title and meta description. | M | UI/API |
| CMS-081 | Public pages shall generate canonical URLs according to routing rules. | M | UI |
| CMS-082 | The system shall support social sharing metadata. | S | UI |
| CMS-083 | The system shall generate or maintain sitemap entries for eligible public content. | M | E2E |
| CMS-084 | Draft, private, and noindex content shall not be included in public sitemap output. | M | SEC |
| CMS-085 | The system should support redirect management for changed legacy URLs. | S | API |
| CMS-086 | The system shall avoid duplicate public routes and conflicting canonical values. | M | API |

## 6.10 Content workflow and revision history

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CMS-090 | The CMS shall support configurable content states such as draft, review, published, scheduled, and archived. | S | API |
| CMS-091 | The CMS shall enforce role permissions for editing, reviewing, publishing, and archiving. | M | SEC |
| CMS-092 | The CMS shall record author, last editor, creation time, and update time. | M | DB |
| CMS-093 | The CMS shall record publication/unpublication events. | M | DB |
| CMS-094 | The CMS should preserve revisions and allow authorized restoration. | S | DB |
| CMS-095 | The CMS shall provide a preview path that does not expose unpublished content publicly. | M | SEC |
| CMS-096 | Scheduled publishing shall use a reliable server-side scheduler if implemented. | S | API |
| CMS-097 | The system shall handle a failed scheduled publication with a visible operational status. | S | API |

## 6.11 CMS audit

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CMS-100 | The system shall record important CMS actions in an audit log. | M | DB |
| CMS-101 | Audit events shall identify actor, action, target, timestamp, and relevant outcome. | M | DB |
| CMS-102 | Ordinary CMS users shall not be able to alter or delete audit records. | M | SEC |
| CMS-103 | Authorized administrators shall be able to search/filter audit events according to permission. | S | UI/API |

---

# 7. Course and Catalogue Management

## 7.1 Course lifecycle

A course may have states such as:
- Draft.
- Submitted for review.
- Changes requested.
- Approved.
- Published.
- Unpublished.
- Archived.

The exact lifecycle and who may transition each state must be confirmed. The system must not assume every instructor can publish directly.

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CRS-001 | Authorized users shall be able to create a course draft. | M | UI/API |
| CRS-002 | A course shall have a unique stable identifier and public slug where applicable. | M | DB |
| CRS-003 | A course shall support title, short description, full description, category, level, language, and media metadata. | M | DB |
| CRS-004 | A course shall support learning outcomes and requirements. | S | DB |
| CRS-005 | A course shall be associated with one or more authorized instructors according to policy. | M | DB |
| CRS-006 | A course shall support a price/currency configuration where it is paid. | M | DB |
| CRS-007 | A course shall support free/purchase availability according to business rules. | M | API |
| CRS-008 | The system shall validate course information before submission/publication. | M | API |
| CRS-009 | Authorized reviewers shall be able to approve, reject, or request changes to a course. | S | API |
| CRS-010 | Only eligible published courses shall be publicly discoverable. | M | API |
| CRS-011 | The system shall retain course status history for important transitions. | S | DB |
| CRS-012 | The system shall support course archiving without destroying historical enrollments. | M | DB |

## 7.2 Categories and tags

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CRS-020 | Authorized users shall manage course categories. | M | UI/API |
| CRS-021 | Categories shall support name, slug, description, display order, and status. | M | DB |
| CRS-022 | Category slugs shall be unique. | M | DB |
| CRS-023 | Courses shall be associated with valid categories. | M | DB |
| CRS-024 | The system should support tags for flexible discovery. | S | DB |
| CRS-025 | Category deletion shall be restricted when referenced by courses unless reassignment is handled. | M | DB |

## 7.3 Curriculum and lessons

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CRS-030 | A course shall support ordered sections/modules. | M | DB |
| CRS-031 | A section shall support ordered lessons. | M | DB |
| CRS-032 | Authorized instructors/editors shall be able to add, edit, reorder, and remove sections/lessons within permission. | M | UI/API |
| CRS-033 | Lessons shall support approved types such as video, text, resource, quiz, or assignment. | M | DB |
| CRS-034 | Lessons shall support title, description, order, and relevant content/resource metadata. | M | DB |
| CRS-035 | The system shall support preview/free lessons only according to course policy. | S | API |
| CRS-036 | The system shall preserve curriculum references needed by existing enrollments and progress records. | M | DB |
| CRS-037 | Removing or restructuring a lesson shall not silently destroy historical progress/submission records. | M | DB |
| CRS-038 | Course curriculum shall be presented in a consistent order to students. | M | UI/API |

## 7.4 Course media/resources

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| CRS-040 | Lessons may reference approved video/media resources. | M | DB |
| CRS-041 | The system shall enforce access rules for protected course media. | M | SEC |
| CRS-042 | Lessons may provide downloadable resources where permitted. | S | SEC |
| CRS-043 | The system shall validate media/resource metadata and allowed types. | M | API |
| CRS-044 | The system shall not expose private resource links to unauthorized users. | M | SEC |
| CRS-045 | Video hosting/streaming provider shall be selected separately and integrated behind a replaceable service boundary. | M | Architecture |

---

# 8. Commerce, Orders, Payments and Enrollment

## 8.1 Cart

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| COM-001 | A visitor/student shall be able to add eligible courses to a cart. | M | E2E |
| COM-002 | The system shall prevent duplicate cart items where duplicate purchase is not allowed. | M | API |
| COM-003 | Users shall be able to remove cart items. | M | E2E |
| COM-004 | The cart shall display current authoritative course prices. | M | API |
| COM-005 | The cart shall recalculate totals server-side during checkout. | M | SEC |
| COM-006 | The system shall handle courses that become unavailable or change price before checkout. | M | E2E |
| COM-007 | The cart shall provide a useful empty state. | M | UI |

## 8.2 Checkout and orders

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| COM-010 | The system shall provide a checkout flow for eligible cart items. | M | E2E |
| COM-011 | Checkout shall show order items, prices, discounts, and total. | M | UI |
| COM-012 | The server shall calculate and validate all monetary totals. | M | API/SEC |
| COM-013 | The system shall create an order record with a unique order identifier. | M | DB |
| COM-014 | The order shall record item, price, currency, discount, and total snapshots at purchase time. | M | DB |
| COM-015 | The system shall prevent client-side manipulation of final price or payment status. | M | SEC |
| COM-016 | The system shall provide order confirmation/pending/failure states. | M | E2E |
| COM-017 | The system shall retain order history for authorized users and administrators. | M | DB |
| COM-018 | The system shall prevent accidental duplicate order creation through idempotency or equivalent safeguards. | M | API |

## 8.3 Coupons and discounts

These features require business confirmation before production.

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| COM-020 | The system may support coupon codes. | TBC | API |
| COM-021 | A coupon shall define type, value, validity, usage constraints, and status if enabled. | TBC | DB |
| COM-022 | The server shall validate coupon eligibility and calculate the discount. | TBC | API/SEC |
| COM-023 | The system shall prevent expired, disabled, or over-limit coupons from being applied. | TBC | API |
| COM-024 | The order shall preserve the applied discount snapshot. | TBC | DB |

## 8.4 Payment methods and records

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| COM-030 | The system shall support only business-approved payment methods. | M | API |
| COM-031 | The system shall create a payment record associated with an order. | M | DB |
| COM-032 | Payment status shall be controlled by trusted server/provider/reviewer events, not arbitrary client input. | M | SEC |
| COM-033 | The system shall support pending, successful, failed, cancelled, and refunded states as applicable. | M | DB |
| COM-034 | The system shall store provider references and transaction metadata safely. | M | DB/SEC |
| COM-035 | The system shall not store raw card data unless a separately approved compliant architecture requires it; prefer provider-hosted/tokenized payment. | M | SEC |
| COM-036 | Payment webhooks, if used, shall be authenticated, verified, and idempotent. | M | SEC |
| COM-037 | The system shall provide a payment history view to authorized users. | S | UI/API |

## 8.5 Manual payment

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| COM-040 | The system may offer manual payment if approved by the business. | TBC | E2E |
| COM-041 | The system shall display only verified business-provided payment instructions. | M | Content QA |
| COM-042 | A user shall be able to submit a payment reference and permitted proof metadata. | TBC | API |
| COM-043 | The system shall mark a submitted manual payment as awaiting review. | M | DB |
| COM-044 | Authorized reviewers shall be able to approve or reject a manual payment. | M | API/SEC |
| COM-045 | Review actions shall record reviewer, timestamp, outcome, and reason where applicable. | M | DB |
| COM-046 | Rejected payments shall not create active course access unless another valid payment condition is met. | M | API |
| COM-047 | The system shall notify the user of a payment status change through configured channels. | S | E2E |

## 8.6 Enrollment

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| ENR-001 | The system shall create an enrollment when the approved access condition is satisfied. | M | API/DB |
| ENR-002 | Enrollment shall link a student to a course. | M | DB |
| ENR-003 | Enrollment shall record source, status, and relevant timestamps. | M | DB |
| ENR-004 | A student shall only access courses for which they have valid access or explicitly permitted preview access. | M | SEC |
| ENR-005 | The system shall prevent duplicate active enrollments where business rules prohibit them. | M | DB |
| ENR-006 | The system shall support approved complimentary/manual enrollment workflows. | TBC | API |
| ENR-007 | Revoking or expiring access shall not silently delete historical learning records. | M | DB |
| ENR-008 | Enrollment creation shall be consistent with order/payment state and protected against race conditions. | M | API |

---

# 9. Student LMS Requirements

## 9.1 Student dashboard

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| STU-001 | A student shall see a dashboard after authentication. | M | E2E |
| STU-002 | The dashboard shall show the student's enrolled courses. | M | API |
| STU-003 | The dashboard shall provide a continue-learning action for an in-progress course. | M | E2E |
| STU-004 | The dashboard shall show learning progress derived from lesson completion records. | M | API |
| STU-005 | The dashboard may show upcoming assessments and recent activity. | S | API |
| STU-006 | The dashboard shall not expose other students' data. | M | SEC |
| STU-007 | Empty states shall guide a student toward course discovery. | M | UI |

## 9.2 My courses and course access

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| STU-010 | Students shall be able to view their own active and historical course enrollments according to policy. | M | API |
| STU-011 | Students shall be able to filter courses by progress/status. | S | UI |
| STU-012 | Students shall be able to open a course overview for an entitled course. | M | SEC/E2E |
| STU-013 | The course overview shall display curriculum and progress. | M | UI/API |
| STU-014 | The system shall distinguish completed, in-progress, locked, and unavailable lessons. | M | UI/API |
| STU-015 | The system shall enforce enrollment and lesson access rules server-side. | M | SEC |

## 9.3 Learning classroom

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| STU-020 | An entitled student shall be able to open an accessible lesson. | M | SEC/E2E |
| STU-021 | The classroom shall display lesson content using the approved lesson type renderer. | M | UI |
| STU-022 | The classroom shall provide curriculum navigation. | M | UI |
| STU-023 | Students shall be able to navigate to permitted previous/next lessons. | M | E2E |
| STU-024 | The system shall display lesson resources where access is permitted. | S | SEC |
| STU-025 | The system shall provide an accessible responsive video player experience when video content is available. | M | UI |
| STU-026 | The system should support captions/transcripts when supplied by the content owner/provider. | S | UI |
| STU-027 | The system shall handle unavailable or failed media with a useful error state. | M | UI |
| STU-028 | The classroom shall not expose protected media to unauthorized users. | M | SEC |

## 9.4 Learning progress

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| STU-030 | The system shall record lesson completion for an enrolled student. | M | API/DB |
| STU-031 | The system shall calculate course progress using a documented consistent rule. | M | API |
| STU-032 | Students shall be able to see their own course progress. | M | UI |
| STU-033 | The system shall avoid duplicate or contradictory completion records. | M | DB |
| STU-034 | Progress updates shall be associated with the correct student, course, and lesson. | M | DB |
| STU-035 | The system shall preserve historical progress during course edits and migration. | M | DB |
| STU-036 | Video watch-time tracking, if implemented, shall follow a documented policy and provider capability. | TBC | API |

## 9.5 Notes

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| STU-040 | Students may create personal notes associated with a course or lesson. | S | API |
| STU-041 | Students shall be able to view and edit their own notes. | S | API |
| STU-042 | Students shall not access another student's private notes. | M | SEC |
| STU-043 | The system should support note search/filtering. | C | UI/API |

## 9.6 Quizzes and assessments

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| STU-050 | Students shall be able to view quizzes available to them. | M | API |
| STU-051 | The system shall enforce quiz availability and enrollment rules. | M | SEC |
| STU-052 | The quiz interface shall display instructions, questions, and supported answer types. | M | UI |
| STU-053 | The system shall support question navigation where permitted by quiz configuration. | S | UI |
| STU-054 | The system shall record quiz attempts and submitted answers. | M | DB |
| STU-055 | The system shall enforce attempt limits and time limits when configured. | S | API |
| STU-056 | The system shall calculate objective-question scores using server-side logic. | M | API |
| STU-057 | The system shall support manual grading for question types that require it, if enabled. | S | API |
| STU-058 | Students shall be able to view released results and feedback according to assessment policy. | M | API |
| STU-059 | The system shall prevent unauthorized access to answer keys before release. | M | SEC |

## 9.7 Assignments

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| STU-060 | Students shall be able to view assignments associated with their enrolled courses. | M | API |
| STU-061 | Assignment detail shall display instructions, due date, and allowed submission type. | M | UI |
| STU-062 | Students shall be able to submit permitted assignment responses. | M | E2E |
| STU-063 | The system shall validate submission type and applicable file restrictions. | M | SEC |
| STU-064 | The system shall record submission time and status. | M | DB |
| STU-065 | The system shall prevent unauthorized access to another student's submission. | M | SEC |
| STU-066 | Students shall be able to view released grades and instructor feedback. | M | API |
| STU-067 | Late submission behaviour shall follow the configured assignment policy. | S | API |

## 9.8 Certificates

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| STU-070 | The system shall identify when a student satisfies approved course completion criteria. | M | API |
| STU-071 | The system shall issue a certificate only when the configured eligibility rules are satisfied. | M | API |
| STU-072 | Certificates shall have a unique identifier or verification reference. | S | DB |
| STU-073 | Students shall be able to view their own issued certificates. | M | SEC |
| STU-074 | Public certificate verification, if enabled, shall reveal only approved verification fields. | S | SEC |
| STU-075 | The system shall preserve historical certificate records. | M | DB |

## 9.9 Student notifications

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| STU-080 | Students shall be able to view relevant platform and learning notifications. | S | UI/API |
| STU-081 | Notifications shall support read/unread status. | S | DB |
| STU-082 | Notifications shall link to the relevant authorized destination where appropriate. | S | E2E |
| STU-083 | The system shall not expose private notification content to other users. | M | SEC |

---

# 10. Instructor Portal Requirements

## 10.1 Instructor application and approval

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| INS-001 | A visitor/student may submit an instructor application if recruitment is enabled. | TBC | E2E |
| INS-002 | The application shall collect only approved applicant information. | M | UI/API |
| INS-003 | The system shall record application submission time and status. | M | DB |
| INS-004 | Applicants shall be able to view their own application status. | S | SEC |
| INS-005 | Authorized reviewers shall be able to review applications. | M | SEC |
| INS-006 | Reviewers shall be able to approve, reject, or request additional information if policy permits. | S | API |
| INS-007 | Only approved users shall receive instructor permissions. | M | SEC |
| INS-008 | Application decisions shall be audited. | M | DB |
| INS-009 | Applicants shall receive status notifications through configured channels. | S | E2E |

## 10.2 Instructor dashboard

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| INS-010 | Approved instructors shall access an instructor dashboard. | M | SEC/E2E |
| INS-011 | The dashboard shall show the instructor's authorized courses and relevant statuses. | M | API |
| INS-012 | The dashboard may show student/enrollment summaries. | S | API |
| INS-013 | The dashboard shall identify pending assessment reviews. | M | API |
| INS-014 | The dashboard shall provide shortcuts to authorized teaching tasks. | M | UI |
| INS-015 | Instructor statistics shall be derived from consistent records. | M | API |

## 10.3 Course authoring and management

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| INS-020 | Instructors shall be able to create course drafts when permitted. | M | API |
| INS-021 | Instructors shall be able to edit courses they own or are assigned to manage. | M | SEC |
| INS-022 | Instructors shall not edit courses outside their permission scope. | M | SEC |
| INS-023 | The system shall validate course data before submission. | M | API |
| INS-024 | Instructors shall be able to submit a course for review where approval is required. | S | E2E |
| INS-025 | Instructors shall be able to view review feedback/status. | S | UI |
| INS-026 | Direct publication shall be allowed only if the business policy grants that permission. | TBC | SEC |
| INS-027 | Course edits after publication shall follow the approved review/versioning policy. | S | API |

## 10.4 Curriculum authoring

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| INS-030 | Authorized instructors shall manage course sections and lessons. | M | API |
| INS-031 | Instructors shall be able to reorder sections and lessons. | S | UI/API |
| INS-032 | Instructors shall be able to define supported lesson content types. | M | API |
| INS-033 | The system shall validate lesson metadata and media references. | M | API |
| INS-034 | Instructors shall be able to preview curriculum structure. | S | UI |
| INS-035 | Curriculum edits shall preserve historical student progress where possible. | M | DB |

## 10.5 Instructor student management

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| INS-040 | Instructors shall be able to view students enrolled in their authorized courses. | M | SEC |
| INS-041 | Instructors shall see only student information necessary for teaching. | M | SEC |
| INS-042 | Instructors shall be able to view relevant course progress. | S | API |
| INS-043 | Instructors shall not access unrelated student account, payment, or private data. | M | SEC |

## 10.6 Instructor quizzes and assignments

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| INS-050 | Instructors shall be able to create/manage quizzes for authorized courses if permitted. | M | API |
| INS-051 | Quiz configuration shall support approved question types and scoring rules. | M | API |
| INS-052 | Instructors shall be able to create/manage assignments for authorized courses. | M | API |
| INS-053 | The system shall validate assessment configuration before publication. | M | API |
| INS-054 | Instructors shall not access answer/submission data outside their course scope. | M | SEC |

## 10.7 Grading and feedback

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| INS-060 | Instructors shall be able to view submissions for authorized courses. | M | SEC |
| INS-061 | Instructors shall be able to assign grades/scores according to assessment rules. | M | API |
| INS-062 | Instructors shall be able to provide written feedback. | M | API |
| INS-063 | The system shall record grader, grading timestamp, and grade state. | M | DB |
| INS-064 | Students shall only see feedback when it is released according to policy. | M | SEC |
| INS-065 | Grade changes shall be auditable. | M | DB |

## 10.8 Instructor earnings

This module depends on the business model and must not be treated as confirmed until approved.

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| INS-070 | The system may show instructor earnings if instructor compensation is managed by the platform. | TBC | UI/API |
| INS-071 | Earnings shall derive from verified financial records and approved commission rules. | TBC | API/DB |
| INS-072 | Instructors shall only see their own permitted earnings information. | TBC | SEC |
| INS-073 | Payout status and history shall be auditable if payouts are supported. | TBC | DB |

---

# 11. Admin Panel Requirements

## 11.1 Admin dashboard

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| ADM-001 | Authorized administrators shall access an admin dashboard. | M | SEC/E2E |
| ADM-002 | Dashboard metrics shall derive from authoritative system records. | M | API |
| ADM-003 | The dashboard shall show pending operational tasks within the admin's permissions. | S | API |
| ADM-004 | Dashboard data shall respect role/permission scope. | M | SEC |
| ADM-005 | The system shall distinguish sample/demo data from production data. | M | UI |

## 11.2 User management

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| ADM-010 | Authorized admins shall search and filter user records. | M | UI/API |
| ADM-011 | Authorized admins shall view user details permitted by their role. | M | SEC |
| ADM-012 | Authorized admins shall update approved user status fields. | M | API |
| ADM-013 | Privileged role assignment shall require explicit permission and audit logging. | M | SEC |
| ADM-014 | The system shall support account suspension/reactivation according to policy. | S | API |
| ADM-015 | The system shall not allow ordinary admins to retrieve plaintext passwords or secret authentication material. | M | SEC |
| ADM-016 | Sensitive user actions shall be auditable. | M | DB |

## 11.3 Instructor administration

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| ADM-020 | Authorized admins shall manage instructor records. | M | API |
| ADM-021 | Authorized admins shall review instructor applications. | M | E2E |
| ADM-022 | The system shall record approval/rejection decisions and reviewer identity. | M | DB |
| ADM-023 | Admins shall be able to assign/remove instructor permissions only within their authority. | M | SEC |
| ADM-024 | Instructor status changes shall not silently delete associated courses or learning records. | M | DB |

## 11.4 Course administration

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| ADM-030 | Authorized admins shall view and search all courses. | M | UI/API |
| ADM-031 | Authorized admins shall review course submissions where the workflow is enabled. | S | E2E |
| ADM-032 | Authorized admins shall manage course publication status within permission. | M | API |
| ADM-033 | Authorized admins shall manage course categories. | M | API |
| ADM-034 | Course status changes shall be recorded. | M | DB |
| ADM-035 | Admin course edits shall preserve related enrollments and learning history. | M | DB |

## 11.5 Orders and payment administration

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| ADM-040 | Authorized admins shall search and view orders. | M | API |
| ADM-041 | Authorized admins shall view related payment records. | M | SEC |
| ADM-042 | Payment reviewers shall review manual payment submissions. | TBC | E2E |
| ADM-043 | Payment review actions shall record reviewer, timestamp, outcome, and reason. | M | DB |
| ADM-044 | Admin users shall not arbitrarily set payment success without an authorized, auditable process. | M | SEC |
| ADM-045 | Refunds/adjustments shall follow a separately approved financial policy. | TBC | API |
| ADM-046 | Financial records shall not be hard-deleted through ordinary admin workflows. | M | DB |

## 11.6 Content moderation

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| ADM-050 | Authorized admins shall moderate reviews and testimonials. | M | API |
| ADM-051 | Authorized admins shall manage blog/content permissions as assigned. | M | SEC |
| ADM-052 | The system shall preserve moderation status and decision history. | M | DB |
| ADM-053 | The system shall prevent unapproved content from appearing publicly. | M | SEC |

## 11.7 Reports and audit

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| ADM-060 | Authorized admins shall view operational reports within their permissions. | S | UI/API |
| ADM-061 | Reports shall identify the date range and metric definitions. | M | UI |
| ADM-062 | Financial reports shall use authoritative payment/order records. | M | API |
| ADM-063 | The system shall provide searchable audit events to authorized administrators. | S | UI/API |
| ADM-064 | Audit logs shall be protected from unauthorized modification. | M | SEC |

## 11.8 Platform settings

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| ADM-070 | Super Admin shall manage approved platform-level settings. | M | SEC |
| ADM-071 | Settings shall be validated before saving. | M | API |
| ADM-072 | Sensitive settings/secrets shall not be exposed in the browser. | M | SEC |
| ADM-073 | Changes to sensitive configuration shall be audited. | M | DB |
| ADM-074 | The system shall provide safe defaults if optional settings are missing. | M | API |

---

# 12. Notifications and Communication

## 12.1 Notification events

Potential events include:
- Registration/verification.
- Password reset.
- Instructor application received.
- Instructor application decision.
- Course submitted/reviewed.
- Order created.
- Payment pending/success/failure/rejected.
- Enrollment created.
- New course announcement.
- Assignment due/reminder.
- Assignment graded/feedback released.
- Quiz result released.
- Certificate issued.
- Admin operational alerts.

The final event catalogue and delivery channels require business approval.

## 12.2 Requirements

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| NTF-001 | The system shall create notification events for configured business events. | S | API |
| NTF-002 | Notifications shall be associated with the intended recipient. | M | DB |
| NTF-003 | Users shall only view their own notifications unless an authorized operational role requires otherwise. | M | SEC |
| NTF-004 | The system shall support in-app notification records. | S | UI/API |
| NTF-005 | The system may send email notifications through an approved provider. | TBC | E2E |
| NTF-006 | Notification delivery failure shall not corrupt the underlying order, enrollment, or assessment transaction. | M | API |
| NTF-007 | The system shall avoid sending duplicate notifications for retried events where idempotency is required. | S | API |
| NTF-008 | Notification templates shall be centrally managed and reviewed. | S | CMS/admin |

Do not claim an email, SMS, or WhatsApp message has been sent when only a frontend mock state exists.

---

# 13. Search, Filtering and Discovery

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| SRC-001 | Public course search shall search approved course fields. | M | API |
| SRC-002 | CMS users shall be able to search content records within their permissions. | S | API |
| SRC-003 | Admin users shall be able to search records within their permissions. | M | API |
| SRC-004 | Search results shall not expose private records to unauthorized users. | M | SEC |
| SRC-005 | Filters and sorting shall be deterministic and documented. | M | API |
| SRC-006 | Empty results shall produce a useful empty state. | M | UI |
| SRC-007 | Search inputs shall be protected against abusive request patterns. | S | SEC |
| SRC-008 | Search state may be reflected in URL query parameters where useful and safe. | S | UI |

---

# 14. Data Requirements and Conceptual Domain Model

This section identifies conceptual entities. It is not the final physical database schema. Exact columns, constraints, indexes, relationships, and normalization must be designed in a separate database specification after legacy discovery and business confirmation.

## 14.1 Identity and access entities

- User
- UserProfile
- Role
- Permission
- RolePermission
- UserRole
- Session
- VerificationToken
- PasswordResetToken
- InstructorApplication
- UserStatusHistory

## 14.2 CMS entities

- Page
- PageRevision
- PageBlock or PageSection
- Article
- ArticleRevision
- ArticleCategory
- ArticleTag
- NavigationMenu
- NavigationMenuItem
- MediaAsset
- MediaUsageReference
- FAQ
- Testimonial
- SuccessStory
- SEORecord or SEO fields on content entities
- Redirect
- ContentPublicationEvent
- ContentAuditEvent

## 14.3 Course/LMS entities

- Course
- CourseCategory
- CourseTag
- CourseInstructor
- CourseSection
- Lesson
- LessonResource
- Enrollment
- LessonProgress
- CourseAnnouncement
- StudentNote
- Quiz
- QuizQuestion
- QuizOption
- QuizAttempt
- QuizAnswer
- Assignment
- AssignmentSubmission
- AssignmentFeedback/Grade
- Certificate

## 14.4 Commerce entities

- Cart (persistent only if approved)
- CartItem
- Order
- OrderItem
- Payment
- PaymentAttempt
- ManualPaymentSubmission
- Coupon
- CouponRedemption
- Refund/Adjustment (if approved)
- InstructorEarning/Payout (if approved)

## 14.5 Operations entities

- Notification
- NotificationTemplate
- AuditEvent
- PlatformSetting
- SupportRequest (if approved)
- ReportSnapshot (only if needed)

## 14.6 Data integrity rules

| ID | Rule |
|---|---|
| DAT-001 | Every persistent entity shall have a stable unique identifier. |
| DAT-002 | Records with important business history shall not be hard-deleted through ordinary UI actions. |
| DAT-003 | Foreign-key relationships shall preserve referential integrity. |
| DAT-004 | Monetary values shall use an appropriate exact numeric representation, not floating-point arithmetic. |
| DAT-005 | Currency shall be stored explicitly with monetary records. |
| DAT-006 | Order items shall preserve purchase-time price and product description snapshots. |
| DAT-007 | Timestamps shall be stored consistently, preferably in UTC, and rendered in the user's/business timezone as appropriate. |
| DAT-008 | User-owned private records shall include an unambiguous owner relationship. |
| DAT-009 | Course progress shall reference the relevant student, course, and lesson. |
| DAT-010 | Payment records shall reference the relevant order and preserve provider/reviewer references as applicable. |
| DAT-011 | CMS publication state shall be explicit and separate from deletion/archive state. |
| DAT-012 | Slugs used as public routes shall be unique within their route namespace. |
| DAT-013 | Important state transitions shall be auditable. |
| DAT-014 | Legacy source identifiers should be retained in migration mapping fields or a dedicated migration mapping table. |
| DAT-015 | Sensitive credentials, tokens, and secrets shall never be stored in plaintext. |

## 14.7 Data retention and deletion

- Define retention policies for user, payment, assessment, and audit records before production.
- Account deletion must consider legal obligations, financial history, course progress, certificates, and references.
- Where full deletion is not appropriate, use an approved anonymization/deactivation policy.
- Do not hard-delete financial or audit records simply because an account is deactivated.
- Retention periods require legal/business confirmation.

---

# 15. Legacy WordPress Data Migration Requirements

## 15.1 Objective

Migrate the existing WordPress-based website/LMS to the new system while preserving existing users and relevant historical data. The migration must be planned from actual source-system inspection, not assumptions about WordPress tables or plugin schemas.

## 15.2 Discovery requirements

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| MIG-001 | The migration team shall inspect the actual WordPress version, active plugins, LMS plugin, commerce plugin, and customizations. | M | Discovery |
| MIG-002 | The migration team shall inspect the source database engine/version and schema. | M | Discovery |
| MIG-003 | The migration team shall identify all user-related tables and plugin-specific user metadata. | M | Discovery |
| MIG-004 | The migration team shall map courses, lessons, enrollments, progress, assessments, orders, payments, and certificates where present. | M | Discovery |
| MIG-005 | The migration team shall identify media/file storage locations and references. | M | Discovery |
| MIG-006 | The migration team shall identify custom code and undocumented data relationships. | M | Discovery |
| MIG-007 | The migration team shall produce a source-to-target mapping document before importing production data. | M | Review |

## 15.3 Migration integrity

| ID | Requirement | Priority | Verification |
|---|---|---:|---|
| MIG-010 | The source system shall be backed up before migration activities. | M | Ops |
| MIG-011 | The migration shall be repeatable in a staging environment. | M | E2E |
| MIG-012 | The migration shall preserve stable user identity mappings. | M | DB |
| MIG-013 | The migration shall preserve enrollment relationships where source data supports them. | M | DB |
| MIG-014 | The migration shall preserve learning progress and assessment history where source data supports them. | M | DB |
| MIG-015 | The migration shall preserve order/payment history where source data supports them. | M | DB |
| MIG-016 | The migration shall preserve certificates and relevant references where source data supports them. | S | DB |
| MIG-017 | The migration shall preserve or map media references and verify asset availability. | M | Ops |
| MIG-018 | The migration shall produce record counts and reconciliation reports. | M | QA |
| MIG-019 | The migration shall report skipped, invalid, duplicate, and unmapped records. | M | QA |
| MIG-020 | The migration shall not silently discard records that cannot be mapped. | M | QA |
| MIG-021 | The source system shall remain recoverable until migration acceptance is signed off. | M | Ops |
| MIG-022 | Production cutover shall include a documented rollback/contingency plan. | M | Ops |

## 15.4 Password and account migration

- Inspect the actual legacy authentication mechanism and password hashing format.
- Do not assume password hashes are portable.
- Do not store or export plaintext passwords.
- If secure hash compatibility is verified, define a tested migration approach.
- If compatibility cannot be guaranteed, use a controlled password-reset/re-activation process approved by the business.
- Preserve user identity and email mapping even if credentials require reset.
- Prevent duplicate accounts during migration.
- Define how users are informed of the transition.

## 15.5 Migration acceptance

Migration is accepted only after:
- Source and target record counts are reconciled.
- User identity mapping is validated.
- Sampled and high-risk records are inspected.
- Enrollments and access rights are verified.
- Learning progress and assessment history are checked.
- Financial history is reconciled.
- Media links are checked.
- Exceptions are documented and approved.
- Business owner signs off.

---

# 16. External Interface Requirements

## 16.1 User interface

The UI shall follow `DESIGN.md`.

Additional requirements:
- Responsive layouts.
- Consistent global navigation.
- Role-specific workspaces.
- Accessible forms and tables.
- Clear feedback for every user action.
- No inaccessible or misleading controls.
- Clear empty, loading, success, and error states.
- Consistent currency/date formatting.
- Mobile-first classroom and catalogue experiences.

## 16.2 Software interfaces

The system may integrate with the following categories after provider selection:

| Interface | Purpose | Status |
|---|---|---|
| Payment provider | Process online payments and receive transaction status | TBC |
| Email provider | Verification, recovery, receipts, notifications | TBC |
| SMS/WhatsApp provider | Optional notifications | TBC |
| Video provider | Protected course video delivery | TBC |
| Object/file storage | Media and assignment resources | TBC |
| Analytics | Product/traffic measurement | TBC |
| Monitoring/error tracking | Operational visibility | TBC |
| CAPTCHA/anti-abuse | Protect public forms if needed | TBC |

Provider-specific details must be defined in integration specifications. Do not hardcode provider assumptions into domain logic.

## 16.3 Communication and service boundaries

- Validate external callbacks/webhooks.
- Use idempotency for retryable events.
- Do not trust client-supplied payment status.
- Do not expose secrets in browser code.
- Log integration failures without logging credentials or sensitive payloads.
- Provide safe user-facing fallback states when an external provider is unavailable.

---

# 17. Non-Functional Requirements

## 17.1 Performance

| ID | Requirement | Target/Expectation |
|---|---|---|
| NFR-PERF-001 | Public pages shall prioritize fast initial rendering. | Target good Core Web Vitals on representative mobile devices. |
| NFR-PERF-002 | The frontend shall avoid unnecessary client-side JavaScript. | Use Server Components where suitable. |
| NFR-PERF-003 | Images shall be sized and optimized for their display context. | Avoid oversized source assets. |
| NFR-PERF-004 | Non-critical media shall be lazy-loaded where appropriate. | Do not delay primary content. |
| NFR-PERF-005 | Catalogue and admin lists shall use controlled pagination or equivalent. | Avoid rendering unbounded datasets. |
| NFR-PERF-006 | Heavy animations and visual effects shall not be used without a clear UX reason. | Motion must remain restrained. |
| NFR-PERF-007 | Backend endpoints/services shall have performance budgets defined before production. | Establish measured targets during load testing. |
| NFR-PERF-008 | Video delivery shall use an appropriate streaming/provider architecture. | Do not serve large video files directly from the app server without review. |

## 17.2 Security

| ID | Requirement | Target/Expectation |
|---|---|---|
| NFR-SEC-001 | All production traffic shall use HTTPS. | Mandatory. |
| NFR-SEC-002 | Authentication and authorization shall be enforced server-side. | Mandatory. |
| NFR-SEC-003 | Every protected resource shall verify user and resource ownership/permission. | Mandatory. |
| NFR-SEC-004 | All user input shall be validated server-side. | Mandatory. |
| NFR-SEC-005 | Output shall be safely encoded/rendered to prevent XSS. | Mandatory. |
| NFR-SEC-006 | Database access shall use safe parameterized/query-builder mechanisms. | Mandatory. |
| NFR-SEC-007 | CSRF/session protections shall be appropriate to the chosen authentication design. | Mandatory. |
| NFR-SEC-008 | Rate limiting shall protect authentication, recovery, contact, and sensitive operations. | Mandatory. |
| NFR-SEC-009 | Secrets shall be stored in secure environment/secret management, never in source control or browser bundles. | Mandatory. |
| NFR-SEC-010 | File uploads shall be validated and safely stored. | Mandatory when uploads are enabled. |
| NFR-SEC-011 | Payment callbacks/webhooks shall be verified and idempotent. | Mandatory when integrated. |
| NFR-SEC-012 | Privileged actions shall be audited. | Mandatory. |
| NFR-SEC-013 | Sensitive personal and financial data shall be minimized and access-controlled. | Mandatory. |
| NFR-SEC-014 | Security errors shall not expose stack traces, secrets, or internal database details. | Mandatory. |
| NFR-SEC-015 | Dependencies shall be maintained and reviewed for known vulnerabilities. | Mandatory. |

## 17.3 Availability and reliability

| ID | Requirement | Target/Expectation |
|---|---|---|
| NFR-REL-001 | Production hosting shall define an availability target before launch. | Business/operations decision required. |
| NFR-REL-002 | Database backups shall be automated and monitored. | Mandatory. |
| NFR-REL-003 | Restore procedures shall be tested periodically. | Mandatory. |
| NFR-REL-004 | Critical operations shall handle retries safely. | Mandatory. |
| NFR-REL-005 | External provider failures shall not corrupt core records. | Mandatory. |
| NFR-REL-006 | Order/payment/enrollment workflows shall maintain consistent state under failures. | Mandatory. |
| NFR-REL-007 | Deployment shall support rollback to a known stable release. | Mandatory. |

## 17.4 Scalability

- The system should support growth in course count, students, instructors, content, and learning records without redesigning core domains.
- Large lists must be paginated or queried efficiently.
- Video bandwidth should be handled by a dedicated provider/CDN where appropriate.
- Background work such as email, scheduled publication, and media processing should not block user-facing requests.
- Avoid premature microservice architecture; start with a modular application unless measured needs justify service separation.

## 17.5 Usability

- Common tasks should be discoverable without training.
- Navigation labels should be understandable.
- Forms should provide clear validation and recovery guidance.
- Important actions should have visible outcomes.
- Dashboard summaries should be meaningful and actionable.
- Students should be able to resume learning easily.
- Admin and instructor tables should support efficient scanning and filtering.

## 17.6 Accessibility

Target WCAG 2.2 AA practices where practical:
- Semantic HTML.
- Keyboard support.
- Visible focus.
- Accessible labels.
- Sufficient contrast.
- Screen-reader-compatible status feedback.
- Correct dialog focus behaviour.
- Reduced-motion support.
- Meaningful image alternatives.
- Responsive touch targets.

## 17.7 Maintainability

- TypeScript strict mode.
- Modular feature-oriented code.
- Shared design tokens and components.
- Clear separation of domain, data access, and presentation.
- Centralized mock data during frontend phase.
- Documented assumptions and business rules.
- Automated lint, type, and build checks.
- Avoid duplicated logic and giant components.
- Keep integration providers replaceable.

## 17.8 Compatibility

- Support current mainstream desktop and mobile browsers selected by the QA matrix.
- Avoid dependence on browser features without fallbacks.
- Ensure layouts work at small mobile widths and wide desktop sizes.
- Support keyboard-only navigation for core tasks.

## 17.9 Localization and formatting

- Primary product language and any additional languages must be confirmed.
- Design should not assume all content is English-only if localization may be required.
- Currency must be explicit and formatted consistently.
- Store timestamps consistently and render them in the intended timezone.
- Support right-to-left layout only if an approved language requirement needs it; do not implement an incomplete RTL mode by assumption.

---

# 18. Reporting and Analytics Requirements

## 18.1 Operational reporting

Potential reports:
- User registration overview.
- Active student overview.
- Instructor/application overview.
- Course publication/status overview.
- Enrollment trends.
- Order/payment summaries.
- Course completion/progress.
- Quiz/assignment activity.
- Content publication activity.

## 18.2 Reporting rules

| ID | Requirement | Priority |
|---|---|---:|
| RPT-001 | Every metric shall have a documented definition. | M |
| RPT-002 | Reports shall identify the selected date range and timezone. | M |
| RPT-003 | Financial reports shall use verified financial records. | M |
| RPT-004 | Reports shall respect admin permissions. | M |
| RPT-005 | Reports shall distinguish zero values from unavailable data. | M |
| RPT-006 | Export functionality shall be permission-controlled if implemented. | S |
| RPT-007 | Mock dashboards shall not imply that sample values are real platform statistics. | M |

---

# 19. Audit Trail and Operational Controls

The system should record security- and business-relevant events, including:
- Login/security events at an appropriate level.
- Role/permission changes.
- User suspension/reactivation.
- CMS publication and revision actions.
- Course approval/publication changes.
- Instructor application decisions.
- Payment review actions.
- Refund/adjustment actions if enabled.
- Grade changes.
- Platform setting changes.
- Migration import/reconciliation events.

Audit requirements:
- Actor identity.
- Action.
- Target entity and identifier.
- Timestamp.
- Outcome.
- Relevant reason/context without unnecessarily storing sensitive data.
- Protection against unauthorized modification.
- Retention policy.

Audit logs must not store passwords, authentication tokens, full payment card data, or unnecessary sensitive content.

---

# 20. Frontend-First Development Constraints

The full target system is defined above, but implementation must be phased.

## 20.1 Current phase

Implement:
- All agreed routes and screens.
- Shared design system.
- Public website UI.
- CMS UI.
- Student portal UI.
- Instructor portal UI.
- Admin UI.
- Centralized typed mock data.
- Local interactions and representative workflows.
- Frontend validation.
- Responsive layouts.
- Loading, empty, error, success, disabled, and confirmation states.

Do not implement:
- Real database.
- Drizzle schema/migrations.
- Real authentication.
- Real server-side authorization.
- Real payment processing.
- Real email/SMS.
- Real file upload/storage.
- Real video streaming backend.
- Real persistent order/enrollment/progress records.
- Production migration scripts.

## 20.2 Mock implementation rules

- Mock data must be centralized and typed.
- Related records must be consistent across screens.
- Use stable identifiers.
- Derive dashboard totals from the mock dataset rather than unrelated hardcoded numbers.
- Use clearly identified sample data.
- Do not simulate success for an operation that has no corresponding mock state transition.
- Do not claim a real email/payment/upload/publish action occurred.
- Keep the UI/data boundary replaceable.

## 20.3 Future backend phase

Before backend implementation:
1. Inspect the legacy WordPress/LMS implementation.
2. Confirm business rules and role matrix.
3. Produce architecture and database design documents.
4. Define authentication/session approach.
5. Define payment and media providers.
6. Define migration mapping and rehearsal plan.
7. Define API/Server Action contracts and error conventions.
8. Define backup, monitoring, and deployment strategy.

Future backend direction:
- Next.js server-side application logic.
- PostgreSQL.
- Drizzle ORM.
- Zod validation.
- Server Actions for appropriate mutations.
- Server-side authorization.
- Provider adapters for external services.

---

# 21. Core End-to-End Workflows

## 21.1 Visitor to student enrollment

1. Visitor opens the public website.
2. Visitor browses or searches courses.
3. Visitor opens a course detail page.
4. Visitor reviews course content, instructor, curriculum, and price.
5. Visitor selects enrollment/purchase.
6. System requests login/registration if required.
7. Student reviews cart and checkout.
8. System calculates authoritative order totals.
9. Student selects an approved payment method.
10. Payment is processed or marked pending manual review.
11. System verifies payment status through trusted provider/reviewer process.
12. System creates enrollment when the access condition is satisfied.
13. Student sees the course in My Courses.
14. Student opens the classroom.

Acceptance: No course access is granted solely because the browser displays a success screen.

## 21.2 Student learning workflow

1. Student signs in.
2. Student opens dashboard.
3. Student selects an enrolled course.
4. Student opens course overview.
5. Student opens an accessible lesson.
6. Student views lesson content.
7. Student navigates curriculum.
8. Student marks lesson complete or progress is recorded under the approved policy.
9. Student attempts an available quiz or assignment.
10. Student views released results/feedback.
11. Student completes course requirements.
12. System evaluates certificate eligibility.
13. Eligible student receives a certificate record.

Acceptance: Progress, assessment, and certificate state must be tied to the correct student and course.

## 21.3 Instructor onboarding workflow

1. Visitor/student opens Become an Instructor.
2. Applicant submits application.
3. System records application as pending.
4. Authorized reviewer opens application.
5. Reviewer reviews the supplied information.
6. Reviewer approves, rejects, or requests changes according to policy.
7. On approval, system grants instructor permissions.
8. Applicant receives status notification.
9. Approved instructor accesses instructor dashboard.

Acceptance: An applicant must not access instructor tools before approval.

## 21.4 Instructor course publishing workflow

1. Instructor creates a course draft.
2. Instructor enters course details.
3. Instructor creates sections and lessons.
4. Instructor adds approved media/resource references.
5. Instructor previews the course.
6. Instructor submits for review if required.
7. Reviewer approves or requests changes.
8. Approved course becomes publicly visible according to publication rules.
9. Students can discover and enroll when the course is available for purchase/access.

Acceptance: Public catalogue must not display draft or rejected courses.

## 21.5 Assignment workflow

1. Instructor creates an assignment for an authorized course.
2. Assignment becomes available according to release rules.
3. Student opens assignment.
4. Student submits an allowed response.
5. System records submission and timestamp.
6. Instructor reviews the submission.
7. Instructor assigns grade and feedback.
8. Instructor releases the result.
9. Student views feedback.

Acceptance: Students cannot access other students' submissions; instructors cannot grade submissions outside their authorized course scope.

## 21.6 Manual payment workflow

1. Student creates an order.
2. Student selects manual payment if enabled.
3. System displays verified payment instructions.
4. Student submits payment reference/proof.
5. Payment is marked pending review.
6. Authorized reviewer inspects the submission.
7. Reviewer approves or rejects with an auditable action.
8. Order/payment status updates.
9. Enrollment is created only if the approved payment condition is satisfied.
10. Student is informed of the result.

Acceptance: Client-side status changes must never independently confirm a payment.

## 21.7 CMS publishing workflow

1. Authorized author creates a page/article draft.
2. Author edits content and metadata.
3. Author previews the content.
4. Author submits for review if workflow is enabled.
5. Authorized publisher reviews content.
6. Publisher approves and publishes or returns it for changes.
7. Public website renders the published version.
8. Revision and publication event are recorded.
9. Authorized editor may restore a prior revision if supported.

Acceptance: Unpublished content must not be exposed through public routes, sitemap, menus, or public APIs.

## 21.8 Admin manual payment review workflow

1. Payment reviewer opens pending manual payment queue.
2. Reviewer filters/searches pending records.
3. Reviewer opens payment/order detail.
4. Reviewer inspects reference and permitted evidence.
5. Reviewer approves or rejects with required reason.
6. System records reviewer and timestamp.
7. Related order and enrollment state are updated consistently.
8. Student receives configured notification.

Acceptance: Payment review actions are permission-checked, auditable, and idempotent.

## 21.9 Legacy migration workflow

1. Obtain authorized source access.
2. Back up source system.
3. Inspect WordPress version, plugins, custom code, and database.
4. Map source entities and relationships.
5. Design target schema and migration mapping.
6. Run a staging migration.
7. Reconcile counts and sample records.
8. Resolve exceptions.
9. Obtain business sign-off.
10. Schedule production cutover and rollback window.
11. Run final migration.
12. Verify critical workflows and data.
13. Keep source backup and recovery path until acceptance.

Acceptance: No production cutover until migration reconciliation and business sign-off are complete.

---

# 22. Error Handling and Edge Cases

The system must handle at least the following cases:

- Invalid or expired login session.
- User attempts to open a role-restricted route.
- User attempts to access another user's record.
- Course becomes unpublished after it was added to a cart.
- Course price changes between cart and checkout.
- Duplicate checkout submission.
- Payment provider timeout or callback retry.
- Manual payment evidence missing or invalid.
- Payment rejected after an order is created.
- Enrollment creation retry.
- Lesson removed or reordered after student progress exists.
- Quiz deadline/attempt limit reached.
- Assignment deadline passed.
- File type or size rejected.
- Instructor loses course permission while a page is open.
- CMS slug conflict.
- CMS preview token invalid or expired.
- Scheduled publication fails.
- Media asset is missing.
- Public page references unpublished content.
- Migration record cannot be mapped.
- Duplicate email/user identity found during migration.
- Notification provider unavailable.
- Database/service temporarily unavailable.

For each error:
- Preserve data integrity.
- Show a clear user-facing message.
- Avoid exposing secrets/internal errors.
- Provide a safe retry or recovery path where appropriate.
- Log the operational details securely.
- Do not falsely display success.

---

# 23. Testing Requirements

## 23.1 Unit tests

Test:
- Price/discount calculations.
- Course progress calculations.
- Permission helpers.
- Validation schemas.
- State transition rules.
- Slug uniqueness/normalization helpers.
- CMS publication eligibility.
- Quiz scoring.
- Certificate eligibility.
- Migration mapping helpers.

## 23.2 Integration tests

Test:
- Authentication/session boundaries.
- User-role assignment.
- Course-to-curriculum relationships.
- Order/payment/enrollment consistency.
- CMS draft/publish/preview boundaries.
- Student progress persistence.
- Quiz and assignment workflows.
- Instructor permission scoping.
- Admin payment review.
- Notification event creation.
- Migration imports and reconciliation.

## 23.3 End-to-end tests

At minimum:
- Visitor browses and searches courses.
- Visitor opens course detail.
- Student registration/login.
- Student checkout mock/production flow according to phase.
- Enrolled student opens a lesson.
- Student completes a lesson.
- Student attempts a quiz.
- Student submits an assignment.
- Instructor reviews submission.
- Instructor application review.
- Instructor creates and submits a course.
- CMS author drafts and previews an article.
- CMS publisher publishes an article.
- Admin reviews manual payment.
- Unauthorized user is denied access to protected routes.

## 23.4 Security tests

Test:
- IDOR/resource ownership vulnerabilities.
- Privilege escalation.
- CSRF/session protections as applicable.
- XSS in CMS rich text and user-generated content.
- SQL injection protections.
- File upload restrictions.
- Rate limiting.
- Webhook signature validation.
- Sensitive information exposure.
- Unauthorized CMS preview access.
- Payment status tampering.
- Unauthorized access to media/resources.

## 23.5 Visual and responsive tests

Use `DESIGN.md` as the visual baseline.

Check:
- Small mobile.
- Standard mobile.
- Tablet.
- Desktop.
- Wide desktop.
- Public pages.
- CMS forms/tables.
- Student classroom.
- Instructor workflows.
- Admin tables and dashboards.
- Empty, loading, error, and success states.

---

# 24. Acceptance Criteria for the Whole System

The system may be considered production-ready only when all applicable criteria below are met.

## 24.1 Public website
- [ ] All approved public routes exist.
- [ ] Only published content is publicly visible.
- [ ] Course discovery/search/filtering works.
- [ ] Course detail information is consistent with catalogue data.
- [ ] SEO metadata and sitemap rules work.
- [ ] Mobile and desktop layouts pass QA.
- [ ] Contact and public forms handle validation and failure states.

## 24.2 CMS
- [ ] Authorized users can create/edit content.
- [ ] Draft/preview/publish workflow works.
- [ ] Permissions are enforced server-side.
- [ ] Page/article slugs are unique.
- [ ] Revisions/history work where included.
- [ ] Media access and upload restrictions work.
- [ ] SEO fields and sitemap behaviour work.
- [ ] Unpublished content is not publicly exposed.
- [ ] CMS actions are audited.

## 24.3 Commerce
- [ ] Cart and checkout totals are calculated server-side.
- [ ] Orders are created consistently.
- [ ] Payment status is trusted and auditable.
- [ ] Duplicate order/payment processing is prevented.
- [ ] Manual payment review works if enabled.
- [ ] Enrollment is created only after valid access conditions.

## 24.4 LMS
- [ ] Student course access is permission-checked.
- [ ] Curriculum and lessons display correctly.
- [ ] Progress is stored and calculated consistently.
- [ ] Quiz attempts and scoring work.
- [ ] Assignment submission and grading work.
- [ ] Certificates follow approved eligibility rules.
- [ ] Student data remains private.

## 24.5 Instructor and admin
- [ ] Instructor application and approval works if enabled.
- [ ] Instructor access is granted only after approval.
- [ ] Instructors are restricted to authorized courses.
- [ ] Course authoring/review/publication works.
- [ ] Admin user/course/payment/content controls work within permissions.
- [ ] Sensitive actions are audited.

## 24.6 Data and operations
- [ ] Database constraints and backups are in place.
- [ ] Restore process has been tested.
- [ ] Monitoring and error reporting are configured.
- [ ] Security review is complete.
- [ ] Migration is reconciled and approved.
- [ ] Rollback plan exists.
- [ ] Legal and business policies are approved.
- [ ] Production content is verified.

## 24.7 Frontend phase acceptance

For the current frontend phase only:
- [ ] All agreed routes and screen structures are present.
- [ ] Centralized mock data is coherent.
- [ ] Main interactions work locally.
- [ ] No real backend behaviour is falsely claimed.
- [ ] Responsive design passes review.
- [ ] TypeScript, lint, and build checks pass.
- [ ] Known gaps are documented.

---

# 25. Open Questions and Decisions Required

The following must be answered by the business/product owner before final production implementation. Agents must not silently invent answers.

## 25.1 Brand and content
1. What are the final approved logo, colors, and typography?
2. Which public pages are currently active and must be retained?
3. Which course categories are current and approved?
4. Which instructors and biographies may be shown publicly?
5. Which testimonials and success stories are verified and approved?
6. Who owns the final copy for legal pages and policies?

## 25.2 Course business rules
7. Who sets course prices: admin, instructor, or both?
8. Can instructors publish courses directly, or is admin approval required?
9. Can a course have multiple instructors?
10. Can courses be free, paid, subscription-based, or mixed?
11. Can students buy bundles or packages?
12. Are preview lessons supported?
13. Can students retain access indefinitely, or is access time-limited?

## 25.3 Commerce and finance
14. Which online payment providers are required?
15. Which manual payment methods are supported?
16. What are the exact verified payment instructions?
17. What is the payment verification process and expected service time?
18. What are the refund/cancellation rules?
19. Are coupons and promotions required?
20. Does the platform pay instructors commissions?
21. Are instructor payouts managed inside the platform?

## 25.4 LMS rules
22. What lesson types are required at launch?
23. Which video hosting provider will be used?
24. Are downloadable resources allowed?
25. What counts as lesson completion?
26. Are quizzes timed and attempt-limited?
27. Which question types are required?
28. Can assignments accept text, links, files, or all of these?
29. What are grading and late-submission rules?
30. What are certificate eligibility and verification rules?

## 25.5 CMS and operations
31. Which roles can draft, edit, review, and publish content?
32. Is scheduled publishing required?
33. Is revision restore required?
34. Is a block-based page editor sufficient, or is a more advanced page builder required?
35. Who manages navigation menus and SEO redirects?
36. Are multiple CMS editors/publishers expected?

## 25.6 Identity, migration and infrastructure
37. Which login identifier is required: email, phone, or both?
38. Is email verification mandatory?
39. Is MFA required for admins?
40. Which WordPress LMS/commerce plugins are installed?
41. What is the exact source database engine/version?
42. Which historical records must be migrated?
43. Can existing password hashes be securely migrated, or will password reset be required?
44. What is the expected student/course/media volume?
45. Which hosting, email, storage, video, and monitoring providers are approved?
46. What are the backup retention and recovery objectives?

---

# 26. Traceability to DESIGN.md

`DESIGN.md` and this SRS serve different purposes.

| Concern | Primary document |
|---|---|
| Visual style, colors, typography, spacing | DESIGN.md |
| Page composition and UI patterns | DESIGN.md |
| Responsive visual behaviour | Both |
| Route inventory and screen content | Both |
| Business rules and system behaviour | SRS |
| Roles and permissions | SRS |
| CMS workflow | SRS |
| Course/enrollment/payment behaviour | SRS |
| Student progress and assessments | SRS |
| Data integrity and migration | SRS |
| Security and non-functional requirements | SRS |
| Frontend implementation boundaries | Both |
| UI acceptance and visual QA | DESIGN.md |
| Functional acceptance and workflow testing | SRS |

Agents must read both documents before implementing a feature that affects UI and system behaviour.

---

# 27. Instructions for AI Development Agents

1. Read `SRS.md` and `DESIGN.md` before beginning implementation.
2. Inspect the repository before creating or changing architecture.
3. Do not assume that a screen being present means its requirements are implemented.
4. Use requirement IDs when reporting implementation status.
5. Keep a traceability checklist for the feature being implemented.
6. Do not implement future backend features during the frontend-only phase.
7. Do not invent business rules for payment, refunds, pricing, permissions, instructor commissions, or certificates.
8. Use typed centralized mock data during frontend work.
9. Keep CMS and LMS responsibilities separate.
10. Enforce authorization on the server in the future production backend; frontend hiding is not security.
11. Preserve legacy data requirements in all future schema and migration decisions.
12. Never delete, overwrite, or migrate production legacy data without an approved backup, rehearsal, reconciliation, and rollback plan.
13. Do not claim that real emails, payments, uploads, enrollments, or notifications occurred in a mock-only environment.
14. Add or update tests for implemented requirements.
15. Run type checking, linting, and build checks.
16. Report completed requirement IDs, files changed, tests run, known gaps, and decisions needed.
17. If requirements conflict or are ambiguous, document the conflict and ask for clarification rather than silently guessing.
18. Update this SRS only when a product decision is approved; record the change in the document control section.

---

# 28. Final System Definition

The target Lets Uncover system is a unified online education platform composed of:

- A public marketing and course-discovery website.
- A CMS for controlled editorial and public content management.
- A course catalogue and commerce/enrollment system.
- An LMS for structured learning delivery and assessment.
- A Student Portal.
- An Instructor Portal.
- An Admin Panel.
- Shared identity, permissions, notifications, media, reporting, and audit capabilities.
- A planned migration from the existing WordPress-based platform with preservation of existing users and relevant historical data.

The current implementation may proceed frontend-first with mock data, but the production system must satisfy the functional, security, data integrity, and operational requirements defined in this document.

**The objective is a complete, maintainable, secure, and migration-aware learning platform — not merely a redesigned website or a collection of dashboards.**
