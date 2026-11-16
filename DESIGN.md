# DESIGN.md — Lets Uncover LMS
## Product Design, UX, Functional Requirements & Frontend Implementation Specification

> **Document purpose:** This is the primary product and interface design specification for the Lets Uncover LMS rebuild. Keep it in the project root as `DESIGN.md`. All human developers and AI coding agents must read it before implementing or modifying product UI.
>
> **Current delivery phase:** Frontend-only implementation using realistic, centralized mock data. Do not implement the backend, database, authentication provider, payment gateway, file storage, or real API integrations in this phase.
>
> **Future direction:** Next.js application, PostgreSQL database, and Drizzle ORM. Future server-side mutations/data operations are intended to use Next.js Server Actions with appropriate validation and authorization. Server Actions still use HTTP requests internally; do not interpret this as eliminating network communication.
>
> **Status:** Product/design baseline. Where a business rule is not yet confirmed, this document marks it as an assumption or a decision requiring confirmation rather than presenting it as an established business fact.

---

# 1. Product Overview

## 1.1 Product name

**Lets Uncover**

Primary website: `https://letsuncover.pk/`

The platform is an online education and skills-learning business. The rebuilt product should provide a cohesive experience across:

1. Public marketing website.
2. Course discovery and purchase journey.
3. Student learning portal.
4. Instructor portal.
5. Administrative management portal.

The experience must feel like one unified product, not several unrelated websites or dashboards.

## 1.2 Product vision

Build a modern, trustworthy, mobile-first learning platform that helps visitors discover practical courses, understand course outcomes, enroll with confidence, learn through a structured classroom experience, and track progress. Instructors should be able to manage their courses and students, while administrators should be able to oversee platform operations.

The rebuild must substantially improve the usability, visual consistency, information hierarchy, and responsiveness of the existing experience. The old WordPress website is a source of business/content reference, not a visual template to copy.

## 1.3 Primary goals

- Present Lets Uncover as a professional, credible online learning brand.
- Make course discovery simple and useful.
- Explain course value, curriculum, instructor credibility, pricing, and enrollment clearly.
- Provide a smooth registration and checkout experience.
- Give students a focused learning environment.
- Give instructors a practical course and student management workspace.
- Give administrators a coherent operational dashboard.
- Deliver a consistent responsive experience, especially on mobile.
- Keep the frontend modular and easy for multiple developers/AI agents to extend.
- Preserve the ability to connect the new application to migrated legacy data in a later phase.

## 1.4 Product success criteria

The design and frontend should make it possible for a user to:

- Understand what Lets Uncover offers from the homepage.
- Find relevant courses using search, categories, and filters.
- Compare courses using consistent, useful information.
- Understand a course before enrolling.
- Complete the represented enrollment and checkout journey.
- Find enrolled courses and resume learning.
- Navigate lessons, track progress, and access assessments.
- Understand instructor tasks and course status.
- Understand administrative tasks and record statuses.

The current frontend phase demonstrates these journeys using mock data. It must not imply that real transactions, real authentication, or real persistence are operational until backend integration exists.

---

# 2. Scope and Delivery Boundaries

## 2.1 Current phase — frontend only

The current phase includes:

- Next.js App Router frontend.
- TypeScript with strict type checking.
- Responsive page layouts.
- Design system and reusable UI components.
- Public website screens.
- Course discovery and course details.
- Authentication screens and frontend-only interaction states.
- Cart, checkout, and payment selection UI representations.
- Student portal screens.
- Instructor portal screens.
- Admin portal screens.
- Centralized realistic mock data.
- Mock-driven search, filters, sorting, tabs, pagination, and navigation where practical.
- Loading, empty, error, success, disabled, and confirmation states.
- Frontend form validation and accessible feedback.
- Consistent route structure and role-specific navigation.
- Documentation and maintainable feature-based code organization.

## 2.2 Explicitly out of scope for the current phase

Do not implement any of the following yet:

- PostgreSQL database setup.
- Drizzle schema or migrations.
- Real backend services.
- Real API routes or external APIs.
- Real authentication/session provider.
- Real authorization enforcement on a server.
- Real payment gateway integration.
- Real manual payment verification.
- Real email/SMS/WhatsApp delivery.
- Real video hosting or streaming integration.
- Real file uploads or persistent storage.
- Real certificate generation/verification service.
- Real analytics ingestion.
- WordPress database import or migration scripts.

Create clean UI boundaries and typed mock-data interfaces so these services can be integrated later without redesigning the entire frontend.

## 2.3 Future technical direction

The intended future stack is:

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- shadcn/ui and carefully selected compatible component libraries.
- PostgreSQL.
- Drizzle ORM.
- Zod for validation.
- React Hook Form where complex forms justify it.
- Next.js Server Actions for appropriate server-side mutations.

Do not introduce NestJS. The application framework is Next.js.

Do not introduce Prisma. The planned ORM is Drizzle.

Do not add backend dependencies to the current frontend-only phase simply because they may be used later.

## 2.4 Legacy platform preservation constraint

The existing platform is WordPress-based and contains existing users and learning/business records. The rebuild must not assume that legacy data can be discarded.

A later migration project must assess and preserve, where present and applicable:

- User identities and stable identifiers.
- Account email addresses and profile information.
- Roles and account status.
- Course records and course relationships.
- Enrollments.
- Learning progress and lesson completion.
- Quiz attempts and results.
- Assignment submissions and feedback.
- Orders and payment records.
- Certificates.
- Reviews and ratings.
- Instructor records and relationships.
- Relevant media and file references.
- Historical timestamps and audit-relevant information.

Preserve the original WordPress system and its database/archive until migration completeness and integrity have been verified. Do not invent migration mappings or claim password portability before inspecting the actual legacy authentication implementation. This is a future migration requirement, not permission to connect to or modify the legacy database during the current frontend phase.

---

# 3. Users, Personas and Roles

The interface must support the following user types.

## 3.1 Visitor / prospective student

**Needs**
- Understand the brand and its learning offering.
- Discover courses and categories.
- Evaluate course content, price, instructor, level, and outcomes.
- Read useful reviews or success stories.
- Contact the business or ask questions.
- Register or sign in.
- Begin the enrollment journey.

**Design priorities**
- Clear value proposition.
- Trustworthy content presentation.
- Strong course discovery.
- Clear calls to action.
- No confusing navigation or competing visual emphasis.

## 3.2 Student

**Needs**
- See enrolled courses.
- Resume the next lesson quickly.
- Understand progress and deadlines.
- Watch lessons and navigate curriculum.
- Take quizzes and submit assignments.
- Read instructor feedback.
- Access certificates when eligible.
- Manage profile and notifications.

**Design priorities**
- Learning-first interface.
- Low-distraction classroom.
- Clear progress indicators.
- Simple mobile navigation.
- Obvious next action.
- Useful empty and completion states.

## 3.3 Instructor

**Needs**
- Understand teaching activity at a glance.
- Create and manage courses.
- Organize sections and lessons.
- Manage course resources.
- Review enrolled students.
- Create quizzes and assignments.
- Review submissions and provide grades/feedback.
- Understand course publication and review status.
- Access profile and account settings.

**Design priorities**
- Efficient task-oriented dashboard.
- Clear course status and action hierarchy.
- Scannable tables and lists.
- Reusable creation/editing patterns.
- Avoid overwhelming instructors with unrelated admin functions.

## 3.4 Administrator

**Needs**
- Monitor platform activity.
- Manage students and instructors.
- Review instructor applications.
- Manage courses and categories.
- Review orders and payment records.
- Represent manual payment verification workflows.
- Manage reviews, testimonials, and blog content.
- View reports and platform settings.

**Design priorities**
- Information-dense but readable interface.
- Consistent data tables.
- Clear status labels.
- Search, filtering, sorting, and pagination.
- Confirmation for destructive or consequential actions.
- Clear separation between read-only, review, and management actions.

## 3.5 Role boundaries

The frontend must visually separate role-specific workspaces.

- Public visitors should not see private dashboard navigation.
- Students should not see instructor or admin management navigation.
- Instructors should not see administrative controls unless a future business rule explicitly grants them.
- Admin screens should be separate from student learning screens.
- Mock role switching, if included for prototype review, must be clearly identified as a development/demo convenience and not represented as real security.

Actual authorization is a future backend responsibility. Hiding a button or route in the frontend is not security.

---

# 4. Information Architecture and Route Inventory

Use a clear, predictable route hierarchy. Route names below are proposed conventions and may be adjusted to match the existing repository, but equivalent functionality must remain available.

## 4.1 Public website

| Route | Screen | Purpose |
|---|---|---|
| `/` | Homepage | Explain the brand, highlight courses, establish trust, drive discovery |
| `/about` | About | Explain mission, approach, and organization |
| `/courses` | Course catalogue | Browse, search, filter, and sort courses |
| `/courses/[category]` | Category listing | Browse courses within a category |
| `/course/[slug]` | Course detail | Evaluate a specific course and enrollment |
| `/instructors` | Instructor directory | Browse instructors |
| `/instructors/[slug]` | Instructor profile | View instructor expertise and courses |
| `/success-stories` | Success stories | Present student outcomes with accurate attribution |
| `/blog` | Blog listing | Discover educational articles |
| `/blog/[slug]` | Blog detail | Read an article |
| `/contact` | Contact | Contact and inquiry information |
| `/faq` | FAQ | Answer common questions |
| `/become-an-instructor` | Instructor application landing | Explain teaching opportunity and start application |
| `/become-an-instructor/apply` | Instructor application form | Collect applicant information in prototype form |
| `/schedule-a-call` | Schedule a call | Represent consultation booking journey |
| `/free-website-offer` | Offer page | Present the existing promotional offer if still active and approved |
| `/manual-payment` | Manual payment information | Explain manual payment process and required reference details |
| `/privacy-policy` | Privacy policy | Legal information |
| `/terms-and-conditions` | Terms | Legal information |
| `/dmca` | DMCA | Copyright/takedown information |

**Content verification rule:** Existing public pages and offers should be checked against the current business-approved content before production. Do not invent legal terms, guarantees, promotions, phone numbers, addresses, or business claims.

## 4.2 Authentication and account entry

| Route | Screen | Purpose |
|---|---|---|
| `/login` | Login | Sign-in form |
| `/register` | Registration | Create account form |
| `/forgot-password` | Forgot password | Request password reset |
| `/reset-password` | Reset password | Set a new password |
| `/verify-email` | Email verification state | Represent verification step if required by final business rules |

Frontend phase: forms and states only. Do not claim that an email was sent or a password was changed.

## 4.3 Commerce and enrollment

| Route | Screen | Purpose |
|---|---|---|
| `/cart` | Cart | Review selected courses |
| `/checkout` | Checkout | Review student and order details |
| `/checkout/payment` | Payment selection | Choose an available payment method |
| `/checkout/manual-payment` | Manual payment instructions | Represent transfer/reference submission |
| `/checkout/success` | Order confirmation | Show mock successful order state |
| `/checkout/pending` | Pending payment | Show awaiting verification state |
| `/checkout/failed` | Payment failure | Show failure and retry guidance |

The actual supported payment methods, payment provider, account details, refund rules, and verification policy must be confirmed by the business. Use clearly labelled mock values in prototypes. Never invent real bank account or wallet details.

## 4.4 Student portal

Suggested route prefix: `/student`

| Route | Screen | Purpose |
|---|---|---|
| `/student` | Student dashboard | Learning overview and next action |
| `/student/courses` | My courses | Enrolled course library |
| `/student/courses/[courseId]` | Student course overview | Course progress and curriculum |
| `/student/learn/[courseId]/[lessonId]` | Learning classroom | Lesson player and learning tools |
| `/student/notes` | My notes | Notes across lessons |
| `/student/quizzes` | Quiz overview | Available and completed quizzes |
| `/student/quizzes/[quizId]` | Quiz attempt | Questions, navigation, submission state |
| `/student/assignments` | Assignments | Due, submitted, graded work |
| `/student/assignments/[assignmentId]` | Assignment detail | Instructions and submission UI |
| `/student/certificates` | Certificates | Earned certificates |
| `/student/notifications` | Notifications | Platform and learning notices |
| `/student/profile` | Profile | Personal information |
| `/student/settings` | Settings | Account preferences |

## 4.5 Instructor portal

Suggested route prefix: `/instructor`

| Route | Screen | Purpose |
|---|---|---|
| `/instructor` | Instructor dashboard | Teaching overview and tasks |
| `/instructor/courses` | Course management | List and manage own courses |
| `/instructor/courses/new` | Course creation | Create a course draft |
| `/instructor/courses/[courseId]` | Course overview | Manage a selected course |
| `/instructor/courses/[courseId]/edit` | Course editor | Edit course information |
| `/instructor/courses/[courseId]/curriculum` | Curriculum builder | Manage sections and lessons |
| `/instructor/courses/[courseId]/students` | Course students | View enrolled students |
| `/instructor/quizzes` | Quiz management | Create and manage quizzes |
| `/instructor/assignments` | Assignment management | Manage assignments |
| `/instructor/submissions` | Submission review | Review student work |
| `/instructor/submissions/[submissionId]` | Submission detail | Grade and provide feedback |
| `/instructor/earnings` | Earnings | Represent instructor financial overview if applicable |
| `/instructor/profile` | Instructor profile | Public profile information |
| `/instructor/settings` | Settings | Account preferences |

## 4.6 Admin portal

Suggested route prefix: `/admin`

| Route | Screen | Purpose |
|---|---|---|
| `/admin` | Admin dashboard | Operational overview |
| `/admin/students` | Student management | Search and manage student records |
| `/admin/students/[studentId]` | Student detail | View student profile and related records |
| `/admin/instructors` | Instructor management | Manage instructors |
| `/admin/instructor-applications` | Application queue | Review applications |
| `/admin/instructor-applications/[applicationId]` | Application detail | Approve/reject in prototype |
| `/admin/courses` | Course management | Review and manage all courses |
| `/admin/courses/[courseId]` | Course detail | Review course information and status |
| `/admin/categories` | Category management | Manage course taxonomy |
| `/admin/orders` | Orders | Review order records |
| `/admin/orders/[orderId]` | Order detail | Inspect order items and status |
| `/admin/payments` | Payments | Review payment records |
| `/admin/payments/manual` | Manual payment review | Represent receipt/reference verification |
| `/admin/reviews` | Reviews | Moderate course reviews |
| `/admin/testimonials` | Testimonials | Manage published testimonials |
| `/admin/blog` | Blog management | Manage articles |
| `/admin/coupons` | Coupons | Manage discount records |
| `/admin/reports` | Reports | Display mock platform reporting |
| `/admin/settings` | Platform settings | Represent configurable platform options |

---

# 5. Global Navigation and Layout System

## 5.1 Public website navigation

The public header should be clean, compact, and easy to understand.

Suggested primary navigation:
- Home / logo.
- Courses.
- Categories (dropdown or mega-menu only if it improves discovery).
- Instructors.
- Success Stories.
- Blog.
- About.
- Contact.

Primary actions:
- Sign in.
- Explore Courses or another clear primary CTA.

Do not place every public route in the main navigation. Legal and utility pages belong in the footer.

Header requirements:
- Consistent height and spacing.
- Clear active route state.
- Keyboard-accessible menus.
- Mobile navigation with a clear open/close control.
- No menu overflow at common viewport widths.
- Sticky behavior only if it improves usability; do not let it consume excessive mobile space.

## 5.2 Public footer

Organize footer links into clear groups:
- Brand summary.
- Explore courses/categories.
- Company.
- Support.
- Legal.
- Social links, only when verified.
- Contact details, only when verified.

Include a restrained newsletter or contact CTA only if the business wants it. Do not fabricate social accounts or contact details.

## 5.3 Dashboard shell

Student, instructor, and admin dashboards should share a coherent shell while maintaining role-specific navigation.

Common shell elements:
- Sidebar or responsive navigation drawer.
- Top bar.
- Page title and optional breadcrumb.
- Main content container.
- Notifications entry where applicable.
- User/account menu.
- Responsive mobile navigation.
- Consistent content width and spacing.

Do not force every dashboard to have identical widgets. Share shell patterns, not role-specific content.

## 5.4 Dashboard layout behavior

Desktop:
- Sidebar remains stable and readable.
- Main content uses a deliberate max-width and grid.
- Tables may use horizontal scrolling only within their own container when unavoidable.
- Avoid stretching content across extremely wide screens.

Tablet:
- Sidebar may collapse or become a drawer.
- Dashboard grids should reduce columns naturally.

Mobile:
- Use a compact top bar and accessible navigation drawer or bottom navigation where suitable.
- Prioritize key actions and summaries.
- Avoid dense multi-column dashboard layouts.
- Tables should become card lists or use a clearly labelled contained horizontal scroll.
- Maintain usable touch targets.

---

# 6. Design System Specification

The design system must be defined before large-scale screen implementation. It should be implemented through shared tokens and reusable components, not duplicated arbitrary values.

## 6.1 Design direction

Target visual character:

- Modern educational technology product.
- Professional and trustworthy.
- Clean, focused, and approachable.
- Premium without looking luxurious or excessive.
- Strong information hierarchy.
- Generous but controlled whitespace.
- Consistent, purposeful visual accents.
- Content-first layouts.

Do not blindly reproduce the old WordPress UI. Use it only to understand existing content and business functionality.

## 6.2 Color system

The final palette should be selected after inspecting the approved brand assets/logo and existing brand direction. Do not randomly invent a new brand identity.

Create semantic tokens for:
- `background`
- `foreground`
- `surface`
- `surface-muted`
- `surface-elevated`
- `primary`
- `primary-foreground`
- `secondary`
- `secondary-foreground`
- `accent`
- `accent-foreground`
- `muted`
- `muted-foreground`
- `border`
- `input`
- `ring`
- `success`
- `warning`
- `destructive`
- `info`

Rules:
- Use one primary brand color consistently.
- Use accent colors sparingly.
- Use neutral surfaces for most content.
- Do not use a different accent color for every card or section.
- Status colors must have consistent meaning.
- Never rely on color alone to communicate status.
- Maintain readable contrast for text and controls.
- Provide clear hover, focus, active, disabled, and selected states.
- Dark mode is not required unless explicitly approved; do not spend time inventing a second theme before the light theme is polished.

## 6.3 Typography

Use a deliberate typographic system with a limited number of font families and weights.

Recommended roles:
- Display/large headings.
- Page and section headings.
- Card headings.
- Body text.
- Supporting/muted text.
- Labels and metadata.
- Numeric/statistical values.
- Code or technical snippets only where necessary.

Rules:
- Use a clear type scale.
- Keep body text comfortable to read on mobile.
- Maintain consistent line height.
- Avoid arbitrary font sizes per screen.
- Avoid too many font weights.
- Use tabular numerals for financial/statistical values where appropriate.
- Avoid long line lengths in reading-heavy content.
- Do not use oversized headings that dominate the content without purpose.

If the project has already approved font families, preserve them consistently. Otherwise choose a small, performant font pairing and document it in the implementation.

## 6.4 Spacing and layout tokens

Define a consistent spacing scale and use it everywhere.

Suggested base scale (Tailwind-compatible):
- 4px
- 8px
- 12px
- 16px
- 20px
- 24px
- 32px
- 40px
- 48px
- 64px
- 80px

Rules:
- Avoid arbitrary one-off spacing values unless there is a clear reason.
- Use consistent page gutters.
- Use consistent section spacing.
- Use consistent card padding.
- Use consistent form field gaps.
- Use consistent dashboard grid gaps.
- Ensure related content is grouped visually.
- Do not create excessive empty spaces or cramped sections.

## 6.5 Containers and grid

- Use a consistent centered content container for public pages.
- Use narrower reading widths for articles and long-form content.
- Use consistent dashboard content boundaries.
- Use responsive grid columns based on available space.
- Do not stretch course cards or text to unnatural widths.
- Maintain alignment between section headings, grids, and supporting content.

## 6.6 Radius, borders, and shadows

- Use a small, consistent radius scale.
- Use subtle borders for separation where useful.
- Use shadows sparingly and consistently.
- Avoid stacking border + heavy shadow + colored background on every card.
- Avoid making every element a rounded pill.
- Buttons, inputs, cards, dialogs, and badges should each use consistent component-specific rules.

## 6.7 Icons

- Use one consistent icon family/style.
- Icons must communicate a purpose.
- Avoid decorative icon overload.
- Keep icon sizes and stroke weights consistent.
- Pair unfamiliar icons with labels or accessible names.
- Do not mix emoji, filled icons, and outline icons randomly.

## 6.8 Motion and interaction

- Motion should clarify state changes or provide subtle feedback.
- Keep transitions short and restrained.
- Avoid large scroll-triggered animations, parallax, excessive motion, or effects that delay access to content.
- Respect reduced-motion preferences.
- Do not animate every card or text block.
- Never sacrifice performance or accessibility for visual effects.

---

# 7. Reusable Component Requirements

Create shared components with consistent visual and interaction behavior.

## 7.1 Foundation components

- Button: primary, secondary, outline, ghost, destructive, link.
- Icon button.
- Text input.
- Password input with show/hide.
- Textarea.
- Select/combobox.
- Checkbox.
- Radio group.
- Switch.
- Search input.
- Date input/picker when required.
- Form field wrapper.
- Label, helper text, and validation message.
- Badge/status badge.
- Avatar.
- Tooltip.
- Divider.
- Skeleton.
- Spinner/progress indicator.
- Alert/notice.
- Toast presentation.
- Empty state.
- Error state.
- Confirmation dialog.
- Dropdown menu.
- Tabs.
- Breadcrumbs.
- Pagination.

Use shadcn/ui as a foundation where appropriate, but customize it through shared tokens. Do not copy-paste slightly different button or input implementations into every feature.

## 7.2 Content components

- Course card.
- Compact course card.
- Course list row.
- Course category card.
- Instructor card.
- Testimonial/review card.
- Blog/article card.
- Student avatar group.
- Rating display.
- Price display.
- Course curriculum accordion.
- Lesson row.
- Progress bar.
- Stat card.
- Certificate preview card.
- Announcement card.

## 7.3 Dashboard components

- Dashboard shell.
- Sidebar navigation item.
- Topbar.
- Page header.
- KPI/stat card.
- Filter bar.
- Search and filter controls.
- Data table wrapper.
- Table toolbar.
- Table empty state.
- Status badge.
- Activity feed.
- Chart container.
- Date-range selector mock.
- Detail panel.
- Action menu.
- Confirmation modal.

## 7.4 Component behavior rules

Every interactive component must have:
- Clear default state.
- Hover state where applicable.
- Focus-visible state.
- Active/selected state where applicable.
- Disabled state.
- Loading state where relevant.
- Error/validation state where relevant.
- Accessible name and keyboard behavior.

Do not build controls that look interactive but do nothing. If an action is not implemented in the frontend prototype, make it clearly disabled or provide an honest explanatory placeholder state.

---

# 8. Public Website — Detailed Screen Requirements

## 8.1 Homepage

The homepage is the primary brand and discovery page. Give it the strongest design attention.

Suggested sections, in a deliberate order:

1. **Header**
   - Brand logo.
   - Primary navigation.
   - Sign-in action.
   - Primary course-discovery CTA.

2. **Hero**
   - Clear headline explaining the learning value.
   - Short supporting copy.
   - Primary CTA to explore courses.
   - Secondary CTA only if useful.
   - Relevant visual asset or learning-related composition.
   - Do not use generic stock imagery that feels unrelated to the brand.
   - Avoid overloading the hero with multiple competing messages.

3. **Trust/credibility strip**
   - Only approved and verifiable proof points.
   - If sample values are used, mark them as prototype data and do not imply they are verified facts.

4. **Featured categories**
   - Clear category names.
   - Consistent icon/image treatment.
   - Direct navigation to category results.

5. **Featured/popular courses**
   - Consistent course cards.
   - Course title, instructor, rating, level, price, and relevant metadata.
   - Clear course detail CTA.

6. **Why learn with Lets Uncover**
   - Explain genuine differentiators.
   - Avoid unsupported guarantees or exaggerated claims.

7. **Learning process / how it works**
   - Browse.
   - Enroll.
   - Learn.
   - Practice/apply skills.

8. **Featured instructors**
   - Instructor photo/avatar.
   - Name and expertise.
   - Short biography.
   - Profile link.

9. **Student stories/testimonials**
   - Only approved real testimonials in production.
   - Clearly label mock content in the prototype.

10. **Latest articles**
    - Article title, category, date, image, and reading link.

11. **FAQ preview**
    - A small useful selection with link to full FAQ.

12. **Final CTA**
    - Encourage course discovery or registration.

13. **Footer**

Homepage acceptance:
- The value proposition is understandable immediately.
- The page has a clear visual hierarchy.
- Sections feel connected and balanced.
- Course cards are consistent.
- CTA hierarchy is obvious.
- Mobile hero and sections are carefully composed.
- No invented business metrics or unsupported claims.

## 8.2 Course catalogue `/courses`

Required elements:
- Page title and short explanation.
- Search by course title/keyword.
- Category selection.
- Filters for difficulty/level.
- Price range or price bands in PKR.
- Rating filter if mock data supports it.
- Relevant tags.
- Sort options (e.g. featured, newest, price, rating) where supported by mock data.
- Active filter chips.
- Clear all filters.
- Result count based on mock data.
- Grid/list presentation if both modes can be made usable.
- Pagination or load-more behavior.
- Empty state when no results match.
- Responsive filter drawer on mobile.

Course card data:
- Thumbnail.
- Course title.
- Instructor.
- Category.
- Level.
- Rating and review count.
- Price in PKR.
- Discount/previous price only when mock data supports it.
- Course duration or lesson count where known.
- A clear detail action.

Do not display fake ratings or sales figures as real business data. Mock values should be visibly treated as sample content in development.

## 8.3 Category listing `/courses/[category]`

- Category title and description.
- Optional category visual.
- Course count derived from mock data.
- Same search/filter/sort patterns as catalogue.
- Relevant featured course if useful.
- Related categories.
- Clear empty state.

## 8.4 Course detail `/course/[slug]`

The page must help a prospective student make an informed decision.

Suggested layout:
- Breadcrumb.
- Course title.
- Concise outcome-focused description.
- Instructor information.
- Rating and review count, only if data exists.
- Student count only as mock/sample data unless verified.
- Course level.
- Duration/lesson count.
- Language, prerequisites, and access details only when defined.
- Course thumbnail or preview media.
- Price in PKR.
- Discount display only when valid.
- Clear enrollment CTA.
- Curriculum with sections and lessons.
- Course learning outcomes.
- Description and intended audience.
- Requirements/prerequisites.
- Instructor profile summary.
- Reviews and ratings.
- FAQ related to enrollment/course.
- Related courses.

Enrollment panel:
- Desktop: may be sticky if it does not obstruct content.
- Mobile: use a compact, accessible enrollment action; do not cover important content.
- Show clear price and action.
- Explain unavailable/pending states honestly.

Curriculum:
- Section title.
- Lesson count/duration when available.
- Preview marker where applicable.
- Locked/enrolled state only as a visual mock state.
- Expand/collapse behavior.
- Do not expose private lesson resources as real accessible content unless supplied.

## 8.5 Instructor directory and profile

Directory:
- Search instructors.
- Filter by expertise/category if data supports it.
- Consistent instructor cards.
- Pagination/empty state.

Profile:
- Name and portrait.
- Professional headline.
- Biography.
- Expertise/topics.
- Courses taught.
- Ratings/reviews if available.
- Relevant social/website links only if verified.
- CTA to view courses.

Do not invent qualifications, employers, certifications, or professional claims.

## 8.6 Blog listing and detail

Blog listing:
- Featured article.
- Categories/tags.
- Search if appropriate.
- Article cards with image, title, excerpt, author, date, and reading time.
- Pagination.
- Empty state.

Blog detail:
- Breadcrumb.
- Title and excerpt.
- Author and publication date.
- Cover image.
- Readable article column.
- Proper heading hierarchy.
- Lists, quotes, and inline media.
- Related articles.
- Share controls only if functional or clearly represented.

## 8.7 About, contact, FAQ, success stories, and utility pages

About:
- Mission and learning approach.
- Organization information supplied by the business.
- Team details only when verified.
- Clear CTA.

Contact:
- Verified contact methods.
- Accessible inquiry form.
- Field validation.
- Success/error mock states.
- Do not claim an inquiry was delivered.

FAQ:
- Search or category grouping if content volume justifies it.
- Accessible accordion.
- Concise answers based on approved business policy.

Success stories:
- Use approved stories only in production.
- Clearly label sample stories in prototype.
- Avoid guaranteed income/employment claims.

Become an instructor:
- Explain opportunity and process.
- Show requirements only when confirmed.
- CTA to application.
- Application form with validation and confirmation mock state.

Schedule a call:
- Represent available scheduling choices only if confirmed.
- Otherwise create a neutral inquiry/request form.
- Do not imply a real booking has been made.

Free website offer:
- Preserve only if currently active and approved.
- Display eligibility, terms, and limitations only from verified business content.

Manual payment:
- Explain steps using approved payment instructions.
- In mock mode, use clearly fictional/sample placeholders.
- Never fabricate real account numbers, wallet numbers, or payment credentials.

Legal pages:
- Use approved legal content.
- If content is not supplied, create a clearly marked content-required structure, not fabricated legal advice or binding policy text.

---

# 9. Authentication, Cart and Checkout UI

## 9.1 Login

Fields:
- Email.
- Password.
- Show/hide password.
- Remember me only if it is part of the intended behavior.
- Forgot password link.
- Submit button.
- Registration link.

States:
- Default.
- Validation error.
- Invalid credentials mock state.
- Loading.
- Success/navigation mock state.

## 9.2 Registration

Fields should be limited to information genuinely required at account creation. Proposed baseline:
- Full name.
- Email.
- Password.
- Confirm password if required by UX.
- Terms acknowledgement linking to approved terms.

Do not ask for unnecessary personal information.

States:
- Field validation.
- Password guidance.
- Existing-account mock state.
- Loading.
- Success state.

## 9.3 Password recovery

- Email entry.
- Validation.
- Neutral confirmation state.
- Reset form with password guidance.
- Success state.

Do not claim a real email was sent.

## 9.4 Cart

- Course item(s).
- Thumbnail and title.
- Instructor.
- Price.
- Discount display where applicable.
- Remove item interaction in local state.
- Subtotal.
- Discount.
- Total.
- Continue browsing.
- Proceed to checkout.
- Empty cart state.

## 9.5 Checkout

Suggested sections:
- Account/student details.
- Order summary.
- Coupon field if coupons are in scope.
- Payment method selection.
- Terms acknowledgement if required.
- Final amount in PKR.
- Place order action.

Show clear errors and disabled/loading states. Keep the order summary easy to inspect on mobile.

## 9.6 Payment states

Represent:
- Payment method selected.
- Awaiting manual verification.
- Payment successful mock state.
- Payment failed mock state.
- Payment cancelled mock state.

Never present a mock payment as a real payment transaction.

---

# 10. Student Portal — Detailed Requirements

## 10.1 Student dashboard

Prioritize the student's next learning action.

Suggested content:
- Greeting using mock profile name.
- Continue learning card.
- In-progress courses.
- Overall learning summary.
- Recent activity.
- Upcoming assignment/quiz items.
- Recently earned certificate.
- Announcements/notifications.

Avoid meaningless KPI overload. Every statistic must have a clear definition and derive from consistent mock data.

## 10.2 My courses

- Tabs or filters: all, in progress, completed.
- Search/sort where useful.
- Course card/list with progress.
- Last lesson or continue action.
- Completion state.
- Empty state with course discovery CTA.

## 10.3 Course overview

- Course summary.
- Progress.
- Curriculum sections.
- Lesson completion states.
- Quiz and assignment references.
- Continue learning action.
- Course announcements if supported by mock data.

## 10.4 Learning classroom

This is a core experience and needs careful attention.

Desktop layout:
- Main lesson/video area.
- Course/lesson information.
- Curriculum sidebar or panel.
- Learning tools such as notes/resources in a clear secondary area.

Mobile layout:
- Video/player first.
- Lesson title and actions.
- Curriculum accessible through a drawer/accordion.
- Learning tools accessible without excessive scrolling.
- Avoid a permanently visible sidebar that squeezes the video.

Required elements:
- Video player presentation with supplied/local placeholder media or a neutral preview state.
- Play/pause visual controls only if a working media asset is available.
- Lesson title and description.
- Previous/next lesson.
- Curriculum navigation.
- Completion toggle/mark complete mock interaction.
- Lesson resources list.
- Notes area.
- Quiz/assignment links where relevant.
- Progress display.

Do not claim real video streaming, progress persistence, or media access in this phase.

## 10.5 Notes

- List notes by course and lesson.
- Create/edit/delete locally in mock state if practical.
- Show date/time labels from sample data.
- Search/filter if useful.
- Empty state.

## 10.6 Quizzes

Quiz overview:
- Available, in progress, completed.
- Course association.
- Attempt status.
- Due date only where relevant.
- Result/score for completed sample attempts.

Quiz attempt:
- Clear instructions.
- Question number and progress.
- Multiple-choice and other question types only if supported by design.
- Previous/next controls.
- Answer selection.
- Review answers.
- Submit confirmation.
- Result state with score and feedback mock data.

Do not imply that scores are stored remotely.

## 10.7 Assignments

List:
- Assignment title.
- Course/lesson.
- Due date.
- Status: not started, in progress, submitted, graded, late (where relevant).
- Action.

Detail:
- Instructions.
- Submission requirements.
- Resource attachments represented as sample data.
- Text response and/or file attachment UI depending on intended assignment type.
- Submission confirmation mock state.
- Instructor feedback and grade after grading.

Do not implement real file uploads in this phase.

## 10.8 Certificates

- Certificate list.
- Course title.
- Completion date.
- Preview/download visual action.
- Empty state.

A real certificate file, verification URL, or credential must not be fabricated. Use a sample preview clearly labelled as prototype content.

## 10.9 Notifications and profile

Notifications:
- Read/unread visual state.
- Grouping by date/type where useful.
- Empty state.

Profile:
- Name.
- Email.
- Profile image/avatar.
- Editable fields only when appropriate.
- Save/cancel mock state.

Settings:
- Notification preferences UI if requirements are confirmed.
- Password/security settings presentation.
- Account preferences.
- Do not imply backend changes are saved.

---

# 11. Instructor Portal — Detailed Requirements

## 11.1 Instructor dashboard

Suggested sections:
- Welcome/header.
- Course summary.
- Published/draft/pending courses.
- Student count (sample data only).
- Recent enrollments/activity.
- Pending assignment reviews.
- Recent course performance.
- Quick actions: create course, manage courses, review submissions.

Avoid showing financial or student metrics as verified real values.

## 11.2 Course management

Course list:
- Search.
- Status filters: draft, pending review, published, archived if supported.
- Course title and thumbnail.
- Category.
- Last updated.
- Enrollment summary if available.
- Actions: edit, view, manage curriculum.

Provide clear empty and loading states.

## 11.3 Course creation and editing

Use a clear multi-section form or stepper. Suggested fields:
- Course title.
- Slug (derived/previewed, editable only if needed).
- Short description.
- Full description.
- Category.
- Level.
- Language.
- Thumbnail/cover image selection placeholder.
- Price and discount fields if instructors are permitted to set them; otherwise display as admin-managed.
- Learning outcomes.
- Requirements.
- Intended audience.
- Course status.

Validation:
- Required fields.
- Length guidance.
- Price validity.
- Clear errors.
- Unsaved changes warning presentation where feasible.

Do not assume instructors can set pricing or publish directly. Represent approval status and make the business rule configurable/clearly marked for confirmation.

## 11.4 Curriculum builder

- Course sections/modules.
- Lessons within each section.
- Add/edit/delete section mock interactions.
- Add/edit/delete lesson mock interactions.
- Reorder controls if feasible.
- Lesson title and description.
- Lesson type (video, text, resource, quiz, assignment) only for supported types.
- Duration field where relevant.
- Preview/free lesson toggle if applicable.
- Resource list.
- Clear save/publish state.

Use a structured editor layout. Avoid a long ungrouped form.

## 11.5 Student management

- Student list for an instructor's course(s).
- Search and filters.
- Enrollment date.
- Course progress.
- Last activity if available.
- Student detail summary.
- Do not expose unnecessary sensitive personal information.

## 11.6 Quizzes and assignments

Instructor quiz management:
- Quiz list.
- Course association.
- Question count.
- Status.
- Create/edit flow.
- Question editor mock UI.
- Correct-answer and feedback configuration.

Instructor assignment management:
- Assignment list.
- Course/lesson association.
- Instructions.
- Due date.
- Submission count/status.
- Create/edit flow.

## 11.7 Submission review and grading

- Queue of submissions.
- Filters by course/status/date.
- Student and assignment context.
- Submission detail.
- Submitted text/resource reference.
- Grade/score input where applicable.
- Written feedback.
- Save/return-for-revision mock action.
- Clear status transitions.

Do not expose real private student files; use mock references.

## 11.8 Earnings

Only include if the business confirms instructors receive earnings through the platform.

Potential UI:
- Summary cards.
- Period filter.
- Transaction list.
- Status.
- Course association.

Do not invent commission rates, payout schedules, or real amounts. Mark sample values as mock.

---

# 12. Admin Portal — Detailed Requirements

## 12.1 Admin dashboard

Suggested sections:
- Platform overview.
- Student count.
- Instructor count.
- Course count.
- Enrollment/order overview.
- Pending instructor applications.
- Pending manual payment reviews.
- Recent activity.
- Recent orders.
- Course status summary.

All numbers must derive from consistent mock data and be labelled as sample/prototype data in development.

## 12.2 Student management

- Search by name/email/sample ID.
- Filter by status.
- Table/list with name, email, joined date, enrollment count, and status where appropriate.
- Student detail view.
- Related enrollments/orders/progress summary.
- Clear action menus.
- Confirmation for consequential actions.

Do not show sensitive account data that is not required.

## 12.3 Instructor management and applications

Instructor list:
- Name.
- Expertise.
- Status.
- Course count.
- Application/approval information.
- Search and filters.

Application queue:
- Applicant.
- Submitted date.
- Expertise.
- Application status.
- Review action.

Application detail:
- Applicant profile information.
- Experience/portfolio fields supplied in sample data.
- Application answers.
- Review notes.
- Approve/reject controls in mock state.
- Confirmation dialog.
- Status feedback.

Do not invent a real approval policy. The interface should support a policy that the business will define.

## 12.4 Course management

- Search and filters.
- Category.
- Instructor.
- Status.
- Price.
- Last updated.
- Course preview/detail.
- Review/publish/unpublish/archive visual actions as appropriate.
- Confirmation for consequential actions.

## 12.5 Category management

- Category list.
- Name.
- Slug.
- Description.
- Course count.
- Status.
- Add/edit/reorder mock UI if relevant.
- Prevent confusing duplicate-looking categories in sample data.

## 12.6 Orders and payments

Orders:
- Order number.
- Student.
- Date.
- Course/item summary.
- Amount in PKR.
- Payment status.
- Order status.
- Detail view.

Payments:
- Payment reference.
- Related order.
- Payment method.
- Amount.
- Submitted/received date.
- Status.
- Detail view.

Manual payment review:
- Pending queue.
- Student/order context.
- Submitted reference/receipt preview placeholder.
- Amount.
- Review status.
- Approve/reject mock action.
- Reason/notes field where needed.
- Confirmation and updated status.

Do not use actual banking credentials or claim a payment has been verified.

## 12.7 Reviews and testimonials

Reviews:
- Course.
- Student display name/avatar.
- Rating.
- Review text.
- Date.
- Moderation status.
- Approve/hide action mock states.

Testimonials:
- Name.
- Role/context.
- Quote.
- Image placeholder.
- Publication status.
- Edit/preview.

Use only approved genuine testimonials in production.

## 12.8 Blog management

- Article list.
- Draft/published status.
- Category.
- Author.
- Last updated/publication date.
- Create/edit form.
- Cover image placeholder.
- Content editor presentation.
- Preview.
- Publish/unpublish mock action.

## 12.9 Coupons and discounts

Include only if the business confirms this feature is part of the platform.

Potential fields:
- Coupon code.
- Discount type.
- Discount value.
- Validity period.
- Usage limit.
- Status.

Do not invent actual coupon rules or apply arbitrary discounts to mock checkout totals.

## 12.10 Reports and analytics

Potential report groups:
- Enrollment overview.
- Course performance.
- Student activity.
- Instructor activity.
- Orders and revenue.

Charts must:
- Have clear labels and date ranges.
- Use readable scales.
- Include empty states.
- Avoid decorative or misleading visualizations.
- Derive from coherent mock records.

## 12.11 Settings

Separate settings into understandable groups. Do not create controls for unconfirmed capabilities as if they are operational.

Possible groups:
- General platform information.
- Branding.
- Contact details.
- Enrollment policy.
- Notification templates.
- Payment configuration presentation.
- User/account preferences.

Backend persistence and actual configuration are out of scope now.

---

# 13. Mock Data Specification

## 13.1 General rules

Mock data must be realistic, coherent, centralized, and reusable.

Do not:
- Hardcode unrelated records inside individual components.
- Generate random values during every render.
- Use Lorem Ipsum.
- Repeat the same course title, person, or review throughout the interface.
- Show contradictory course/instructor/student relationships.
- Display arbitrary metrics that do not match underlying records.
- Present fictional information as verified business facts.

## 13.2 Suggested mock data coverage

Provide enough data to make the product feel populated and test real UI states.

Suggested baseline:
- 12 or more course categories.
- 30 or more courses.
- 8 or more instructors.
- 20 or more blog articles.
- 30 or more course reviews.
- 10 or more sample testimonials, clearly marked as mock.
- Multiple student profiles.
- Multiple instructor profiles.
- Multiple enrollments per suitable student.
- Orders and payment examples across different statuses.
- Course sections and lessons.
- Quiz questions and attempts.
- Assignments and submissions.
- Certificates.
- Notifications.
- Instructor applications.
- Admin activity records.

These are prototype data-volume targets, not claims about the actual business.

## 13.3 Course categories

Previously discussed topic/category examples include:
- Freelancing.
- Digital Marketing.
- Graphic Designing.
- Paid Advertisement.
- Client Hunting.
- YouTube.
- WordPress.
- Shopify.
- Cryptocurrency.
- Dropshipping.
- Print on Demand.
- Affiliate Marketing.
- AI and Automation.

Treat this as an initial category reference, not a final approved taxonomy. Validate category names and whether each is currently offered before production.

## 13.4 Data relationships

Keep records logically connected.

Examples:
- Each course references a valid instructor and category.
- Course detail and course cards use the same title, price, image, and instructor.
- Enrollments reference existing students and courses.
- Student dashboard progress derives from the student's enrollments/lesson completion.
- Quiz attempts reference existing quizzes and students.
- Assignment submissions reference existing assignments and students.
- Orders reference existing students and purchased course items.
- Payments reference existing orders.
- Reviews reference existing courses and reviewer records.
- Instructor dashboard statistics derive from that instructor's courses and related records.
- Admin statistics derive from the same mock dataset.

Use stable mock IDs. Do not create mismatched records across separate screens.

## 13.5 Currency and localization

- Display prices in Pakistani Rupees (PKR) where relevant.
- Use a consistent currency format, e.g. `PKR 4,999`.
- Do not mix PKR, USD, and other currencies without a clear reason.
- Use a consistent date format across the application.
- Use realistic names and content appropriate to the audience without implying that fictional sample people are actual customers or staff.

## 13.6 Mock state behavior

Where practical, support local frontend interactions:
- Search.
- Filter.
- Sort.
- Pagination.
- Tabs.
- Expand/collapse.
- Add/remove cart item.
- Select payment method.
- Mark lesson complete.
- Select quiz answers.
- Submit a mock quiz.
- Add/edit notes.
- Change mock profile form values.
- Change sample review/application/payment status in role-specific demo views.

Keep mock state predictable. A refresh may reset state unless persistence is explicitly implemented and documented as local-only prototype behavior.

---

# 14. Forms, Validation and Feedback

## 14.1 Form design

Every form must have:
- Clear title and purpose.
- Properly associated labels.
- Helpful descriptions where necessary.
- Required/optional indicators.
- Consistent field spacing.
- Correct input types.
- Inline validation messages.
- Clear submit/cancel actions.
- Loading and disabled states.
- Success/error feedback.

## 14.2 Validation

Use frontend validation appropriate to the form. Prefer shared schemas and reusable validation patterns. Zod may be used for frontend validation if already part of the approved stack.

Validation must be helpful, specific, and non-technical. Do not expose raw implementation errors to users.

Frontend validation is not a substitute for future server-side validation.

## 14.3 Destructive and consequential actions

For actions such as delete, reject, archive, unpublish, or payment review:
- Explain what action is being taken.
- Use a confirmation dialog when appropriate.
- Clearly label destructive actions.
- Avoid ambiguous button labels such as “OK”.
- Provide a resulting status state in the mock UI.

---

# 15. Content, Images and Media

## 15.1 Content quality

- Use concise, natural, useful copy.
- Keep headings meaningful.
- Avoid generic marketing filler.
- Do not fabricate business claims, guaranteed outcomes, student counts, ratings, reviews, instructor credentials, or partnerships.
- Mark prototype content clearly in development documentation and sample records.
- Keep content consistent across homepage, course cards, detail pages, and dashboards.

## 15.2 Image sourcing

Images may be sourced from platforms such as Unsplash, Pexels, Pixabay, or Freepik, subject to their current license and usage conditions.

Requirements:
- Check license/attribution requirements.
- Prefer relevant images over generic filler.
- Use consistent image aspect ratios.
- Use appropriate object-fit/cropping.
- Provide alt text for meaningful images.
- Avoid stretching images.
- Use local optimized assets where appropriate.
- Do not use a real person's portrait as an instructor identity without permission/approved source.
- Do not imply stock imagery depicts actual students, staff, or instructors.

## 15.3 Video and document placeholders

- Use neutral preview placeholders when no approved media exists.
- Do not embed arbitrary copyrighted course videos.
- Do not imply that a mock lesson is a real published lesson.
- Do not provide real-looking download actions for files that do not exist.

---

# 16. Responsive Design Requirements

Mobile-first is mandatory because a significant portion of users may access the platform from phones.

Test at representative widths:
- Small mobile: approximately 320–375px.
- Standard mobile: approximately 390–430px.
- Tablet: approximately 768px.
- Laptop: approximately 1024–1440px.
- Wide desktop: 1440px and above.

## 16.1 Responsive rules

- No unintended horizontal page scrolling.
- No clipped headings or controls.
- No overlapping fixed/sticky UI.
- Buttons must be comfortably tappable.
- Forms should use available width appropriately.
- Cards should reflow naturally.
- Images must retain appropriate aspect ratios.
- Tables should transform to cards or use contained horizontal scrolling.
- Sidebars should collapse into a usable mobile pattern.
- Video classroom should prioritize the video and lesson controls.
- Modals must fit within small viewports and remain scrollable.
- Mobile navigation must be keyboard and screen-reader accessible.

Do not treat mobile as a compressed desktop layout.

---

# 17. Accessibility Requirements

Target WCAG 2.2 AA practices where practical.

- Semantic HTML landmarks.
- Logical heading hierarchy.
- Keyboard navigation.
- Visible focus indicators.
- Accessible labels for form controls.
- Accessible names for icon-only buttons.
- Sufficient color contrast.
- Error messages associated with fields.
- Status not communicated by color alone.
- Dialog focus management.
- Escape handling for dismissible dialogs/menus where appropriate.
- Meaningful alt text.
- Captions/transcripts support in the future media design where available.
- Reduced-motion support.
- Avoid tiny text and small touch targets.

Accessibility is part of the component definition, not a final cosmetic pass.

---

# 18. Performance and Technical UX Requirements

- Prefer Server Components for static/read-only page composition where suitable.
- Use Client Components only where interactivity requires them.
- Keep client-side JavaScript minimal.
- Avoid unnecessary global state libraries.
- Avoid duplicate data copies and excessive re-renders.
- Use optimized image handling.
- Lazy-load non-critical media.
- Avoid oversized image assets.
- Avoid heavy animation libraries/effects unless justified.
- Keep loading states stable and layout shifts low.
- Use skeletons only when they improve perceived loading.
- Avoid blocking the entire page for small local interactions.
- Use pagination or controlled lists for large tables/catalogues.
- Keep charts and rich components isolated where practical.

Do not introduce performance regressions for decorative design.

---

# 19. Frontend Architecture and Agent-Friendly Implementation

This document defines product/UI behavior, not a mandate to create a monolithic component.

## 19.1 Architecture principles

- Feature-based modular structure.
- Reusable shared UI.
- Strong TypeScript types.
- Strict type safety.
- Clear separation of presentation and domain logic.
- Centralized mock data.
- Shared validation schemas where appropriate.
- Small, focused components.
- Predictable route structure.
- No giant page components.
- No duplicated business rules.
- No `any` types unless a documented exceptional reason exists.
- Avoid circular dependencies.
- Avoid hidden cross-feature coupling.

## 19.2 Suggested project organization

Adapt to the existing repository rather than duplicating an established structure. A possible organization:

```text
src/
  app/
    (public)/
    (auth)/
    student/
    instructor/
    admin/
    layout.tsx
    globals.css

  components/
    ui/
    shared/
    layouts/
    navigation/

  features/
    courses/
      components/
      hooks/
      schemas/
      types/
      utils/
      data/
    instructors/
    blog/
    cart/
    checkout/
    student/
    classroom/
    quizzes/
    assignments/
    instructor-dashboard/
    admin/

  lib/
    utils/
    constants/
    formatters/
    mock-data/
    validators/

  types/
```

The exact structure may differ, but preserve the principles:
- Route files compose features.
- Feature components remain within their domain.
- Shared components are genuinely reusable.
- Mock data is not scattered through UI files.
- Formatting helpers are centralized.
- Types are explicit and consistent.

## 19.3 Rendering strategy

- Prefer React Server Components for static content and initial page composition.
- Add `"use client"` only where state, browser interaction, or client-only library behavior requires it.
- Keep interactive islands small.
- Avoid converting entire dashboards/pages to Client Components unnecessarily.
- Ensure components can later receive data from future server-side sources without requiring a complete rewrite.

## 19.4 Data access boundary

During this phase:
- UI reads from typed mock repositories/data modules.
- Components should not embed large datasets.
- Use feature-level selectors/helpers for filtering and derived data.
- Keep mock data interfaces close to the future domain shape.
- Do not make fake fetch calls to nonexistent endpoints.
- Do not create API route placeholders that imply a backend exists.

Future phase:
- Replace mock repositories with real server-side data access.
- Use PostgreSQL and Drizzle.
- Validate mutations and inputs.
- Use Server Actions where appropriate.
- Enforce authorization on the server.
- Keep UI contracts stable where possible.

## 19.5 Forms

- Use controlled/uncontrolled form patterns consistently.
- Use React Hook Form for complex forms where it reduces complexity.
- Use shared validation schemas where appropriate.
- Do not introduce multiple competing form libraries.
- Keep frontend validation separate from future server-side validation.

## 19.6 State management

- Prefer local component state for local UI state.
- Use URL search parameters for shareable catalogue filters where appropriate.
- Use feature-level state only when multiple components genuinely need it.
- Avoid global state for data that can be derived.
- Keep mock interactions deterministic and easy to test.

---

# 20. Agent Workflow and Collaboration Rules

Multiple AI agents may work on this project. They must coordinate through explicit boundaries.

## 20.1 Before starting a task

Every agent must:
1. Read `DESIGN.md`.
2. Inspect the existing repository and current implementation.
3. Identify the exact feature/screen being changed.
4. Check existing shared components and tokens.
5. Avoid recreating components that already exist.
6. Respect current phase boundaries.
7. State assumptions where requirements are unclear.

## 20.2 Task ownership

Prefer assigning agents bounded feature areas, for example:
- Public website and marketing pages.
- Course catalogue and course details.
- Authentication and checkout UI.
- Student portal and classroom.
- Instructor portal.
- Admin portal.
- Shared design system and component quality.
- Responsive/accessibility audit.

Avoid having multiple agents edit the same global layout, token file, or shared component simultaneously unless coordinated.

## 20.3 Shared component rules

- Shared design tokens are the single source of truth.
- Shared components must not be independently reimplemented by each feature agent.
- If a shared component needs a change, assess all consumers.
- Do not add a new component variant for a one-off visual preference without a reusable need.
- Document any new global pattern.

## 20.4 Agent output expectations

At the end of each task, an agent should report:
- Screens/components completed.
- Files changed.
- Interactions implemented.
- Responsive checks performed.
- Accessibility considerations.
- Known limitations.
- Any assumptions requiring product confirmation.
- Tests/lint/type checks run and their results.

Do not claim a feature is complete if it is only a static visual mockup but the required interactions/states are missing.

---

# 21. Quality Assurance and Acceptance Criteria

## 21.1 Visual QA

Review every screen at mobile, tablet, and desktop widths.

Check:
- Spacing consistency.
- Alignment.
- Color consistency.
- Typography.
- Visual hierarchy.
- Card consistency.
- Image quality/cropping.
- Navigation.
- Content density.
- Empty space balance.
- No overflow/overlap.
- Clear action hierarchy.

## 21.2 Functional UI QA

Verify:
- Navigation links go to the intended routes.
- Search works against mock data.
- Filters and sorting produce consistent results.
- Clear-filters works.
- Tabs change visible content.
- Accordions expand/collapse.
- Forms validate and show feedback.
- Cart interactions update local state.
- Checkout displays consistent totals.
- Student can navigate course/lesson mock flow.
- Quiz answers and submission states work locally.
- Notes can be edited locally where implemented.
- Instructor course-management controls behave as represented.
- Admin filters and status mock actions behave consistently.
- Empty states appear when datasets are filtered to zero results.

## 21.3 Technical QA

Before marking a task complete:
- TypeScript checks pass.
- ESLint passes.
- Build succeeds.
- No avoidable console errors.
- No broken imports.
- No missing assets.
- No invalid route links.
- No unhandled promise/rejection caused by frontend interactions.
- No accidental use of `any`.
- No inaccessible icon-only controls.
- No hydration mismatch.

Use the repository's existing scripts and conventions. Do not silently weaken lint or TypeScript settings to make checks pass.

## 21.4 Definition of done

A screen is done only when:
- Required content is present.
- Its layout follows the design system.
- Desktop and mobile layouts are usable.
- Main interactions are implemented or honestly marked unavailable.
- Loading/empty/error/success states are addressed where relevant.
- Accessibility basics are covered.
- Data is coherent with related screens.
- Type/lint/build checks pass for the changed scope.
- No known major visual defect remains.

A page existing in the route tree is not sufficient evidence that the feature is complete.

---

# 22. Product Decisions Requiring Business Confirmation

Do not silently turn assumptions into production rules. Track and confirm:

1. Final approved brand colors and logo assets.
2. Final font choice and brand typography.
3. Exact current course category taxonomy.
4. Exact active public pages and promotional offers.
5. Current instructor names, bios, credentials, and profile images.
6. Approved testimonials, reviews, and success stories.
7. Course pricing ownership: admin-managed or instructor-managed.
8. Instructor application and approval policy.
9. Course review/publication workflow.
10. Supported payment methods and manual payment instructions.
11. Refund/cancellation policy.
12. Coupon and discount rules.
13. Instructor earnings/commission/payout policy.
14. Certificate eligibility and verification rules.
15. Quiz attempt and grading rules.
16. Assignment submission types and deadlines.
17. Notification channels and preferences.
18. Contact details, social links, and legal content.
19. Whether scheduling a call is an active feature and which provider/policy applies.
20. Any private WordPress LMS features not visible on public pages.

Use neutral, clearly marked sample data until these details are confirmed.

---

# 23. Recommended Implementation Sequence

This sequence is a planning guide. Agents may work in parallel on isolated features after shared foundations are stable.

## Phase 0 — Repository and requirements audit
- Inspect the existing codebase.
- Read this document.
- Identify current routes and components.
- Map existing screens against the route inventory.
- Identify gaps, duplicated components, and visual inconsistencies.
- Do not rewrite working code without a reason.

## Phase 1 — Design system foundation
- Confirm brand assets and palette.
- Define semantic color tokens.
- Define typography and spacing scales.
- Define containers and responsive breakpoints.
- Establish shared buttons, fields, cards, badges, dialogs, and navigation.
- Establish accessibility and interaction patterns.

## Phase 2 — Shared application shells
- Public header/footer.
- Student dashboard shell.
- Instructor dashboard shell.
- Admin dashboard shell.
- Mobile navigation behavior.
- Breadcrumb/page header patterns.

## Phase 3 — Public discovery and marketing
- Homepage.
- Course catalogue.
- Category pages.
- Course detail.
- Instructor directory/profile.
- About, contact, FAQ, success stories.
- Blog listing/detail.
- Other approved public pages.

## Phase 4 — Authentication and commerce UI
- Login/register/recovery.
- Cart.
- Checkout.
- Payment selection.
- Manual payment representation.
- Confirmation/pending/failure states.

## Phase 5 — Student portal
- Dashboard.
- My courses.
- Course overview.
- Learning classroom.
- Notes.
- Quizzes.
- Assignments.
- Certificates.
- Notifications/profile/settings.

## Phase 6 — Instructor portal
- Dashboard.
- Course management.
- Course creation/editing.
- Curriculum builder.
- Students.
- Quizzes and assignments.
- Submission review/grading.
- Earnings/profile/settings, subject to confirmation.

## Phase 7 — Admin portal
- Dashboard.
- Students.
- Instructors/applications.
- Courses/categories.
- Orders/payments/manual review.
- Reviews/testimonials.
- Blog.
- Coupons/reports/settings, subject to confirmation.

## Phase 8 — Integration consistency and QA
- Verify all journeys.
- Verify mock data relationships.
- Fix visual inconsistencies.
- Check mobile/tablet/desktop.
- Check accessibility.
- Run type/lint/build checks.
- Resolve known defects.

---

# 24. Non-Negotiable Rules

1. **Frontend-only in the current phase.** No real backend, database, API, authentication, payment, or storage implementation.
2. **Next.js only as the application framework.** Do not introduce NestJS.
3. **TypeScript strict.** Avoid `any` and unsafe shortcuts.
4. **Future database direction is PostgreSQL + Drizzle.** Do not introduce Prisma.
5. **Do not blindly copy the old WordPress UI.** Improve the experience while preserving required business functionality.
6. **Mobile-first.** Every major screen must work on mobile.
7. **Performance matters.** Avoid unnecessary client JavaScript and heavy visual effects.
8. **Modular architecture.** No giant components or scattered mock data.
9. **Consistent design system.** No arbitrary colors, spacing, typography, or component styles.
10. **Realistic and coherent mock data.** Related screens must agree with one another.
11. **No fabricated business facts.** Mark sample content and metrics as prototype data.
12. **No missing screens by omission.** Track the route inventory and explain any excluded feature.
13. **No fake functionality.** Do not claim real actions occurred when only a local mock interaction exists.
14. **Protect legacy data.** Future migration must preserve existing users and related records; do not delete or overwrite the old system before verification.
15. **Read this document before implementation.** If a task conflicts with this document, raise the conflict instead of silently ignoring the requirement.

---

# 25. Final Product Standard

The finished Lets Uncover experience should be a cohesive, modern, professional learning platform with:

- A compelling and trustworthy public website.
- Excellent course discovery and detail pages.
- A clear enrollment journey.
- A focused student learning environment.
- An efficient instructor workspace.
- A structured administrative workspace.
- Consistent responsive behavior.
- Accessible, reusable components.
- Coherent content and mock data.
- Strong performance.
- Modular, agent-friendly frontend architecture.
- A clean path to future PostgreSQL + Drizzle integration and legacy data migration.

**The objective is not merely to make screens look attractive. The objective is to design a complete, understandable, consistent, and implementable product experience.**

Every agent must treat this document as the shared product and design baseline, keep it updated when approved requirements change, and never silently remove an existing requirement.
