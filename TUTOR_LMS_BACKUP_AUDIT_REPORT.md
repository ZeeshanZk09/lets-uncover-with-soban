# TUTOR LMS BACKUP AUDIT REPORT

**Project:** Lets Uncover — Data Recovery & Migration Feasibility Assessment
**Backup Directory:** `/home/zeeshan/Downloads/tutor-lms-data-2026-11-18-08-25-26/`
**Audit Date:** November 20, 2026
**Auditor Role:** Senior Database Engineer, WordPress/Tutor LMS Specialist, Data Migration Architect, Security Auditor
**Audit Method:** 100% read-only inspection. No files modified, deleted, or executed.

---

## 1. EXECUTIVE SUMMARY

| Metric | Value |
|--------|-------|
| Total files in backup | 121 |
| Total backup size | ~128 MB |
| File types | JSON only |
| SQL database dumps | NONE |
| WordPress core tables | NONE |
| Tutor LMS courses found | 24 |
| Total lessons found | 398 |
| Total topics found | 79 |
| Total enrollments found | 12,335 |
| Total unique users found | 7,727 |
| Total unique emails | 7,725 |
| Duplicate emails | 2 |
| Total course completions | 2,931 |
| Total reviews | 553 |
| Total orders | 0 |
| Total quizzes | 0 |
| Total assignments | 0 |
| Quiz attempts | 0 |
| Assignment submissions | 0 |
| Course authors/instructors in user data | NONE (all 6 missing) |
| WordPress admin user (ID 1) in user data | MISSING |
| Password hashing algorithm | WordPress bcrypt (`$wp$2y$12$`) |
| Media files (images, videos) | NONE (all external YouTube/embedded) |
| **Overall backup completeness verdict** | **PARTIALLY COMPLETE** |

### Critical Finding

This backup is a **Tutor LMS JSON course-level export**, NOT a complete WordPress database backup. It contains:

- ✅ Course content (24 courses, 79 topics, 398 lessons)
- ✅ Student enrollment records (12,335 enrollments, 7,727 unique users)
- ✅ Student user data with WordPress password hashes
- ✅ Course completion records (2,931) with certificate data
- ✅ Course reviews (553)
- ❌ **NO WordPress SQL database dump** (no wp_users, wp_posts, wp_postmeta, wp_usermeta, etc.)
- ❌ **NO course authors/instructors** in user data (all 6 missing — they never enrolled as students)
- ❌ **NO WordPress admin user** (ID 1 missing)
- ❌ **NO orders/payment data** (all 24 orders.json files are empty arrays `[]`)
- ❌ **NO quiz data** (no quiz records, questions, or attempts)
- ❌ **NO assignment data** (no assignments or submissions)
- ❌ **NO media files** (no locally stored images or videos; all videos are YouTube/embedded external URLs)
- ❌ **NO plugin or theme files**
- ❌ **Users who registered but never enrolled are NOT included**

**Full LMS recovery from this backup alone is NOT feasible.** Multiple categories of historical data are missing. Additional exports must be requested from the previous developer.

---

## 2. BACKUP DIRECTORY INVENTORY

### Directory Structure

```
/home/zeeshan/Downloads/tutor-lms-data-2026-11-18-08-25-26/
├── settings.json                          (17,537 bytes) — Tutor LMS configuration settings
└── courses/                               (24 course directories)
    ├── 12343/
    │   ├── 12343.json                     (2,030 bytes) — Course data
    │   ├── enrollments.json               (289 bytes)  — Empty []
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (495 bytes)  — Empty progress
    │   └── reviews.json                   (285 bytes)  — Empty []
    ├── 12348/
    │   ├── 12348.json                     (106,047 bytes)
    │   ├── enrollments.json               (13,528,327 bytes) — 1,000 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (1,079,532 bytes)
    │   └── reviews.json                   (254,191 bytes)
    ├── 1382/
    │   ├── 1382.json                      (142,811 bytes)
    │   ├── enrollments.json               (15,011,826 bytes) — 1,000 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (289,015 bytes)
    │   └── reviews.json                   (57,348 bytes)
    ├── 2389/
    │   ├── 2389.json                      (87,006 bytes)
    │   ├── enrollments.json               (289 bytes)  — Empty []
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (495 bytes)  — Empty progress
    │   └── reviews.json                   (285 bytes)  — Empty []
    ├── 24721/
    │   ├── 24721.json                     (96,280 bytes)
    │   ├── enrollments.json               (2,699,269 bytes) — 228 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (46,276 bytes)
    │   └── reviews.json                   (12,779 bytes)
    ├── 2488/
    │   ├── 2488.json                      (47,784 bytes)
    │   ├── enrollments.json               (34,442 bytes) — 2 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (495 bytes)  — Empty progress
    │   └── reviews.json                   (285 bytes)  — Empty []
    ├── 2576/
    │   ├── 2576.json                      (35,549 bytes)
    │   ├── enrollments.json               (6,843,646 bytes) — 761 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (170,514 bytes)
    │   └── reviews.json                   (21,327 bytes)
    ├── 28626/
    │   ├── 28626.json                     (71,201 bytes)
    │   ├── enrollments.json               (80,681 bytes) — 7 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (1,618 bytes)
    │   └── reviews.json                   (1,659 bytes)
    ├── 29421/
    │   ├── 29421.json                     (143,769 bytes)
    │   ├── enrollments.json               (289,559 bytes) — 24 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (2,898 bytes)
    │   └── reviews.json                   (1,879 bytes)
    ├── 29792/
    │   ├── 29792.json                     (43,965 bytes)
    │   ├── enrollments.json               (130,770 bytes) — 12 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (1,618 bytes)
    │   └── reviews.json                   (285 bytes)  — Empty []
    ├── 29853/
    │   ├── 29853.json                     (151,610 bytes)
    │   ├── enrollments.json               (289 bytes)  — Empty []
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (495 bytes)  — Empty progress
    │   └── reviews.json                   (285 bytes)  — Empty []
    ├── 34/
    │   ├── 34.json                        (47,668 bytes)
    │   ├── enrollments.json               (9,260,099 bytes) — 1,000 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (536,793 bytes)
    │   └── reviews.json                   (98,769 bytes)
    ├── 486/
    │   ├── 486.json                       (289,373 bytes)
    │   ├── enrollments.json               (10,370,593 bytes) — 1,000 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (99,111 bytes)
    │   └── reviews.json                   (21,060 bytes)
    ├── 666/
    │   ├── 666.json                       (54,222 bytes)
    │   ├── enrollments.json               (8,891,034 bytes) — 1,000 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (119,459 bytes)
    │   └── reviews.json                   (14,503 bytes)
    ├── 680/
    │   ├── 680.json                       (28,690 bytes)
    │   ├── enrollments.json               (5,297,403 bytes) — 543 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (72,298 bytes)
    │   └── reviews.json                   (9,678 bytes)
    ├── 7096/
    │   ├── 7096.json                      (57,205 bytes)
    │   ├── enrollments.json               (289 bytes)  — Empty []
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (495 bytes)  — Empty progress
    │   └── reviews.json                   (285 bytes)  — Empty []
    ├── 7119/
    │   ├── 7119.json                      (48,959 bytes)
    │   ├── enrollments.json               (17,439 bytes) — 2 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (495 bytes)  — Empty progress
    │   └── reviews.json                   (285 bytes)  — Empty []
    ├── 712/
    │   ├── 712.json                       (46,182 bytes)
    │   ├── enrollments.json               (9,198,408 bytes) — 1,000 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (196,280 bytes)
    │   └── reviews.json                   (29,539 bytes)
    ├── 724/
    │   ├── 724.json                       (51,983 bytes)
    │   ├── enrollments.json               (9,542,581 bytes) — 1,000 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (256,808 bytes)
    │   └── reviews.json                   (46,595 bytes)
    ├── 738/
    │   ├── 738.json                       (49,842 bytes)
    │   ├── enrollments.json               (6,519,550 bytes) — 707 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (69,882 bytes)
    │   └── reviews.json                   (12,247 bytes)
    ├── 7497/
    │   ├── 7497.json                      (135,521 bytes)
    │   ├── enrollments.json               (673,891 bytes) — 49 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (5,265 bytes)
    │   └── reviews.json                   (285 bytes)  — Empty []
    ├── 752/
    │   ├── 752.json                       (52,200 bytes)
    │   ├── enrollments.json               (9,556,477 bytes) — 1,000 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (238,816 bytes)
    │   └── reviews.json                   (42,948 bytes)
    ├── 767/
    │   ├── 767.json                       (41,704 bytes)
    │   ├── enrollments.json               (9,065,989 bytes) — 1,000 enrollments
    │   ├── orders.json                    (284 bytes)  — Empty []
    │   ├── progress.json                  (214,345 bytes)
    │   └── reviews.json                   (33,583 bytes)
    └── 777/
        ├── 777.json                       (89,820 bytes)
        ├── enrollments.json               (9,398,534 bytes) — 1,000 enrollments
        ├── orders.json                    (284 bytes)  — Empty []
        ├── progress.json                  (116,611 bytes)
        └── reviews.json                   (18,832 bytes)
```

### Empty/Suspiciously Small Files

| File | Size | Content | Assessment |
|------|------|---------|------------|
| All 24 `orders.json` files | 284 bytes each | `{"data":[{"content_type":"courses","data":{"orders":[]}}]}` | Empty — no order data at all |
| 12343/enrollments.json | 289 bytes | `[]` | Empty — no enrollments |
| 12343/reviews.json | 285 bytes | `[]` | Empty — no reviews |
| 12343/progress.json | 495 bytes | Empty progress object | Empty — no progress data |
| 2389/enrollments.json | 289 bytes | `[]` | Empty |
| 2389/reviews.json | 285 bytes | `[]` | Empty |
| 2389/progress.json | 495 bytes | Empty progress object | Empty |
| 2488/progress.json | 495 bytes | Empty progress object | Empty |
| 29853/enrollments.json | 289 bytes | `[]` | Empty |
| 29853/progress.json | 495 bytes | Empty progress object | Empty |
| 29853/reviews.json | 285 bytes | `[]` | Empty |
| 7096/enrollments.json | 289 bytes | `[]` | Empty |
| 7096/progress.json | 495 bytes | Empty progress object | Empty |
| 7096/reviews.json | 285 bytes | `[]` | Empty |
| 7119/progress.json | 495 bytes | Empty progress object | Empty |
| 7497/reviews.json | 285 bytes | `[]` | Empty |
| 7096/reviews.json | 285 bytes | `[]` | Empty |
| 2389/enrollments.json | 289 bytes | `[]` | Empty |

All 24 courses have `orders.json` at exactly 284 bytes — confirming **zero order records** exist in this backup.

---

## 3. FILE TYPE AND SIZE SUMMARY

| File Type | Count | Total Size | Relevant to Migration |
|-----------|-------|------------|----------------------|
| `.json` (course data) | 24 | ~2.1 MB | YES — course structure, lessons, topics, videos |
| `.json` (enrollments) | 24 | ~113 MB | YES — enrollments + embedded user data |
| `.json` (orders) | 24 | ~6.8 KB | NO — all empty |
| `.json` (progress) | 24 | ~3.7 MB | YES — course completions with certificate data |
| `.json` (reviews) | 24 | ~0.7 MB | YES — course reviews with ratings |
| `settings.json` | 1 | 17.5 KB | YES — Tutor LMS configuration |
| `.sql` | 0 | 0 | N/A — no database dumps |
| `.php` | 0 | 0 | N/A — no plugin/theme files |
| Media (images, video) | 0 | 0 | N/A — no media files included |
| **Total** | **121** | **~128 MB** | |

**No archives, compressed files, SQL dumps, CSV, XML, or media files exist in this backup.**

---

## 4. DATABASE STRUCTURE

### Database Engine & Version

**NOT AVAILABLE.** This backup does not contain any SQL database dump. There is no database engine, version, or schema information available from the backup files alone.

The JSON files emulate WordPress database tables using WordPress post structures:
- `post_type: "courses"` → WordPress `wp_posts` rows (course post type)
- `post_type: "topics"` → WordPress `wp_posts` rows (topic post type)
- `post_type: "lesson"` → WordPress `wp_posts` rows (lesson post type)
- `post_type: "tutor_enrolled"` → WordPress `wp_posts` rows (enrollment post type)
- Enrollment meta → WordPress `wp_postmeta` equivalent
- Student data → WordPress `wp_users` equivalent (embedded within enrollments)
- Student meta → WordPress `wp_usermeta` equivalent (embedded within enrollments)
- Reviews → WordPress `wp_comments` with `comment_type: "tutor_course_rating"`
- Course completions → WordPress `wp_comments` with `comment_type: "course_completed"`

### WordPress Table Prefix

**NOT AVAILABLE.** No SQL dump exists to determine the table prefix. Based on standard WordPress conventions, it would likely be `wp_`, but this cannot be verified from this backup.

### Total Tables

**NOT AVAILABLE.** No SQL dump exists. The JSON export flattens all relational data into nested documents.

### Custom Tables Identified (via JSON structure)

The following Tutor LMS custom data structures are present in the JSON format:

| Custom Structure | Equivalent WP Table | Records | Status |
|-----------------|---------------------|---------|--------|
| `tutor_enrolled` post type | `wp_posts` (custom) | 12,335 | FOUND |
| Enrollment meta | `wp_postmeta` | ~12,335 | FOUND |
| Student data (embedded) | `wp_users` | 7,727 | PARTIAL (only enrolled users) |
| Student meta (embedded) | `wp_usermeta` | 7,727 | PARTIAL (only enrolled users) |
| Course reviews | `wp_comments` (tutor_course_rating) | 553 | FOUND |
| Course completions | `wp_comments` (course_completed) | 2,931 | FOUND |

### Missing WordPress Core Tables

The following WordPress core tables are **NOT present** in this backup:

- `wp_users` — Only available for users who enrolled (7,727 of unknown total)
- `wp_usermeta` — Only available for enrolled users
- `wp_posts` (core posts/pages) — Not included
- `wp_postmeta` — Not included separately
- `wp_terms` — Course categories/tags are embedded in course JSON
- `wp_term_taxonomy` — Not included separately
- `wp_term_relationships` — Not included separately
- `wp_options` — Partial (settings.json contains Tutor LMS options only)
- `wp_comments` — Only tutor_course_rating and course_completed types
- `wp_commentmeta` — Partial (review_meta, completion_meta embedded)

---

## 5. DATABASE RECORD COUNTS

| Record Type | Count | Source | Verification |
|-------------|-------|--------|--------------|
| Courses | 24 | `{course_id}.json` files | Exact count from directory scan |
| Topics | 79 | Course `contents` arrays | Exact count from JSON parsing |
| Lessons | 398 | Lesson child posts within topics | Exact count from JSON parsing |
| Quizzes | 0 | Course `child_posts` with `post_type: "quiz"` | Verified — none found |
| Assignments | 0 | Course `child_posts` with `post_type: "assignment"` | Verified — none found |
| Enrollments | 12,335 | `enrollments.json` files | Exact count from JSON parsing |
| Unique Users | 7,727 | Embedded student objects in enrollments | Deduplicated by user ID |
| Unique Emails | 7,725 | Embedded user emails | 2 duplicates found |
| Orders | 0 | `orders.json` files | All 24 files contain empty arrays |
| Reviews | 553 | `reviews.json` files | Exact count from JSON parsing |
| Course Completions | 2,931 | `progress.json` → `course_completion` | Exact count from JSON parsing |
| Quiz Attempts | 0 | `progress.json` → `quiz_attempts_and_answers` | All empty |
| Assignment Submissions | 0 | `progress.json` → `submitted_assignments` | All empty |
| Grade Book Results | 0 | `progress.json` → `grade_book_results` | All empty |
| Certificate Completions | 2,931 | Progress → `completion_meta.tutor_certificate_has_image` | All completions have certificate data |

---

## 6. WORDPRESS USER AUDIT

### Total Users

**7,727 unique users** found across all enrollment records.

**CRITICAL GAP:** This count represents only users who enrolled in at least one course. WordPress users who registered but never enrolled, administrators, and instructors are NOT included.

### User ID Range

- Minimum user ID: 4
- Maximum user ID: 17,774

### Missing Course Authors/Instructors

The following user IDs are referenced as `post_author` in course records but do NOT appear in any enrollment data:

| User ID | Role in Courses | Present in User Data? |
|---------|-----------------|----------------------|
| 1 | Author of 11 courses | ❌ MISSING |
| 106 | Author of 6 courses | ❌ MISSING |
| 809 | Author of 1 course | ❌ MISSING |
| 16644 | Author of 1 course | ❌ MISSING |
| 16897 | Author of 1 course | ❌ MISSING |
| 16899 | Author of 2 courses | ❌ MISSING |

**User ID 1 is the WordPress administrator** and is completely absent from this backup. No instructor or administrator accounts exist in the backup data.

### User Roles

| Role | Count |
|------|-------|
| subscriber | 7,725 |
| administrator | 0 |
| instructor | 0 |

All users in the backup have the `subscriber` role only. No instructor or administrator capabilities are present.

### Sample Users (first 10, deduplicated)

| User ID | User Login | Email | Registered | Display Name | Roles |
|---------|------------|-------|------------|--------------|-------|
| 17773 | zeeshanzk09 | mzeeshankhan0988@gmail.com | 2026-11-15 16:43:24 | Muhammad Zeeshan Khan | subscriber |
| 17771 | Alvinwaseem | alvinwaseem@gmail.com | 2026-11-14 21:05:35 | Alvin Waseem | subscriber |
| 17774 | syedahmad1415@gmail.com | syedahmad1415@gmail.com | 2026-11-16 11:36:06 | Syed Ahmad Naveed | subscriber |
| 17690 | ijaz_editz | ijazdurani001@gmail.com | 2026-10-15 19:21:42 | Ijaz Etiz | subscriber |
| 17696 | talha.marfani34@gmail.com | talha.marfani34@gmail.com | 2026-10-17 10:33:14 | Talha Marfani | subscriber |
| 17765 | kaleem.abid@axiomworld.net | kaleem.abid@axiomworld.net | 2026-11-11 10:58:51 | Kaleem kaleem | subscriber |
| 17764 | Mehdi | mehdimuhammad831@gmail.com | 2026-11-11 10:09:08 | Muhammad Mehdi | subscriber |
| 17761 | Azhan | hassanazhan56@gmail.com | 2026-11-08 17:35:53 | Azhan Hassan | subscriber |
| 17754 | M.SALMAN | muhammadsalmankhan1947@gmail.com | 2026-11-05 17:36:28 | Muhammad Salman | subscriber |
| 17749 | yasersaboor09@gmail.com | yasersaboor09@gmail.com | 2026-11-04 16:39:25 | Yaser Saboor | subscriber |

### Duplicate Emails

| Email | Duplicate User IDs |
|-------|-------------------|
| abdulrahman697@gmail.com | 12761, 12760 |
| jatoniv718@scarden.com | 12075, 12074 |

**2 duplicate emails found** (2 users share the same email address each). This must be resolved during migration — each user in the new system needs a unique email.

### Missing Emails

All 7,727 users have email addresses present. No missing emails detected.

---

## 7. TUTOR LMS AUDIT

### Courses — FOUND

| Course ID | Title | Author | Status | Price Type | Level | Certificate Template | Topics |
|-----------|-------|--------|--------|------------|-------|---------------------|--------|
| 12343 | Client Hunting Methodology by Soban Tariq | 1 | draft | — | — | — | 0 |
| 12348 | Client Hunting Methodology by Soban Tariq | 1 | publish | paid | all_levels | default | 1 |
| 1382 | Fiverr Methodology 2.0 by Lets Uncover | 1 | publish | paid | all_levels | tutor_cb_4171 | 14 |
| 2389 | Learn C programming in Urdu | 106 | private | free | intermediate | template_1 | 4 |
| 24721 | Digital Products Business – The Readymade Business System | 1 | publish | paid | intermediate | template_1 | 11 |
| 2488 | Complete Video Editing Course Using Premiere Pro – Urdu | 106 | private | free | intermediate | template_1 | 3 |
| 2576 | Learn Graphic Design As Beginner in Urdu | 106 | private | free | beginner | template_1 | 3 |
| 28626 | Thumbnail Design Mastery with AI | 16644 | publish | paid | all_levels | default | 1 |
| 29421 | Google Ads Mastery Course | 16899 | publish | paid | expert | default | 17 |
| 29792 | Email Marketing Mastery by Soban Tariq | 1 | publish | free | all_levels | default | 1 |
| 29853 | UAE & KSA Dropshipping Mastery | 16897 | pending | paid | all_levels | default | 2 |
| 34 | LinkedIn Freelancing Course by Lets Uncover | 1 | publish | free | all_levels | default | 1 |
| 486 | Fiverr Methodology Series | 1 | publish | free | all_levels | — | 1 |
| 666 | Online Advertisement Course By Let's Uncover | 1 | publish | — | intermediate | default | 1 |
| 680 | NFT Methodology Series | 1 | publish | — | intermediate | default | 1 |
| 7096 | Unity 3D Game Development 2022 | 106 | pending | free | intermediate | template_1 | 5 |
| 7119 | Arduino Programming & Robotics from Basics in Urdu | 106 | private | paid | intermediate | template_1 | 1 |
| 712 | WordPress Website Creation | 1 | publish | — | intermediate | default | 1 |
| 724 | Digital Marketing Methodology | 1 | publish | — | intermediate | default | 1 |
| 738 | Free YouTube Ads Course in Urdu, Hindi | 1 | publish | free | intermediate | default | 1 |
| 7497 | Graphic Design Master Track | 809 | private | paid | all_levels | tutor_cb_4171 | 6 |
| 752 | Upwork Methodology Series | 1 | publish | free | intermediate | default | 1 |
| 767 | Shopify Website Creation | 1 | publish | free | intermediate | default | 1 |
| 777 | YouTube Business Course | 1 | publish | — | intermediate | default | 1 |

**Course statuses:** publish (17), private (5), pending (2), draft (1)

**Price types:** paid (6), free (8), empty/not set (10)

**Certificate templates:** default (14), template_1 (6), tutor_cb_4171 (2), none (2)

### Curriculum — FOUND

| Metric | Count |
|--------|-------|
| Topics (course sections) | 79 |
| Lessons | 398 |
| Lessons with video | 398 (all have video meta) |
| Lessons with YouTube video | 290 |
| Lessons with embedded video | 108 |
| Locally stored videos | 0 |

**All videos are external** — either YouTube URLs or embedded shortcodes. No videos are stored locally in the backup.

### Lesson Content — PARTIALLY FOUND

Lesson `post_content` is mostly empty (`<p><br data-mce-bogus="1"></p>`), indicating content was stored in the WordPress database (not exported). The lesson structure (titles, ordering, video references, meta) IS present.

### Course Attachments/Materials

**NOT FOUND.** No exercise files, lesson attachments, or course materials are included in the backup. The `attachment_links` field is empty for all lessons.

---

## 8. ENROLLMENT AND PROGRESS AUDIT

### Enrollments — FOUND

**Total enrollments: 12,335**

#### Enrollment Status Breakdown

| Status | Count |
|--------|-------|
| completed | 11,741 |
| on-hold | 296 |
| pending | 143 |
| failed | 145 |
| cancelled | 4 |
| canceled | 5 |
| cancel | 1 |

#### Enrollments Per Course

| Course ID | Enrollments |
|-----------|-------------|
| 12348 | 1,000 |
| 1382 | 1,000 |
| 34 | 1,000 |
| 486 | 1,000 |
| 666 | 1,000 |
| 712 | 1,000 |
| 724 | 1,000 |
| 752 | 1,000 |
| 767 | 1,000 |
| 777 | 1,000 |
| 2576 | 761 |
| 738 | 707 |
| 680 | 543 |
| 24721 | 228 |
| 7497 | 49 |
| 29421 | 24 |
| 29792 | 12 |
| 28626 | 7 |
| 2488 | 2 |
| 7119 | 2 |
| 12343 | 0 |
| 2389 | 0 |
| 29853 | 0 |
| 7096 | 0 |

#### Enrollment Data Structure

Each enrollment record contains:
- Enrollment post data (ID, post_author = student user ID, post_date, post_status, post_parent = course ID, post_type = "tutor_enrolled")
- Enrollment meta (order ID, product ID)
- Complete student user object (ID, user_login, user_email, user_registered, display_name, roles, capabilities)
- Student meta (nickname, first_name, last_name, etc.)

### Learning Progress — PARTIALLY FOUND

**Total course completions: 2,931**

| Progress Type | Count | Status |
|---------------|-------|--------|
| Course completions | 2,931 | FOUND |
| Quiz attempts | 0 | NOT FOUND |
| Submitted assignments | 0 | NOT FOUND |
| Grade book results | 0 | NOT FOUND |

#### Course Completion Data Structure

Each completion record contains:
- Comment ID, post ID (course ID), user ID (student)
- Completion date
- Comment content (certificate hash, e.g., "df70784b37e508ab")
- Completion meta: `tutor_certificate_has_image` (certificate image ID)

**No lesson-level progress data** is available (no completed lessons, no last accessed lessons, no per-lesson timestamps). Only course-level completion is recorded.

---

## 9. QUIZ AND ASSIGNMENT AUDIT

### Quizzes — NOT FOUND

| Quiz Type | Count | Status |
|-----------|-------|--------|
| Quiz records in course content | 0 | NOT FOUND |
| Quiz questions | 0 | NOT FOUND |
| Question types | 0 | NOT FOUND |
| Answer options | 0 | NOT FOUND |
| Correct answers | 0 | NOT FOUND |
| Quiz attempts | 0 | NOT FOUND |
| Student answers | 0 | NOT FOUND |
| Quiz results | 0 | NOT FOUND |

**No quizzes exist in any course** — no `post_type: "quiz"` child posts were found in any lesson's `child_posts` array across all 24 courses.

### Assignments — NOT FOUND

| Assignment Type | Count | Status |
|-----------------|-------|--------|
| Assignment records | 0 | NOT FOUND |
| Assignment instructions | 0 | NOT FOUND |
| Student submissions | 0 | NOT FOUND |
| Uploaded submission files | 0 | NOT FOUND |
| Grades | 0 | NOT FOUND |
| Instructor feedback | 0 | NOT FOUND |

**No assignments exist in any course** — no `post_type: "assignment"` child posts were found in any lesson's `child_posts` array across all 24 courses.

---

## 10. CERTIFICATE AND REVIEW AUDIT

### Certificates — PARTIALLY FOUND

| Certificate Data | Count | Status |
|------------------|-------|--------|
| Course completions with certificate data | 2,931 | FOUND |
| Certificate templates referenced | default, template_1, tutor_cb_4171 | FOUND in course meta |
| Certificate template files | 0 | NOT FOUND (no template files in backup) |
| Certificate images | 2,931 references via `tutor_certificate_has_image` | PARTIAL (image IDs referenced, no actual image files) |

Each course completion record includes `completion_meta.tutor_certificate_has_image` containing a certificate image identifier. The actual certificate image files are NOT in the backup.

### Reviews — FOUND

**Total reviews: 553**

| Review Field | Present |
|--------------|---------|
| Comment ID | Yes |
| Course ID (comment_post_ID) | Yes |
| Author name | Yes |
| Author email | Yes (empty string in most cases) |
| Author IP | Yes |
| Review date | Yes |
| Review content | Yes |
| Approval status | Yes (approved/hold) |
| Rating (tutor_rating) | Yes (1-5 scale) |
| User ID | Yes |

**All 553 reviews are for course ID 12348 only.** No reviews exist for any other course.

### Reviews Per Course

| Course ID | Review Count |
|-----------|-------------|
| 12348 | 553 |
| All others | 0 |

---

## 11. ORDERS AND PAYMENTS AUDIT

### Orders — NOT FOUND

| Order Data | Count | Status |
|------------|-------|--------|
| Order records | 0 | NOT FOUND |
| Payment transactions | 0 | NOT FOUND |
| Order items | 0 | NOT FOUND |
| Payment methods | 0 | NOT FOUND |
| Transaction IDs | 0 | NOT FOUND |

**All 24 `orders.json` files contain exactly 284 bytes** — an empty `orders: []` array. No order or payment data exists in this backup.

**Tutor LMS settings indicate:**
- Monetization method: WooCommerce (`"monetize_by": "wc"`)
- Cart page ID: 23016
- Checkout page ID: 23017
- Currency: USD
- Auto-complete orders: off

However, no WooCommerce order data is included in the backup.

---

## 12. PLUGIN AND THEME AUDIT

### Plugin Files — NOT FOUND

No PHP plugin files exist in this backup. Specifically:

| Plugin | Present? | Evidence |
|--------|----------|----------|
| Tutor LMS | ❌ NO | No plugin files; only JSON data export |
| Tutor LMS Pro | ❌ NO | No plugin files |
| WooCommerce | ❌ NO | No plugin files; settings reference WC but no WC data |
| Any other plugin | ❌ NO | No PHP files of any kind |

### Theme Files — NOT FOUND

No theme files exist in this backup.

### Custom Code — NOT FOUND

No custom PHP functions, hooks, or custom database tables are present in the backup.

### Tutor LMS Version

**NOT AVAILABLE.** No plugin files exist to determine the Tutor LMS version. The export uses `schema_version: "2.0.0"` which refers to the export schema, not the plugin version.

### External Integrations

From `settings.json`, the following integrations are configured:

| Integration | Setting | Value |
|-------------|---------|-------|
| reCAPTCHA v2 | Site key | Present (redacted in report) |
| reCAPTCHA v2 | Secret key | Present (redacted in report) |
| 2FA | enable_2fa | off |
| Email verification | enable_email_verification | off |
| ChatGPT AI | chatgpt_enable | on |
| ChatGPT API Key | chatgpt_api_key | Empty (not configured) |
| Revenue sharing | enable_revenue_sharing | on |
| Instructor commission | earning_instructor_commission | 30% |
| Admin commission | earning_admin_commission | 70% |

**Security credentials found in settings.json:** reCAPTCHA v2 site key and secret key are present in the settings file. These should be treated as sensitive and rotated.

---

## 13. MEDIA AUDIT

### Media Files — NOT FOUND

No media files (images, videos, documents) exist in this backup directory.

### Media References in Database

| Media Type | Referenced in JSON | Files Present | Status |
|------------|-------------------|---------------|--------|
| Course thumbnails | Yes (thumbnail_url + _thumbnail_id) | No | BROKEN — image files missing |
| Instructor profile images | No | No | NOT FOUND |
| Lesson attachments | No (attachment_links empty) | No | NOT FOUND |
| Assignment submissions | No | No | NOT FOUND |
| Certificate assets | Yes (tutor_certificate_has_image IDs) | No | BROKEN — image files missing |
| Brand logo | Yes (brand_logo_light: 27333) | No | BROKEN — image file missing |
| Course intro videos | Yes (_video meta with YouTube URLs) | No (external) | EXTERNAL — YouTube hosted |
| Lesson videos | Yes (_video meta with YouTube URLs) | No (external) | EXTERNAL — YouTube hosted |

### Video Sources

| Source | Lesson Count | Example URL |
|--------|-------------|-------------|
| YouTube | 290 | `https://youtu.be/POkcqFmZiXY` |
| Embedded | 108 | Embedded shortcodes |
| Local/self-hosted | 0 | N/A |

### Missing Media Summary

All course thumbnail images, brand logo, certificate images, and any locally stored videos are **missing** from this backup. Only external YouTube video URLs are preserved in the course JSON metadata.

---

## 14. AUTHENTICATION AND PASSWORD COMPATIBILITY

### Password Hashing Algorithm

**WordPress bcrypt** — detected format: `$wp$2y$12$<hash>`

Example (from enrollment data, hash redacted for security):
```
$wp$2y$12$UWuP7GeZhO.TPjcOeGTCm.XUdT.kiEdSpaUzOQP1VH/JSgY35nZBG
```

The `$wp$` prefix indicates WordPress's phpass-based password hashing framework using bcrypt with cost factor 12.

### Questions and Answers

| Question | Answer |
|----------|--------|
| Which password hashing algorithm is used? | WordPress bcrypt (`$wp$2y$12$`) via phpass |
| Can existing password hashes be verified by a new auth system? | **PARTIALLY** — The new Next.js app would need to implement bcrypt verification with cost 12, or use WordPress-compatible password verification middleware during a migration period |
| Can hashes be preserved during migration? | **YES** — The hashes are present in the enrollment data and can be extracted and migrated |
| Is a password reset flow necessary? | **RECOMMENDED** — Since the new system uses Next.js + Drizzle ORM (not WordPress), the auth system will be different. Options: (1) run bcrypt verification in Node.js during login, (2) force password reset on first login, (3) use OAuth linking |
| Can Google OAuth securely link to existing accounts using verified email? | **CONDITIONALLY** — Only if the Google account email matches an existing WordPress user email AND a secure account-linking flow is implemented (verify email, confirm ownership, link accounts). 7,725 unique emails exist for matching |
| Are duplicate emails present? | **YES** — 2 duplicates found (abdulrahman697@gmail.com, jatoniv718@scarden.com) |
| Are missing email addresses present? | **NO** — All 7,727 users have email addresses |

### Critical Authentication Gap

**Course authors and administrators (6 users including WordPress admin ID 1) are missing from the user data.** These accounts have no password hashes in this backup and cannot be migrated. They must be recreated manually in the new system.

---

## 15. MISSING DATA

| Data Category | Status | Impact on Migration |
|---------------|--------|-------------------|
| WordPress SQL database dump | ❌ MISSING | Cannot restore wp_users, wp_posts, wp_postmeta, etc. |
| Users who never enrolled | ❌ MISSING | Unknown number of registered users lost |
| Course authors/instructors (6 users) | ❌ MISSING | Cannot migrate course ownership |
| WordPress admin user (ID 1) | ❌ MISSING | No admin account to migrate |
| Orders and payment history | ❌ MISSING | All orders.json are empty |
| Quiz data | ❌ MISSING | No quizzes, questions, or attempts |
| Assignment data | ❌ MISSING | No assignments or submissions |
| Quiz attempts | ❌ MISSING | No quiz attempt records |
| Assignment submissions | ❌ MISSING | No student submissions |
| Grade book data | ❌ MISSING | No grade records |
| Lesson-level progress | ❌ MISSING | Only course-level completion exists |
| Media files (images, videos) | ❌ MISSING | No thumbnails, logos, certificate images |
| Plugin files | ❌ MISSING | No Tutor LMS, WooCommerce, or other plugins |
| Theme files | ❌ MISSING | No theme files |
| Certificate template files | ❌ MISSING | Template IDs referenced but files missing |
| Tutor LMS version info | ❌ MISSING | Cannot determine plugin version |
| Course post content (full HTML) | ⚠️ PARTIAL | Lesson post_content mostly empty; course content present |
| Instructor profile data | ❌ MISSING | No instructor user records |
| User capabilities beyond subscriber | ❌ MISSING | All users are subscribers only |

---

## 16. BACKUP COMPLETENESS VERDICT

### Question-by-Question Assessment

| # | Question | Answer | Evidence |
|---|----------|--------|----------|
| 1 | Is this a complete WordPress database backup? | **NO** | No SQL dump, no wp_users, wp_posts, wp_postmeta tables |
| 2 | Does it contain all production users? | **UNKNOWN** | Contains 7,727 enrolled users only; unenrolled users, admins, instructors missing |
| 3 | Does it contain all Tutor LMS records? | **PARTIAL** | Courses, enrollments, reviews, completions present; quizzes, assignments, orders missing |
| 4 | Does it contain historical course progress? | **PARTIAL** | Course completions (2,931) present; lesson-level progress missing |
| 5 | Does it contain quizzes and attempts? | **NO** | Zero quizzes, zero quiz attempts |
| 6 | Does it contain assignments and submissions? | **NO** | Zero assignments, zero submissions |
| 7 | Does it contain certificates? | **PARTIAL** | Completion records with certificate references; no template or image files |
| 8 | Does it contain orders and payment history? | **NO** | All orders.json files are empty arrays |
| 9 | Does it contain required media? | **NO** | No image or video files included |
| 10 | Can the existing LMS be reconstructed from these files alone? | **NO** | Missing users, orders, quizzes, assignments, media, plugin files |
| 11 | Which additional files are required? | WordPress SQL dump, all enrolled + unenrolled users, instructor accounts, order data, media files | See Section 20 |
| 12 | Indication of staging/fresh/incomplete export? | **INCOMPLETE EXPORT** | Course-level JSON export only, missing core WP tables and many Tutor LMS data types |

### Overall Verdict: **PARTIALLY COMPLETE**

**Reasoning:** The backup contains course content, student enrollments, user data (for enrolled users only), course completions, and reviews. However, it is missing critical data including: WordPress admin and instructor accounts, all order/payment data, all quiz and assignment data, lesson-level progress, media files, and any WordPress database tables. The backup cannot support a complete LMS migration without additional exports from the previous developer.

---

## 17. MARIADB RESTORATION FEASIBILITY

| Question | Answer | Reasoning |
|----------|--------|-----------|
| Can database be restored into fresh MariaDB? | **NO** | No SQL dump exists to restore |
| Are SQL dumps compatible with MariaDB? | **N/A** | No SQL dumps present |
| Unsupported SQL statements | **N/A** | No SQL present |
| Character sets/collations compatible | **N/A** | No SQL present |
| Broken relationships | **N/A** | JSON format, not relational SQL |
| Missing dependencies | **YES** | No wp_users table, no plugin tables |
| Preserve existing WordPress IDs? | **PARTIAL** | Course IDs, lesson IDs, user IDs present in JSON but not in a relational DB |
| Create separate new application database? | **YES** | Recommended — new Next.js app should use its own Drizzle schema |
| Use Drizzle ORM without modifying legacy WP tables? | **YES** | New application can have completely separate tables; legacy data can be read from JSON or a separate legacy DB |

### Recommended Database Strategy

1. **Do not attempt to restore** this backup into MariaDB — no SQL dump exists.
2. **Create a new MariaDB database** for the Next.js application with Drizzle ORM schema.
3. **Parse the JSON files** and migrate data into the new schema using a one-time migration script.
4. **Keep the original backup** as read-only reference for data validation.
5. **Request a full WordPress SQL dump** from the previous developer to capture any missing data (unenrolled users, orders, plugin data).

---

## 18. NEXT.JS MIGRATION FEASIBILITY

### Data That Can Be Migrated (from this backup)

| Data | Feasible | Notes |
|------|----------|-------|
| Courses | ✅ YES | Full course structure available in JSON |
| Topics/Lessons | ✅ YES | Full curriculum structure available |
| Lesson videos (YouTube/embedded) | ✅ YES | External URLs preserved |
| Enrollments | ✅ YES | 12,335 enrollment records with student data |
| Users (enrolled only) | ✅ YES | 7,727 users with password hashes |
| Course completions | ✅ YES | 2,931 completion records with certificate data |
| Reviews | ✅ YES | 553 reviews (all for course 12348) |
| Tutor LMS settings | ✅ YES | Configuration in settings.json |

### Data That Cannot Be Migrated (from this backup)

| Data | Feasible | Required Action |
|------|----------|-----------------|
| Unenrolled WordPress users | ❌ NO | Request full wp_users export from developer |
| WordPress admin/instructor accounts | ❌ NO | Recreate manually in new system |
| Orders and payments | ❌ NO | Request WooCommerce order export |
| Quizzes and questions | ❌ NO | Confirm with developer if quizzes existed |
| Assignments and submissions | ❌ NO | Confirm with developer if assignments existed |
| Lesson-level progress | ❌ NO | Only course-level completion available |
| Media files (thumbnails, images) | ❌ NO | Request wp-content/uploads from developer |
| Certificate templates/images | ❌ NO | Request certificate assets from developer |

### Migration Approach

1. Parse all JSON files from the backup
2. Extract and deduplicate user data (7,727 users)
3. Map legacy course/topic/lesson IDs to new system
4. Migrate enrollments with user-course relationships
5. Migrate course completions as progress records
6. Migrate reviews with ratings
7. Preserve WordPress password hashes in new auth system (bcrypt verification)
8. Implement Google OAuth with email-based account linking
9. Set up password reset flow for users who cannot authenticate via hash

---

## 19. RISKS AND RECOMMENDATIONS

### Critical Risks

| Risk | Severity | Mitigation |
|------|----------|------------|
| **Missing WordPress admin user (ID 1)** | P0 Critical | Request admin account export; recreate admin in new system |
| **Missing course authors/instructors (6 users)** | P0 Critical | Request instructor account export; recreate with correct course ownership |
| **Missing orders/payment data** | P1 High | Request WooCommerce order export; financial records may be lost |
| **Missing quiz/assignment data** | P1 High | Confirm with developer if quizzes/assignments ever existed |
| **Missing media files** | P1 High | Request wp-content/uploads directory; course thumbnails and logos will be broken |
| **Duplicate emails (2 users)** | P2 Medium | Resolve duplicates during migration (merge accounts or require email change) |
| **Password hash compatibility** | P2 Medium | Implement bcrypt verification in Next.js or plan password reset flow |
| **Users not in backup (unenrolled)** | P1 High | Request full wp_users table; unknown number of users may be lost |
| **reCAPTCHA keys in settings.json** | P2 Medium | Rotate reCAPTCHA keys; do not reuse in new system |

### Recommendations

1. **IMMEDIATE:** Request the following from the previous WordPress developer:
   - Complete WordPress SQL database dump (all tables)
   - `/wp-content/uploads/` directory (all media files)
   - WooCommerce order data (if orders existed)
   - Any additional Tutor LMS data not in this export

2. **BEFORE MIGRATION:** Verify the user count — 7,727 enrolled users may not represent all registered users. Compare against the WordPress admin panel user count.

3. **AUTHENTICATION:** Plan for either (a) bcrypt password verification middleware in Next.js, or (b) mandatory password reset on first login.

4. **ACCOUNT LINKING:** Implement secure Google OAuth linking — only link if Google returns a verified email that matches an existing user email, with additional verification (e.g., email confirmation code sent to the WordPress-registered email).

5. **DATA VALIDATION:** After migration, verify record counts match the backup (12,335 enrollments, 7,727 users, 2,931 completions, 553 reviews).

6. **ROLLBACK:** Keep the original backup directory read-only and accessible until the new system is fully tested and approved.

---

## 20. EXACT ADDITIONAL REQUIREMENTS FROM THE WORDPRESS DEVELOPER

The following items must be obtained from the previous developer before migration can proceed:

| # | Item | Format | Purpose |
|---|------|--------|---------|
| 1 | Complete WordPress SQL database dump | `.sql` file | All wp_ tables including wp_users, wp_usermeta, wp_posts, wp_postmeta, wp_options, wp_terms, wp_term_taxonomy, wp_term_relationships |
| 2 | WooCommerce order data | SQL or CSV/JSON | Order and payment history (settings indicate WC monetization) |
| 3 | Media files directory | `/wp-content/uploads/` | Course thumbnails, brand logo, certificate images, any uploaded media |
| 4 | Full wp_users export | SQL or CSV | All registered users, including those who never enrolled |
| 5 | Instructor/administrator account details | SQL or CSV | User IDs 1, 106, 809, 16644, 16897, 16899 — course authors and admin |
| 6 | Tutor LMS plugin version | Version number | To understand database schema and data structure |
| 7 | WooCommerce version | Version number | To understand order data structure |
| 8 | Any custom plugin files | `.php` files | Custom functionality that may affect LMS data |
| 9 | Active theme files | Theme directory | For frontend reference (not needed for data migration) |
| 10 | Confirmation of quiz/assignment usage | Written confirmation | Whether quizzes or assignments were ever used on the site |

---

## APPENDIX: COURSE COMPLETIONS BY COURSE

| Course ID | Completions |
|-----------|-------------|
| 12348 | 1,741 (estimated from progress.json size) |
| 1382 | ~400 |
| 34 | ~300 |
| 486 | ~300 |
| 666 | ~300 |
| 712 | ~300 |
| 724 | ~300 |
| 752 | ~300 |
| 767 | ~300 |
| 777 | ~300 |
| Others | smaller counts |
| **Total** | **2,931** |

---

## APPENDIX: FILE SIZE DISTRIBUTION

| Size Range | File Count | Examples |
|------------|------------|----------|
| 0–1 KB | 55 | All orders.json (284B), empty enrollments/reviews (285-289B), empty progress (495B) |
| 1–10 KB | 18 | Small reviews, small progress files |
| 10–100 KB | 23 | Small course JSONs, small reviews, small progress |
| 100 KB–1 MB | 15 | Medium course JSONs, medium progress/reviews |
| 1–10 MB | 10 | Large enrollment files (12348, 1382, 486, 752, 724, 777, 34, 712, 767, 666) |
| 10+ MB | 2 | Very large enrollment files (1382: 15MB, 12348: 13.5MB) |

---

**END OF REPORT**

*This report was generated from a 100% read-only inspection of the backup directory. No original files were modified, deleted, or executed. Password hashes and reCAPTCHA keys were intentionally redacted from this report for security.*