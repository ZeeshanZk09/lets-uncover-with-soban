# **ARCHITECTURE.md**

# **Lets Uncover — System Architecture**

**Project:** Lets Uncover LMS Platform\
**Domain:** `letsuncover.pk`\
**Document:** `ARCHITECTURE.md`\
**Architecture Type:** Modular Monolithic Architecture\
**Frontend Framework:** Next.js (App Router)\
**Language:** TypeScript\
**Database:** PostgreSQL\
**ORM:** Drizzle ORM\
**Current Development Phase:** Frontend-First Implementation\
**Backend Strategy:** Next.js Server Actions\
**UI Framework:** Tailwind CSS + shadcn/ui

# **1. Architecture Overview**

## **1.1 Purpose**

This document defines the technical architecture, application structure, engineering standards, architectural boundaries, data flow, and implementation strategy for rebuilding the Lets Uncover platform.

The platform will replace the existing WordPress-based website and LMS with a modern, scalable, maintainable, secure, and performance-oriented Next.js application.

The system must support:

- Public-facing marketing and educational website.
- Student learning management portal.
- Instructor portal.
- Administrative dashboard.
- Content Management System (CMS).
- Course and curriculum management.
- Student enrollment and learning progress.
- Assessments, quizzes, and examinations.
- Certificates and achievements.
- Orders, payments, and financial records.
- User management and role-based access control.
- Migration of existing WordPress users and LMS data.

The architecture must support future expansion without requiring a complete structural rewrite.

## **1.2 Core Architectural Decisions**

| Area             | Decision                                                            |
| ---------------- | ------------------------------------------------------------------- |
| Application      | Next.js                                                             |
| Framework        | Next.js App Router                                                  |
| Language         | TypeScript                                                          |
| Rendering        | Server Components by default                                        |
| Styling          | Tailwind CSS                                                        |
| UI Components    | shadcn/ui                                                           |
| Animations       | Framer Motion, only when justified                                  |
| Database         | PostgreSQL                                                          |
| ORM              | Drizzle ORM                                                         |
| Validation       | Zod                                                                 |
| Forms            | React Hook Form + Zod                                               |
| Backend          | Next.js Server Actions                                              |
| Authentication   | Secure server-side authentication                                   |
| Authorization    | Role-Based Access Control                                           |
| State Management | React state and Context where appropriate                           |
| Server Data      | Server Components and TanStack Query where justified                |
| Architecture     | Modular Monolith                                                    |
| Testing          | Unit, integration, and end-to-end testing                           |
| Code Quality     | ESLint + TypeScript                                                 |
| Package Manager  | Existing project package manager; standardize before implementation |

These decisions are architectural defaults. Any change must be documented and justified before implementation.

## **1.3 Architectural Principles**

The entire system must follow these principles:

1. **Modularity:** Every feature must have clearly defined boundaries.
2. **Separation of Concerns:** UI, business logic, validation, data access, and infrastructure must remain separated.
3. **Server-First:** Prefer Server Components and server-side execution.
4. **Performance:** Minimize JavaScript shipped to browsers.
5. **Security:** Never trust client-side input or authorization.
6. **Reusability:** Build reusable components and utilities without creating unnecessary abstractions.
7. **Scalability:** Design modules to support increasing users, courses, and content.
8. **Maintainability:** Code must be understandable, predictable, and easy to extend.
9. **Type Safety:** Avoid `any`, unsafe casts, and unvalidated external data.
10. **Consistency:** Follow established conventions across all modules.
11. **Data Integrity:** Preserve relationships and historical records.
12. **Migration Safety:** Existing user and LMS data must not be lost during migration.
13. **Accessibility:** Follow accessible interaction and semantic HTML practices.
14. **Agent Collaboration:** Multiple developers or AI agents must be able to work on separate modules safely.

# **2. High-Level System Architecture**

## **2.1 Architecture Style**

The application will use a **Modular Monolithic Architecture**.

The entire application will initially live in one Next.js codebase. However, its internal modules will be separated by business domain.

This approach provides:

- One deployment pipeline.
- Shared authentication and authorization.
- Centralized database access.
- Strongly defined module boundaries.
- Less operational complexity.
- Easier development and maintenance.
- A path to extract independent services in the future if genuinely required.

Microservices are not required for the initial implementation.

## **2.2 Logical Architecture**

The system will be divided into the following layers:

```
┌──────────────────────────────────────────────────────┐
│                    PRESENTATION                       │
│                                                      │
│  Public Website │ Student Portal │ Instructor Portal │
│                 │ Admin / CMS                        │
└──────────────────────────┬───────────────────────────┘
                           │
                           ▼
┌──────────────────────────────────────────────────────┐
│                  APPLICATION LAYER                    │
│                                                      │
│  Server Actions │ Application Services │ Workflows   │
│                                                      │
│  Authentication │ Authorization │ Validation         │
└──────────────────────────┬───────────────────────────┘
                           │
                           ▼
┌──────────────────────────────────────────────────────┐
│                    DOMAIN LAYER                       │
│                                                      │
│  Users │ Courses │ Enrollments │ Lessons │ Assessments│
│  CMS │ Payments │ Certificates │ Notifications        │
│  Reporting │ Learning Progress │ Administration       │
└──────────────────────────┬───────────────────────────┘
                           │
                           ▼
┌──────────────────────────────────────────────────────┐
│                INFRASTRUCTURE LAYER                   │
│                                                      │
│  Drizzle ORM │ PostgreSQL │ File Storage              │
│  Email Provider │ Payment Provider │ External Services │
└──────────────────────────────────────────────────────┘
```

## **2.3 Application Interfaces**

The platform will expose four primary application experiences.

### **A. Public Website**

Responsible for:

- Homepage.
- About and company information.
- Courses and course categories.
- Course details.
- Instructor profiles.
- Blogs and educational resources.
- Contact pages.
- Admissions and enrollment information.
- Public search.
- SEO metadata and structured data.

### **B. Student Portal**

Responsible for:

- Student dashboard.
- Enrolled courses.
- Course learning interface.
- Video lessons.
- Learning materials.
- Learning progress.
- Quizzes and assessments.
- Examination history.
- Certificates.
- Notifications.
- Student profile and account settings.
- Orders and payment history.

### **C. Instructor Portal**

Responsible for:

- Instructor dashboard.
- Assigned courses.
- Course content management.
- Lesson management.
- Learning material uploads.
- Student progress monitoring.
- Assessment management.
- Student performance insights.
- Instructor profile and settings.

### **D. Admin Dashboard / CMS**

Responsible for:

- Administrative overview.
- User management.
- Student management.
- Instructor management.
- Course management.
- Curriculum management.
- Content management.
- Website page management.
- Blog management.
- Media management.
- Enrollment management.
- Assessment management.
- Certificates.
- Orders and payments.
- Reports and analytics.
- System configuration.
- Roles and permissions.
- Audit logs.

All four interfaces must use shared domain logic and common infrastructure rather than implementing duplicate business rules.

# **3. Technology Architecture**

## **3.1 Next.js Application**

Use the Next.js App Router as the main application framework.

The application must use:

- Server Components by default.
- Client Components only where browser interaction is required.
- Server Actions for secure data mutations.
- Server-side data fetching where appropriate.
- Route Groups to organize application areas.
- Layouts for shared interface structures.
- Loading and error boundaries.
- Metadata API for SEO.
- Next.js image and font optimization.

Do not turn entire application sections into Client Components merely to simplify implementation.

## **3.2 TypeScript**

TypeScript must be enabled in strict mode.

Requirements:

- No `any`.
- No unnecessary type assertions.
- No duplicated domain types.
- No unvalidated external data.
- Explicit return types for important business functions.
- Shared types must have clear ownership.
- Database types should be inferred from Drizzle schemas where appropriate.

Type definitions must remain close to their respective domains.

## **3.3 Database and ORM**

Use PostgreSQL as the primary relational database.

Use Drizzle ORM for:

- Database schema definitions.
- Queries.
- Insertions and updates.
- Relationships.
- Transactions.
- Database migrations.
- Type inference.

Database requirements:

- Proper foreign keys.
- Appropriate indexes.
- Unique constraints.
- Not-null constraints.
- Check constraints where useful.
- Referential integrity.
- Transactional operations for critical workflows.
- Consistent timestamp handling.
- Soft deletion only where business requirements justify it.

Never implement database access directly inside UI components.

## **3.4 Validation**

Use Zod for validation.

Validation must occur at application boundaries, including:

- Form submissions.
- Server Action inputs.
- Authentication inputs.
- File upload metadata.
- Administrative operations.
- External service responses.
- Imported migration data.

Client-side validation improves usability but never replaces server-side validation.

## **3.5 Forms**

Use React Hook Form with Zod where complex forms justify it.

Forms must provide:

- Clear validation messages.
- Field-level errors.
- Submission states.
- Loading indicators.
- Disabled states during critical submissions.
- Accessible labels.
- Server-side validation.
- Consistent form components.

Simple forms may use simpler native form handling when appropriate.

## **3.6 UI and Styling**

Use Tailwind CSS and shadcn/ui.

Establish a centralized design system containing:

- Color tokens.
- Typography.
- Spacing.
- Border radius.
- Shadows.
- Breakpoints.
- Layout containers.
- Button variants.
- Input styles.
- Card variants.
- Dialog and modal conventions.
- Navigation patterns.

Do not implement inconsistent styling independently in every feature.

Use third-party component libraries only when they provide meaningful value and are compatible with the design system.

Animations must not compromise usability, accessibility, or performance.

# **4. Project Directory Architecture**

The codebase must be organized by application area and business feature.

The following structure is the architectural target. It may be adjusted to match verified Next.js conventions, but the separation of responsibilities must remain intact.

```
lets-uncover/
│
├── public/
│   ├── images/
│   ├── icons/
│   ├── logos/
│   ├── fonts/
│   └── media/
│
├── src/
│   │
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── about/
│   │   │   ├── courses/
│   │   │   ├── instructors/
│   │   │   ├── blogs/
│   │   │   ├── contact/
│   │   │   └── layout.tsx
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── forgot-password/
│   │   │   ├── reset-password/
│   │   │   └── layout.tsx
│   │   │
│   │   ├── (student)/
│   │   │   ├── student/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── courses/
│   │   │   │   ├── learning/
│   │   │   │   ├── assessments/
│   │   │   │   ├── certificates/
│   │   │   │   ├── notifications/
│   │   │   │   └── settings/
│   │   │   └── layout.tsx
│   │   │
│   │   ├── (instructor)/
│   │   │   ├── instructor/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── courses/
│   │   │   │   ├── lessons/
│   │   │   │   ├── students/
│   │   │   │   ├── assessments/
│   │   │   │   └── settings/
│   │   │   └── layout.tsx
│   │   │
│   │   ├── (admin)/
│   │   │   ├── admin/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── users/
│   │   │   │   ├── students/
│   │   │   │   ├── instructors/
│   │   │   │   ├── courses/
│   │   │   │   ├── enrollments/
│   │   │   │   ├── content/
│   │   │   │   ├── blogs/
│   │   │   │   ├── media/
│   │   │   │   ├── assessments/
│   │   │   │   ├── certificates/
│   │   │   │   ├── orders/
│   │   │   │   ├── payments/
│   │   │   │   ├── reports/
│   │   │   │   ├── roles/
│   │   │   │   ├── settings/
│   │   │   │   └── audit-logs/
│   │   │   └── layout.tsx
│   │   │
│   │   ├── api/
│   │   │   └── health/
│   │   │
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   └── loading.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── shared/
│   │   ├── layouts/
│   │   ├── navigation/
│   │   ├── forms/
│   │   └── providers/
│   │
│   ├── features/
│   │   ├── authentication/
│   │   ├── users/
│   │   ├── students/
│   │   ├── instructors/
│   │   ├── courses/
│   │   ├── categories/
│   │   ├── curriculum/
│   │   ├── lessons/
│   │   ├── enrollments/
│   │   ├── learning-progress/
│   │   ├── assessments/
│   │   ├── quizzes/
│   │   ├── certificates/
│   │   ├── cms/
│   │   ├── blogs/
│   │   ├── media/
│   │   ├── commerce/
│   │   ├── payments/
│   │   ├── notifications/
│   │   ├── reporting/
│   │   ├── roles/
│   │   └── audit-logs/
│   │
│   ├── db/
│   │   ├── index.ts
│   │   ├── client.ts
│   │   ├── schema/
│   │   ├── migrations/
│   │   └── seed/
│   │
│   ├── lib/
│   │   ├── auth/
│   │   ├── permissions/
│   │   ├── security/
│   │   ├── validation/
│   │   ├── storage/
│   │   ├── email/
│   │   ├── payments/
│   │   ├── cache/
│   │   ├── errors/
│   │   └── utils/
│   │
│   ├── hooks/
│   │
│   ├── config/
│   │
│   ├── types/
│   │
│   └── proxy.ts
│
├── scripts/
│   ├── migration/
│   ├── database/
│   └── maintenance/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── docs/
│   ├── migration/
│   ├── architecture/
│   └── decisions/
│
├── .env.example
├── .gitignore
├── components.json
├── drizzle.config.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
├── SRS.md
├── DESIGN.md
├── ARCHITECTURE.md
└── README.md
```

## **4.1 Directory Responsibilities**

### `app/`

Contains Next.js routes, layouts, loading states, error boundaries, and route-level composition.

It must not become the location for all business logic.

### `components/`

Contains reusable presentation components.

Examples:

- Buttons.
- Dialogs.
- Tables.
- Data displays.
- Navigation.
- Page layouts.
- Shared form elements.

Feature-specific components should remain inside their corresponding feature module.

### `features/`

Contains business-domain modules.

Each module owns its UI components, business logic, validation, types, and data-access operations.

### `db/`

Contains Drizzle configuration, schema definitions, database client setup, migrations, and seed data.

### `lib/`

Contains cross-cutting infrastructure and shared utilities.

Examples:

- Authentication helpers.
- Permission checking.
- File storage integrations.
- Email services.
- Security utilities.
- Error handling.

### `hooks/`

Contains reusable client-side React hooks.

Do not place server-side database or business logic inside React hooks.

### `types/`

Contains genuinely shared types that do not belong to one particular feature.

Avoid creating a huge global types directory containing unrelated domain types.

# **5. Feature Module Architecture**

Every business feature must have a predictable internal structure.

Example:

```
features/
└── courses/
    │
    ├── components/
    │   ├── course-card.tsx
    │   ├── course-table.tsx
    │   ├── course-form.tsx
    │   ├── course-header.tsx
    │   └── course-filters.tsx
    │
    ├── actions/
    │   ├── create-course.ts
    │   ├── update-course.ts
    │   ├── delete-course.ts
    │   └── publish-course.ts
    │
    ├── services/
    │   ├── course.service.ts
    │   └── course-publishing.service.ts
    │
    ├── queries/
    │   ├── get-course.ts
    │   ├── get-courses.ts
    │   └── get-course-details.ts
    │
    ├── schemas/
    │   └── course.schema.ts
    │
    ├── types/
    │   └── course.types.ts
    │
    ├── constants/
    │   └── course.constants.ts
    │
    └── index.ts
```

Not every feature requires every directory. Only create files and folders when they serve a real purpose.

## **5.1 Component Responsibilities**

Components must focus on presentation and interaction.

They must not:

- Directly execute database queries.
- Contain complex business rules.
- Implement authorization logic independently.
- Duplicate validation rules.
- Contain large amounts of unrelated functionality.

## **5.2 Action Responsibilities**

Server Actions handle mutations initiated by the application.

Examples:

- Create a course.
- Update a lesson.
- Enroll a student.
- Submit an assessment.
- Update learning progress.
- Publish a blog post.

Server Actions must:

1. Authenticate the current user.
2. Validate input.
3. Verify permissions.
4. Execute the relevant application or domain service.
5. Handle expected errors.
6. Return a consistent result.
7. Trigger appropriate cache invalidation or revalidation.

Never treat a hidden button or protected route as authorization.

## **5.3 Service Responsibilities**

Services contain reusable business operations and workflows.

Examples:

- Course publishing workflow.
- Enrollment processing.
- Assessment evaluation.
- Certificate generation.
- Payment verification.
- Learning progress calculation.

Services must not depend on React components or browser-specific APIs.

## **5.4 Query Responsibilities**

Queries are responsible for reading application data.

Examples:

- Get published courses.
- Get student dashboard information.
- Get instructor assignments.
- Get course curriculum.
- Get assessment history.

Queries must enforce the appropriate access boundaries.

## **5.5 Schema Responsibilities**

Zod schemas define validated input contracts.

They should be reused where appropriate across:

- Forms.
- Server Actions.
- Services.
- Data-import workflows.

Database schemas and Zod validation schemas serve different purposes and must not be treated as interchangeable.

# **6. Application Data Flow**

## **6.1 Read Operations**

Preferred data flow:

```
User Request
     │
     ▼
Next.js Page / Server Component
     │
     ▼
Feature Query
     │
     ▼
Application / Domain Service (if required)
     │
     ▼
Drizzle ORM
     │
     ▼
PostgreSQL
     │
     ▼
Typed Data
     │
     ▼
Server Component Rendering
     │
     ▼
Browser
```

Server Components should fetch the data they need through server-side query functions.

Do not create unnecessary internal API routes simply to fetch data from the same application.

## **6.2 Write Operations**

Preferred mutation flow:

```
User Interaction
     │
     ▼
Client Form / Server Form
     │
     ▼
Server Action
     │
     ▼
Authentication
     │
     ▼
Input Validation
     │
     ▼
Permission Verification
     │
     ▼
Application / Domain Service
     │
     ▼
Database Operation
     │
     ▼
PostgreSQL
     │
     ▼
Result / Error
     │
     ▼
Cache Revalidation
     │
     ▼
Updated UI
```

## **6.3 Server Actions**

Server Actions are the preferred application mutation mechanism.

They are not a replacement for security controls.

Every Server Action must assume that it can be invoked by an unauthorized or malicious caller.

Server Actions should be:

- Small and focused.
- Properly validated.
- Explicitly authorized.
- Consistent in error handling.
- Independent of presentation-specific assumptions.

Avoid implementing the entire business workflow inside a single Server Action.

Server Actions use network communication internally. The architectural preference is to avoid maintaining a separate public REST API for internal application workflows, not to claim that network requests do not exist.

## **6.4 API Routes**

API routes should be created only when a genuine HTTP interface is needed.

Potential legitimate use cases:

- Payment provider webhooks.
- External service callbacks.
- Health checks.
- Third-party integrations.
- Public or partner-facing APIs, if required later.

Do not create duplicate API endpoints for ordinary internal application operations.

# **7. Authentication and Authorization Architecture**

## **7.1 Authentication**

Authentication must be handled server-side.

The architecture must support:

- Student accounts.
- Instructor accounts.
- Administrator accounts.
- Login and logout.
- Password recovery.
- Password changes.
- Session management.
- Email verification where required.
- Account activation and deactivation.
- Existing WordPress account migration.

The authentication implementation must use a maintained, secure authentication solution rather than a custom password/session implementation without a strong justification.

## **7.2 Session Security**

Sessions must:

- Be validated on the server.
- Use secure cookie settings in production.
- Use `HttpOnly` cookies where appropriate.
- Use `Secure` cookies over HTTPS.
- Apply an appropriate `SameSite` policy.
- Support expiration and revocation.
- Avoid storing sensitive authentication data in local storage.
- Be invalidated when required after account or security changes.

## **7.3 Authorization**

Use Role-Based Access Control (RBAC).

Initial role categories:

- Super Admin.
- Admin.
- Instructor.
- Student.

The final role and permission model must be confirmed against actual business requirements and existing WordPress capabilities.

Permissions should be granular enough to support different administrative responsibilities.

Examples:

- `users.read`
- `users.create`
- `users.update`
- `users.delete`
- `courses.create`
- `courses.update`
- `courses.publish`
- `enrollments.manage`
- `assessments.manage`
- `payments.read`
- `settings.manage`

## **7.4 Permission Enforcement**

Authorization must be checked at the server-side operation level.

Examples:

- Students may access only their own protected learning records.
- Instructors may manage only authorized courses and assigned students.
- Administrators may access only the administrative capabilities assigned to their roles.
- Super Admin permissions must be protected from ordinary administrative modification.

A user interface permission check is for presentation only. It must never be considered a security boundary.

## **7.5 Ownership and Access Rules**

The application must distinguish between:

- Authentication: Who is the user?
- Authorization: What can the user do?
- Ownership: Which records belong to the user?
- Scope: Which resources are accessible within their assigned responsibilities?

These checks must be enforced in queries and mutation services.

# **8. Database Architecture**

## **8.1 Database Design Principles**

Use a normalized relational data model where appropriate.

The database must maintain:

- Referential integrity.
- Clear ownership relationships.
- Unique business identifiers where required.
- Appropriate constraints.
- Transactional consistency.
- Auditability for important operations.
- Efficient query patterns.

Avoid:

- Unnecessary duplication.
- Unstructured JSON as a replacement for relational data.
- Excessive joins caused by poor schema design.
- Unindexed foreign keys and frequently filtered columns.
- Destructive updates to important historical records.

JSON/JSONB columns may be used for genuinely flexible data structures, not as a shortcut for poor schema design.

## **8.2 Initial Domain Boundaries**

The database schema should be organized around the following domains.

| Domain         | Main Responsibilities                |
| -------------- | ------------------------------------ |
| Identity       | Accounts, authentication, sessions   |
| Access Control | Roles, permissions, assignments      |
| Student        | Student profiles and records         |
| Instructor     | Instructor profiles and assignments  |
| Courses        | Courses and course metadata          |
| Curriculum     | Sections, modules, lessons           |
| Enrollment     | Student-course relationships         |
| Learning       | Progress and completion              |
| Assessments    | Quizzes, exams, questions            |
| Submissions    | Attempts, answers, scores            |
| Certificates   | Issuance and verification            |
| CMS            | Pages, menus, site content           |
| Blog           | Articles, categories, authors        |
| Media          | Files and media metadata             |
| Commerce       | Products, orders, order items        |
| Payments       | Payment records and transactions     |
| Notifications  | User notifications and delivery      |
| Reporting      | Aggregated reporting data            |
| Audit          | Administrative and security activity |

This is a domain-level organization, not a final database schema. Exact tables and relationships must be derived from the SRS and verified business workflows.

## **8.3 Database Migrations**

Use Drizzle Kit for database migration management.

Rules:

- Every schema change must have a migration.
- Never rely on manually changing production tables.
- Review generated migration files.
- Test migrations against a development database.
- Preserve production data.
- Back up before risky migrations.
- Document destructive schema changes.
- Keep migration history version-controlled.

## **8.4 Transactions**

Use database transactions for workflows that require multiple related operations to succeed or fail together.

Examples:

- Creating an order and its order items.
- Processing an enrollment and its related records.
- Recording an assessment attempt and its answers.
- Issuing a certificate and recording its issuance history.
- Processing payment-related state transitions.

External payment or email operations must not be assumed to participate in PostgreSQL transactions. Use explicit workflow states and reliable retry mechanisms where needed.

# **9. CMS Architecture**

The CMS must be a first-class application module, not a collection of unrelated admin forms.

## **9.1 CMS Responsibilities**

The CMS should support:

- Website pages.
- Page sections and content blocks.
- Navigation menus.
- Homepage content.
- Course landing page content.
- Blog articles.
- Blog categories.
- SEO metadata.
- Media library.
- Publishing workflows.
- Draft and published states.
- Content scheduling where required.
- Revision history where required.

## **9.2 Content Management Model**

Keep content data separate from presentation.

CMS records should describe the content, while frontend components determine how that content is rendered.

For example:

```
CMS Page
   │
   ├── Title
   ├── Slug
   ├── SEO Metadata
   ├── Publishing Status
   │
   └── Page Sections
          │
          ├── Hero Section
          ├── Feature Section
          ├── Course Section
          ├── Testimonial Section
          └── CTA Section
```

The exact content block types and editor capabilities must be finalized from the SRS and business requirements.

## **9.3 CMS Security**

Only authorized roles may:

- Create pages.
- Edit content.
- Publish content.
- Delete content.
- Manage media.
- Change SEO settings.
- Manage navigation.

Content must be sanitized appropriately before rendering.

# **10. LMS Architecture**

## **10.1 Course Management**

Courses should be managed independently from their public presentation.

A course may contain:

```
Course
  │
  ├── Course Information
  │
  ├── Curriculum
  │     │
  │     ├── Section
  │     │     │
  │     │     ├── Lesson
  │     │     ├── Lesson
  │     │     └── Lesson
  │     │
  │     └── Section
  │
  ├── Instructor Assignments
  │
  ├── Enrollment Rules
  │
  └── Assessment Configuration
```

The data model must support future changes without requiring a redesign of the entire course system.

## **10.2 Enrollment**

Enrollment must be a separate domain from course creation.

It should support:

- Student-course relationships.
- Enrollment status.
- Enrollment date.
- Access restrictions.
- Enrollment source.
- Administrative enrollment.
- Historical enrollment records.

Do not assume every enrollment is paid. Free, manually assigned, and other business-approved enrollment types may exist.

## **10.3 Learning Progress**

Learning progress must be stored independently of the UI.

It should support:

- Lesson completion.
- Course completion.
- Progress percentage.
- Last accessed lesson.
- Learning activity history.
- Completion timestamps.

Progress calculations must be consistent across student dashboards, instructor reports, and administrative reports.

## **10.4 Assessments**

Assessments should support independently managed:

- Assessment definitions.
- Questions.
- Question options.
- Assessment rules.
- Attempts.
- Submitted answers.
- Scoring.
- Results.

Question and attempt history must be preserved where required.

Changes to a live assessment must not silently corrupt historical attempts.

## **10.5 Certificates**

Certificates should be generated through a dedicated service.

The system should support:

- Certificate eligibility checks.
- Certificate issuance.
- Unique verification identifiers.
- Issuance timestamps.
- Verification pages.
- Revocation or invalidation where policy requires it.

A certificate must not be issued simply because the client reports that a course is complete.

Eligibility must be verified on the server.

# **11. File and Media Storage Architecture**

## **11.1 Storage Abstraction**

File storage must be independent of the business modules.

Use a centralized storage abstraction so that the underlying provider can be changed without rewriting course, lesson, CMS, and profile functionality.

Potential file categories:

- Profile images.
- Course thumbnails.
- Instructor images.
- Lesson attachments.
- PDFs.
- Documents.
- Marketing images.
- Video content.
- Certificates.

## **11.2 Storage Strategy**

Do not store large uploaded files directly inside PostgreSQL.

Store file metadata in PostgreSQL and the actual file in appropriate object or media storage.

The storage provider must be selected based on:

- Cost.
- Bandwidth.
- Storage limits.
- Video delivery.
- Access control.
- CDN support.
- Upload reliability.
- Long-term scalability.

Video hosting must be evaluated separately from ordinary image and document storage.

## **11.3 File Security**

Implement:

- File type validation.
- File size limits.
- MIME type verification.
- Secure upload authorization.
- Private file access where required.
- Signed URLs where appropriate.
- Safe filename handling.
- Malware scanning where practical and required.
- Storage ownership verification.

Never trust a filename extension alone.

# **12. Payment and Commerce Architecture**

Commerce must remain separate from course and enrollment logic.

## **12.1 Commerce Responsibilities**

The system may support:

- Course products.
- Orders.
- Order items.
- Discounts.
- Coupons.
- Payment records.
- Payment status.
- Refund records.
- Enrollment after successful payment.

The final payment providers and business rules must be confirmed before implementation.

## **12.2 Payment Workflow**

A payment workflow should follow this general structure:

```
Student
   │
   ▼
Order Creation
   │
   ▼
Payment Initiation
   │
   ▼
Payment Provider
   │
   ▼
Verified Payment Notification
   │
   ▼
Server-Side Verification
   │
   ▼
Payment Status Update
   │
   ▼
Enrollment Workflow
   │
   ▼
Student Course Access
```

Important requirements:

- Never trust payment success reported by the browser.
- Verify provider callbacks or webhooks.
- Validate transaction identifiers.
- Prevent duplicate processing.
- Use idempotency where supported.
- Maintain payment history.
- Keep order and payment statuses separate.
- Do not grant paid course access before verified payment or another authorized enrollment decision.

The exact implementation depends on the selected payment provider.

# **13. Notifications and Email Architecture**

Notifications must be handled through a centralized module.

Potential notification channels:

- In-app notifications.
- Email.
- Other channels if required later.

Notification events may include:

- Account registration.
- Password recovery.
- Enrollment confirmation.
- Course updates.
- Assessment results.
- Certificate issuance.
- Payment updates.
- Administrative announcements.

The notification system must separate:

1. Event generation.
2. Notification content.
3. Delivery provider.
4. Delivery status.
5. Retry and failure handling.

Do not send email directly from unrelated UI components.

Critical workflows must not silently fail merely because an email provider is temporarily unavailable.

# **14. Frontend Rendering Architecture**

## **14.1 Server Components First**

The default rendering strategy is Server Components.

Use Server Components for:

- Public pages.
- Course listings.
- Course details.
- Dashboard data.
- Administrative tables where interaction is not required.
- CMS content rendering.
- SEO-sensitive content.

## **14.2 Client Components**

Use Client Components only for features that genuinely need browser-side interaction.

Examples:

- Interactive forms.
- Dropdown menus.
- Dialogs.
- Rich text editors.
- Video player controls.
- Complex filters.
- Drag-and-drop interfaces.
- Interactive charts.
- Client-side stateful widgets.

Keep Client Component boundaries as small as practical.

## **14.3 Rendering Strategy**

Use the appropriate rendering approach for each page.

| Page Type            | Preferred Strategy                                |
| -------------------- | ------------------------------------------------- |
| Homepage             | Server-rendered                                   |
| About page           | Server-rendered                                   |
| Course listing       | Server-rendered with appropriate caching          |
| Course details       | Server-rendered                                   |
| Blog articles        | Server-rendered                                   |
| Student dashboard    | Authenticated server-rendered                     |
| Learning interface   | Server-rendered shell with interactive components |
| Instructor dashboard | Authenticated server-rendered                     |
| Admin dashboard      | Authenticated server-rendered                     |
| Rich editors         | Client-rendered interactive components            |

Do not force every page into static generation or every page into dynamic rendering.

Choose based on data freshness, authorization, and user experience.

# **15. State Management Architecture**

State should be managed at the smallest appropriate scope.

## **15.1 Local State**

Use React state for:

- Modal visibility.
- Tabs.
- Dropdowns.
- Local filters.
- Temporary form state.
- Interactive controls.

## **15.2 Shared UI State**

Use Context only when multiple components genuinely need the same client-side state.

Examples:

- Theme.
- Application-wide UI preferences.
- Navigation state.

Avoid putting all application data into global React Context.

## **15.3 Server Data**

Prefer server-side fetching for server-rendered application data.

Use TanStack Query when client-side server-state capabilities are genuinely necessary, such as:

- Complex client-side refetching.
- Polling.
- Optimistic updates.
- Infinite queries.
- Interactive data synchronization.

Avoid maintaining duplicate copies of server data without a clear reason.

# **16. Performance Architecture**

Performance is a mandatory architectural requirement.

## **16.1 JavaScript Optimization**

- Prefer Server Components.
- Minimize Client Components.
- Avoid unnecessary global providers.
- Avoid unnecessary client-side state libraries.
- Lazy-load expensive features.
- Split large interactive components.
- Avoid oversized dependencies.
- Remove unused packages.
- Monitor bundle size.

## **16.2 Image Optimization**

- Use Next.js Image where appropriate.
- Prefer optimized image formats.
- Define image dimensions.
- Use responsive image sizing.
- Avoid unnecessarily large images.
- Use lazy loading for below-the-fold images.
- Prioritize the main hero image when appropriate.
- Use locally downloaded and properly licensed assets where required.

## **16.3 Font Optimization**

Use optimized font loading.

Avoid excessive font families and unnecessary weights.

## **16.4 Database Performance**

- Index frequently queried columns.
- Avoid N+1 queries.
- Select only required columns.
- Paginate large result sets.
- Use database transactions appropriately.
- Review expensive reporting queries.
- Use aggregation at the database level where practical.

## **16.5 Caching**

Use Next.js caching and revalidation intentionally.

Public content may be cached when appropriate.

Private user-specific data must not be shared through improperly configured caches.

Any cache invalidation must be tied to the relevant mutation and data ownership rules.

## **16.6 Performance Targets**

The team should aim for:

- Strong Core Web Vitals.
- Fast initial rendering.
- Low JavaScript payloads.
- Minimal layout shifts.
- Responsive interactions.
- Efficient mobile performance.

Targets should be measured using real builds and representative devices rather than assumed from development mode.

# **17. Security Architecture**

Security must be implemented across every layer.

## **17.1 Input Security**

- Validate all external input.
- Sanitize user-generated content where required.
- Prevent SQL injection through safe ORM usage.
- Protect against XSS.
- Protect against CSRF where applicable.
- Avoid unsafe HTML rendering.
- Validate uploaded files.

## **17.2 Authentication Security**

- Secure password hashing.
- Secure session handling.
- Account recovery protection.
- Login abuse protection.
- Rate limiting where appropriate.
- Session expiration.
- Secure logout and revocation.

## **17.3 Authorization Security**

- Server-side role checks.
- Resource ownership checks.
- Administrative permission checks.
- Protected file access.
- Protected Server Actions.
- No trust in client-provided role information.

## **17.4 Environment Security**

- Never commit secrets.
- Use environment variables.
- Maintain `.env.example`.
- Validate required environment variables at startup.
- Keep production credentials separate.
- Rotate compromised credentials.
- Restrict access to sensitive integrations.

## **17.5 Administrative Security**

Important administrative operations should be auditable.

Examples:

- User role changes.
- Course publishing.
- Payment adjustments.
- Enrollment modifications.
- Certificate revocation.
- Content deletion.
- Permission changes.

# **18. WordPress Migration Architecture**

Migration is a critical part of this project.

The existing WordPress platform contains user accounts and potentially important LMS-related records that must be preserved.

The migration must be treated as a dedicated engineering workflow rather than a one-time manual database copy.

## **18.1 Migration Objectives**

Preserve all relevant existing data, including:

- User accounts.
- User profile information.
- User roles.
- User metadata.
- Course records.
- Course categories.
- Course content.
- Lessons.
- Enrollments.
- Learning progress.
- Quiz questions.
- Quiz attempts.
- Assessment results.
- Certificates.
- Orders.
- Payment history.
- Media references.
- Relevant CMS content.

The actual list must be confirmed by inspecting the current WordPress installation and identifying its LMS plugins, extensions, custom tables, and integrations.

## **18.2 Source System Discovery**

Before migration, inspect:

- WordPress version.
- PHP version.
- MySQL/MariaDB version.
- Installed plugins.
- Active LMS plugin.
- LMS plugin version.
- Custom plugins.
- Custom themes.
- Database schema.
- Custom database tables.
- User metadata.
- Media storage.
- Payment integrations.
- Existing user roles and capabilities.
- Custom workflows.

Do not assume that all LMS data is stored in standard WordPress tables.

## **18.3 Migration Pipeline**

```
Existing WordPress Platform
          │
          ▼
Database and Plugin Discovery
          │
          ▼
Source Data Backup
          │
          ▼
Data Extraction
          │
          ▼
Data Mapping
          │
          ▼
Data Transformation
          │
          ▼
Validation
          │
          ▼
PostgreSQL Import
          │
          ▼
Relationship Verification
          │
          ▼
Application-Level Verification
          │
          ▼
Migration Acceptance
```

## **18.4 Data Mapping**

Create explicit source-to-target mappings.

Example:

| WordPress Source                     | New Application               |
| ------------------------------------ | ----------------------------- |
| `wp_users`                           | User accounts                 |
| `wp_usermeta`                        | User profiles and metadata    |
| LMS plugin course tables             | Courses                       |
| LMS lesson records                   | Lessons                       |
| LMS enrollment records               | Enrollments                   |
| LMS progress records                 | Learning progress             |
| LMS quiz records                     | Assessments                   |
| LMS attempt records                  | Assessment attempts           |
| LMS certificate records              | Certificates                  |
| WooCommerce orders, if used          | Orders                        |
| WooCommerce payment records, if used | Payment records               |
| WordPress posts                      | CMS content, where applicable |
| WordPress attachments                | Media metadata                |

These are examples, not guaranteed source mappings. Actual mappings must be established from the discovered database schema and plugin documentation.

## **18.5 Password Migration**

Password migration requires special attention.

Do not assume WordPress password hashes can be imported and authenticated directly by the new authentication system.

The implementation must:

1. Inspect the existing password hashing method.
2. Verify compatibility with the chosen authentication implementation.
3. Preserve existing passwords only if secure compatibility is established.
4. Otherwise, implement a secure password-reset or migration flow.
5. Never store plaintext passwords.
6. Never expose password hashes through application responses or logs.

## **18.6 Migration Validation**

Migration must include:

- Source and destination record counts.
- User identity verification.
- Duplicate detection.
- Relationship integrity checks.
- Course enrollment verification.
- Learning progress verification.
- Assessment history verification.
- Certificate verification.
- Order and payment history verification.
- Media reference verification.

Migration is not complete merely because records were inserted into PostgreSQL.

## **18.7 Migration Safety**

Before production cutover:

- Create complete source backups.
- Perform test migrations.
- Record source and destination counts.
- Validate critical records.
- Perform a final synchronization strategy.
- Define a rollback plan.
- Restrict old-system writes during final cutover where necessary.
- Verify the new system before decommissioning the old system.

The old WordPress platform must not be deleted until migration acceptance and backup requirements are satisfied.

# **19. Mock Data Architecture — Current Phase**

The current implementation phase is frontend-first.

The database and backend business workflows will be implemented later.

Therefore, all frontend screens must use centralized, realistic mock data.

## **19.1 Mock Data Objectives**

Mock data must:

- Look realistic.
- Represent actual business scenarios.
- Cover all application roles.
- Support dashboards and tables.
- Include meaningful relationships.
- Support empty, loading, success, and error states.
- Avoid repetitive placeholder content.
- Be consistent across application screens.

## **19.2 Mock Data Organization**

Mock data should live close to its feature or in a clearly organized centralized data layer.

Example:

```
features/
└── courses/
    └── mocks/
        ├── courses.mock.ts
        ├── course-categories.mock.ts
        ├── course-details.mock.ts
        └── course-instructors.mock.ts
```

## **19.3 Mock Data Rules**

- Do not hardcode large datasets inside components.
- Do not generate inconsistent records independently across pages.
- Reuse shared mock entities.
- Use stable identifiers.
- Maintain realistic relationships.
- Clearly distinguish mock data from production data.
- Keep mock data easy to replace with real queries later.

## **19.4 Data Access Abstraction**

Components should not depend directly on mock arrays.

Use feature-level query functions or repositories so that the data source can later be replaced with PostgreSQL-backed queries without rewriting the UI.

The frontend phase must not introduce fake backend functionality that is presented as real production persistence.

# **20. Development Collaboration Architecture**

The project may be developed by multiple developers or AI agents working in parallel.

The architecture must support independent development without creating integration conflicts.

## **20.1 Module Ownership**

Each developer or agent should own a clearly defined module or application area.

Example:

| Workstream        | Ownership                                  |
| ----------------- | ------------------------------------------ |
| Public Website    | Public pages and shared marketing sections |
| Student Portal    | Student-facing application                 |
| Instructor Portal | Instructor-facing application              |
| Admin/CMS         | Administrative and content management UI   |
| Design System     | Shared components and styling              |
| Data Architecture | Centralized mock data and domain types     |
| Quality Assurance | Testing, accessibility, performance        |

## **20.2 Collaboration Rules**

- Establish shared design tokens first.
- Establish folder conventions first.
- Establish shared component contracts first.
- Define domain types before parallel implementation.
- Avoid multiple agents editing the same shared files.
- Keep feature-specific changes within feature boundaries.
- Review shared dependencies before integration.
- Integrate frequently.
- Run lint and type checks after integration.

## **20.3 Shared Component Ownership**

Shared components should have a clear owner.

Feature developers may request changes to shared components but should not independently create competing global implementations.

## **20.4 Integration Requirements**

Before merging a module:

- TypeScript must pass.
- ESLint must pass.
- Imports must follow conventions.
- No unnecessary dependencies may be introduced.
- No duplicate shared components may be added.
- Responsive behavior must be verified.
- Accessibility must be checked.
- Existing features must remain functional.

# **21. Code Quality and Engineering Standards**

## **21.1 TypeScript Standards**

- Strict mode enabled.
- No `any`.
- Avoid unnecessary type assertions.
- Avoid duplicated types.
- Use inferred database types where appropriate.
- Validate unknown external data.
- Keep interfaces and schemas maintainable.

## **21.2 ESLint**

ESLint is the required linting tool.

Use a consistent configuration for:

- TypeScript.
- React.
- Next.js.
- Hooks.
- Accessibility where practical.
- Import consistency.
- Unused variables.
- Code quality.

Biome must not replace ESLint in this project.

## **21.3 SonarQube**

Use SonarQube or an equivalent configured static analysis workflow to detect:

- Code smells.
- Bugs.
- Security issues.
- Duplicated code.
- Excessive complexity.
- Maintainability issues.

## **21.4 Code Organization**

- Keep components small and focused.
- Extract complex business logic into services.
- Avoid giant files.
- Avoid deeply nested conditional rendering.
- Avoid circular dependencies.
- Avoid unnecessary abstractions.
- Use consistent naming conventions.
- Keep imports organized.

## **21.5 Error Handling**

Use a consistent error-handling approach.

Distinguish:

- Validation errors.
- Authentication errors.
- Authorization errors.
- Not-found errors.
- Conflict errors.
- External provider errors.
- Database errors.
- Unexpected internal errors.

Never expose raw database errors, secrets, stack traces, or sensitive implementation details to users.

# **22. Testing Architecture**

Testing must be integrated into development rather than postponed until the end.

## **22.1 Unit Tests**

Test isolated functions and business rules.

Examples:

- Validation schemas.
- Permission evaluation.
- Course progress calculations.
- Assessment scoring.
- Enrollment eligibility.
- Certificate eligibility.

## **22.2 Integration Tests**

Test interactions between modules and infrastructure.

Examples:

- Authentication with the database.
- Enrollment workflows.
- Course publishing.
- Assessment submission.
- Payment verification.
- Certificate issuance.

## **22.3 End-to-End Tests**

Test complete user workflows.

Priority scenarios:

1. Student registration and login.
2. Student enrollment.
3. Accessing course lessons.
4. Updating learning progress.
5. Completing an assessment.
6. Receiving a certificate.
7. Instructor managing a course.
8. Admin publishing a course.
9. Admin managing users.
10. Order and payment workflows where configured.

## **22.4 Migration Tests**

Migration testing must include:

- Import validation.
- Duplicate detection.
- Relationship integrity.
- Historical record preservation.
- Password migration compatibility.
- Repeated migration behavior where required.
- Rollback verification.

# **23. Observability and Monitoring**

The production application should provide sufficient visibility into failures and system behavior.

Implement appropriate:

- Application error logging.
- Server-side error monitoring.
- Performance monitoring.
- Database health monitoring.
- Background workflow monitoring where applicable.
- Security event logging.
- Audit logs.
- Deployment health checks.

Logs must not expose:

- Passwords.
- Session tokens.
- API secrets.
- Payment credentials.
- Sensitive personal information unnecessarily.

Monitoring tools should be selected based on operational needs and cost.

# **24. Deployment Architecture**

## **24.1 Deployment Model**

Deploy the Next.js application as a production application with PostgreSQL as its primary database.

The hosting provider must support the application's actual requirements.

Evaluate:

- Next.js compatibility.
- Server-side rendering.
- Server Actions.
- PostgreSQL connectivity.
- File storage connectivity.
- Environment variables.
- Build and deployment reliability.
- Background processing requirements.
- Bandwidth and storage costs.

## **24.2 Environment Separation**

Maintain separate environments:

- Local development.
- Testing/staging.
- Production.

Each environment must have independent credentials and configuration.

## **24.3 Production Requirements**

- HTTPS enabled.
- Secure environment variables.
- Database backups.
- Error monitoring.
- Deployment health checks.
- Database migration procedure.
- Rollback strategy.
- Storage access controls.
- Appropriate caching configuration.

Never run experimental migrations directly against production without a verified backup and recovery strategy.

# **25. Scalability and Future Extensibility**

The architecture should support future additions without compromising existing modules.

Potential future capabilities:

- Multiple instructors per course.
- Live classes.
- Advanced examination systems.
- Learning analytics.
- Automated notifications.
- Discussion forums.
- Assignment submissions.
- Mobile application integration.
- Additional payment providers.
- Multiple languages.
- More advanced administrative roles.
- External partner integrations.

Do not implement speculative infrastructure prematurely.

Build clear module boundaries so that future capabilities can be added without unnecessary rewrites.

# **26. Frontend-First Implementation Constraints**

The initial development phase has a strict scope.

## **26.1 What Must Be Implemented Now**

- Complete public website UI.
- Complete student portal UI.
- Complete instructor portal UI.
- Complete admin dashboard UI.
- Complete CMS UI.
- Shared design system.
- Responsive layouts.
- Centralized mock data.
- Reusable feature components.
- Realistic page states.
- Navigation and interaction behavior.
- Form validation for frontend interactions where applicable.
- Loading, empty, error, and success UI states.

## **26.2 What Must Not Be Implemented Now**

Unless explicitly approved, do not implement:

- PostgreSQL integration.
- Drizzle database operations.
- Production authentication.
- Production authorization.
- Actual payment processing.
- Real enrollment persistence.
- Production file uploads.
- Real email delivery.
- Production Server Actions for business workflows.
- WordPress data migration execution.

These belong to the subsequent backend and integration phase.

## **26.3 Architecture Must Remain Backend-Ready**

Although the current phase uses mock data, its structure must anticipate the future backend.

Requirements:

- Keep mock data outside presentation components.
- Define stable domain types.
- Use feature-level data access functions.
- Avoid coupling UI components to mock data formats unnecessarily.
- Keep business rules separate from visual components.
- Avoid browser-only assumptions in shared domain logic.
- Do not create fake persistence that cannot be replaced cleanly.

The frontend must be functional as a UI without pretending that production backend operations already exist.

# **27. Architecture Decision Records**

Important architectural decisions must be documented in:

```
docs/decisions/
```

Each decision record should contain:

- Decision title.
- Date.
- Context.
- Problem.
- Considered alternatives.
- Selected approach.
- Reasoning.
- Consequences.
- Status.

Examples:

- Why Next.js instead of a separate backend framework.
- Why Drizzle ORM instead of Prisma.
- Why Modular Monolith instead of Microservices.
- Why Server Actions instead of internal REST endpoints.
- Selected authentication approach.
- Selected file and video storage providers.
- Selected payment providers.
- WordPress password migration strategy.

Do not silently change foundational architecture decisions.

# **28. Architectural Acceptance Criteria**

The architecture is considered correctly implemented when:

## **Application Structure**

- Public website is separated from authenticated application areas.
- Student, instructor, and admin experiences are clearly separated.
- Business features are organized into independent modules.
- Shared components are centralized.
- No giant monolithic components exist.
- UI and business logic remain separated.

## **Frontend**

- Server Components are the default.
- Client Components are used only when necessary.
- Responsive layouts work across supported screen sizes.
- Design tokens are centralized.
- Mock data is centralized and realistic.
- Loading, error, empty, and success states exist.
- No unnecessary client-side dependencies are introduced.

## **Backend Readiness**

- Feature modules have clear data-access boundaries.
- Domain types are consistent.
- Validation schemas have clear ownership.
- Future Server Actions can use the established module boundaries.
- Mock data can be replaced without rewriting presentation components.

## **Database Readiness**

- PostgreSQL is the defined target database.
- Drizzle ORM is the defined ORM.
- Database schemas are organized by domain.
- Migrations are version-controlled.
- Relationships and constraints are documented.

## **Security**

- Authentication and authorization responsibilities are separated.
- Server-side permission enforcement is planned.
- Sensitive operations have clear security boundaries.
- File access rules are defined.
- Environment secrets are protected.

## **Migration**

- WordPress source architecture is documented.
- LMS plugins and custom tables are identified.
- Source-to-target mappings are defined.
- User migration strategy is established.
- Password compatibility is verified.
- Historical LMS data is accounted for.
- Validation and rollback procedures are documented.

## **Quality**

- TypeScript strict mode passes.
- ESLint passes.
- No `any` types are introduced.
- SonarQube/static analysis is configured.
- Critical workflows have test coverage.
- Production build succeeds.

# **29. Final Architectural Rules**

The following rules are mandatory throughout development:

1. Next.js is the application framework. Do not replace it with NestJS.
2. PostgreSQL is the target database.
3. Drizzle ORM is the required ORM. Do not introduce Prisma.
4. Use Next.js App Router.
5. Prefer Server Components over Client Components.
6. Prefer Server Actions for internal application mutations.
7. Do not create unnecessary REST API endpoints.
8. Keep business logic outside UI components.
9. Organize code by feature and business domain.
10. Maintain strict TypeScript.
11. Never use `any`.
12. Use Zod for input validation.
13. Use React Hook Form for complex forms where appropriate.
14. Use Tailwind CSS and shadcn/ui consistently.
15. Do not compromise performance for unnecessary animations or visual effects.
16. Do not duplicate shared components.
17. Do not place large mock datasets inside components.
18. Do not mix mock data with production database logic.
19. Never trust client-side authorization.
20. Never expose secrets or sensitive records to the browser.
21. Preserve existing WordPress users and relevant LMS records during migration.
22. Never assume the WordPress database schema or LMS plugin structure.
23. Never assume password hashes are directly compatible.
24. Maintain database migrations and architectural decision records.
25. Test critical workflows before considering them complete.
26. Do not introduce microservices or complex infrastructure without a demonstrated requirement.
27. Follow `SRS.md` for functional and business requirements.
28. Follow `DESIGN.md` for UI/UX and visual implementation requirements.
29. Follow this document for technical architecture and engineering boundaries.
30. If a requirement conflicts across documents, identify the conflict and request clarification rather than silently inventing a solution.

# **30. Relationship Between Project Documents**

All project documentation must work together.

| Document          | Primary Responsibility                                |
| ----------------- | ----------------------------------------------------- |
| `SRS.md`          | What the complete system must do                      |
| `DESIGN.md`       | How the application should look and behave            |
| `ARCHITECTURE.md` | How the application must be structured and engineered |
| `RULES.md`        | Mandatory coding and development rules                |
| `PHASES.md`       | Development phases, tasks, and completion tracking    |
| `README.md`       | Project setup, commands, and developer onboarding     |

No implementation should be considered complete merely because its UI looks correct.

It must also satisfy the functional requirements, architectural boundaries, code quality standards, security expectations, and applicable acceptance criteria.

**Final principle:** Build Lets Uncover as a production-oriented, modular, maintainable LMS platform—not as a collection of disconnected pages or a temporary demo.
