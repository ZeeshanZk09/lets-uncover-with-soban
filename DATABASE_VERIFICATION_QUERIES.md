# Database Verification Guide — `letsuncover_restore`

Direct MariaDB queries to verify the Tutor LMS JSON export import (source archive: `tutor-lms-data-2026-11-18-08-25-26(1).zip`). Every query below was executed against the live database; expected results are listed alongside them.

---

## 1. Connect to the database

Credentials are in `.env` (`DATABASE_URL`). Prefer prompting for the password rather than putting it on the command line:

```bash
# From inside the letsuncover-db container (MariaDB client included)
docker exec -it letsuncover-db mariadb -uroot -p letsuncover_restore
```

Or from the host (port 3307) if a `mariadb` client is installed:

```bash
mariadb -h 127.0.0.1 -P 3307 -uroot -p letsuncover_restore
```

To run a saved `.sql` file non-interactively:

```bash
docker exec -i letsuncover-db mariadb -uroot -p letsuncover_restore < my-checks.sql
```

Once connected, every query below ends with `;`.

---

## 2. One-shot verification scorecard (run this first)

All 19 rows should report `PASS`.

```sql
WITH actual AS (
  SELECT 'courses' AS metric, COUNT(*) AS n FROM wp_posts WHERE post_type='courses'
  UNION ALL SELECT 'topics', COUNT(*) FROM wp_posts WHERE post_type='topics'
  UNION ALL SELECT 'lessons', COUNT(*) FROM wp_posts WHERE post_type='lesson'
  UNION ALL SELECT 'attachments', COUNT(*) FROM wp_posts WHERE post_type='attachment'
  UNION ALL SELECT 'announcements', COUNT(*) FROM wp_posts WHERE post_type='tutor_announcements'
  UNION ALL SELECT 'enrollments', COUNT(*) FROM wp_posts WHERE post_type='tutor_enrolled'
  UNION ALL SELECT 'core_posts', COUNT(*) FROM wp_posts WHERE ID IN (1,3,4)
  UNION ALL SELECT 'postmeta_total', COUNT(*) FROM wp_postmeta
  UNION ALL SELECT 'users_total', COUNT(*) FROM wp_users
  UNION ALL SELECT 'usermeta_total', COUNT(*) FROM wp_usermeta
  UNION ALL SELECT 'reviews', COUNT(*) FROM wp_comments WHERE comment_type='tutor_course_rating'
  UNION ALL SELECT 'completions', COUNT(*) FROM wp_comments WHERE comment_type='course_completed'
  UNION ALL SELECT 'core_comments', COUNT(*) FROM wp_comments WHERE comment_type='comment'
  UNION ALL SELECT 'commentmeta_total', COUNT(*) FROM wp_commentmeta
  UNION ALL SELECT 'terms_total', COUNT(*) FROM wp_terms
  UNION ALL SELECT 'term_taxonomy_total', COUNT(*) FROM wp_term_taxonomy
  UNION ALL SELECT 'term_relationships_total', COUNT(*) FROM wp_term_relationships
  UNION ALL SELECT 'options_total', COUNT(*) FROM wp_options
  UNION ALL SELECT 'admin_intact', COUNT(*) FROM wp_users WHERE ID=1 AND user_login='admin' AND user_email='sobantariq8@gmail.com'
), expected AS (
  SELECT 'courses' AS metric, 24 AS want
  UNION ALL SELECT 'topics', 79
  UNION ALL SELECT 'lessons', 398
  UNION ALL SELECT 'attachments', 21
  UNION ALL SELECT 'announcements', 1
  UNION ALL SELECT 'enrollments', 12335
  UNION ALL SELECT 'core_posts', 3
  UNION ALL SELECT 'postmeta_total', 6493
  UNION ALL SELECT 'users_total', 7728
  UNION ALL SELECT 'usermeta_total', 243514
  UNION ALL SELECT 'reviews', 553
  UNION ALL SELECT 'completions', 2931
  UNION ALL SELECT 'core_comments', 1
  UNION ALL SELECT 'commentmeta_total', 2167
  UNION ALL SELECT 'terms_total', 51
  UNION ALL SELECT 'term_taxonomy_total', 51
  UNION ALL SELECT 'term_relationships_total', 93
  UNION ALL SELECT 'options_total', 529
  UNION ALL SELECT 'admin_intact', 1
)
SELECT e.metric, e.want AS expected, COALESCE(a.n,0) AS actual,
       CASE WHEN COALESCE(a.n,0)=e.want THEN 'PASS' ELSE 'FAIL' END AS status
FROM expected e LEFT JOIN actual a USING (metric);
```

Totals explained: imported rows + pre-existing WordPress restore rows (3 core posts, 1 core comment, 15 core usermeta, 1 core postmeta, 1 core term/taxonomy/relationship, 355 core options, 1 admin user).

---

## 3. Table-by-table counts

```sql
SELECT post_type, COUNT(*) AS rows_n FROM wp_posts GROUP BY post_type ORDER BY rows_n DESC;
SELECT comment_type, COUNT(*) AS rows_n FROM wp_comments GROUP BY comment_type;
SELECT 'wp_postmeta' AS tbl, COUNT(*) AS rows_n FROM wp_postmeta
UNION ALL SELECT 'wp_users', COUNT(*) FROM wp_users
UNION ALL SELECT 'wp_usermeta', COUNT(*) FROM wp_usermeta
UNION ALL SELECT 'wp_commentmeta', COUNT(*) FROM wp_commentmeta
UNION ALL SELECT 'wp_terms', COUNT(*) FROM wp_terms
UNION ALL SELECT 'wp_term_taxonomy', COUNT(*) FROM wp_term_taxonomy
UNION ALL SELECT 'wp_term_relationships', COUNT(*) FROM wp_term_relationships
UNION ALL SELECT 'wp_options', COUNT(*) FROM wp_options;
```

Expected:
- `wp_posts`: `tutor_enrolled=12335`, `lesson=398`, `topics=79`, `courses=24`, `attachment=21`, `tutor_announcements=1`, plus `post=1`, `page=1`, `wp_navigation=1` (total **12861**).
- `wp_comments`: `course_completed=2931`, `tutor_course_rating=553`, `comment=1` (total **3485**).
- `wp_postmeta=6493`, `wp_users=7728`, `wp_usermeta=243514`, `wp_commentmeta=2167`, `wp_terms=51`, `wp_term_taxonomy=51`, `wp_term_relationships=93`, `wp_options=529`.

---

## 4. Existing WordPress core/admin rows preserved

```sql
SELECT ID, user_login, user_email, user_registered FROM wp_users WHERE ID=1;
-- Expected: 1 | admin | sobantariq8@gmail.com

SELECT ID, post_title, post_type, post_status FROM wp_posts WHERE ID IN (1,3,4) ORDER BY ID;
-- Expected: "Hello world!" (post), "Privacy Policy" (page), "Navigation" (wp_navigation)

SELECT option_name, option_value FROM wp_options WHERE option_name IN ('siteurl','home','admin_email','blogname');
-- Expected: https://letsuncover.pk, https://letsuncover.pk, sobantariq8@gmail.com, test
```

---

## 5. Per-course content, enrollments, reviews, completions

```sql
SELECT c.ID, LEFT(c.post_title,40) AS title, c.post_status,
  (SELECT COUNT(*) FROM wp_posts t WHERE t.post_parent=c.ID AND t.post_type='topics') AS topics,
  (SELECT COUNT(*) FROM wp_posts l JOIN wp_posts t ON t.ID=l.post_parent
   WHERE t.post_type='topics' AND t.post_parent=c.ID AND l.post_type='lesson') AS lessons,
  (SELECT COUNT(*) FROM wp_posts e WHERE e.post_type='tutor_enrolled' AND e.post_parent=c.ID) AS enrollments,
  (SELECT COUNT(*) FROM wp_comments r WHERE r.comment_post_ID=c.ID AND r.comment_type='tutor_course_rating') AS reviews,
  (SELECT COUNT(*) FROM wp_comments k WHERE k.comment_post_ID=c.ID AND k.comment_type='course_completed') AS completions
FROM wp_posts c WHERE c.post_type='courses' ORDER BY c.ID;
```

Sum of the numeric columns must equal **79 topics, 398 lessons, 12335 enrollments, 553 reviews, 2931 completions**. Quick check:

```sql
SELECT SUM(topics) AS topics, SUM(lessons) AS lessons,
       SUM(enrollments) AS enrollments, SUM(reviews) AS reviews, SUM(completions) AS completions
FROM (
  SELECT c.ID,
    (SELECT COUNT(*) FROM wp_posts t WHERE t.post_parent=c.ID AND t.post_type='topics') AS topics,
    (SELECT COUNT(*) FROM wp_posts l JOIN wp_posts t ON t.ID=l.post_parent
     WHERE t.post_type='topics' AND t.post_parent=c.ID AND l.post_type='lesson') AS lessons,
    (SELECT COUNT(*) FROM wp_posts e WHERE e.post_type='tutor_enrolled' AND e.post_parent=c.ID) AS enrollments,
    (SELECT COUNT(*) FROM wp_comments r WHERE r.comment_post_ID=c.ID AND r.comment_type='tutor_course_rating') AS reviews,
    (SELECT COUNT(*) FROM wp_comments k WHERE k.comment_post_ID=c.ID AND k.comment_type='course_completed') AS completions
  FROM wp_posts c WHERE c.post_type='courses'
) x;
```

Deep-inspect one course (course 34, "LinkedIn Freelancing Course"):

```sql
-- Course record
SELECT ID, post_title, post_status, post_date FROM wp_posts WHERE ID=34;
-- Its topics
SELECT ID, post_title, menu_order FROM wp_posts WHERE post_parent=34 AND post_type='topics';
-- Its lessons (via topics)
SELECT l.ID, l.post_title, l.menu_order FROM wp_posts l
JOIN wp_posts t ON t.ID=l.post_parent
WHERE t.post_parent=34 AND t.post_type='topics' AND l.post_type='lesson'
ORDER BY t.menu_order, l.menu_order;
-- Its enrollments / reviews / completions
SELECT COUNT(*) FROM wp_posts WHERE post_parent=34 AND post_type='tutor_enrolled';  -- 1000
SELECT COUNT(*) FROM wp_comments WHERE comment_post_ID=34 AND comment_type='tutor_course_rating'; -- 83
SELECT COUNT(*) FROM wp_comments WHERE comment_post_ID=34 AND comment_type='course_completed';    -- 456
```

---

## 6. Enrollments, students, and user meta

```sql
-- Enrollment status breakdown (total = 12335)
SELECT p.post_status, COUNT(*) AS enrollments
FROM wp_posts p WHERE p.post_type='tutor_enrolled'
GROUP BY p.post_status ORDER BY enrollments DESC;
-- Expected: completed=11741, on-hold=296, failed=145, pending=143, cancelled=5, canceled=4, cancel=1

-- Distinct enrolled student IDs (7727 real users + missing user 14077 = 7728)
SELECT COUNT(DISTINCT post_author) AS student_ids FROM wp_posts WHERE post_type='tutor_enrolled'; -- 7728

-- Sample student and their meta (PHP-serialized values are expected)
SELECT ID, user_login, user_email, display_name FROM wp_users WHERE ID=17052;
SELECT meta_key, LEFT(meta_value,120) AS meta_value
FROM wp_usermeta WHERE user_id=17052 ORDER BY meta_key LIMIT 20;
-- wp_capabilities should look like: a:1:{s:10:"subscriber";b:1;}

-- Top meta keys across all users
SELECT meta_key, COUNT(*) AS rows_n
FROM wp_usermeta GROUP BY meta_key ORDER BY rows_n DESC LIMIT 15;

-- Users with the most enrollments
SELECT u.ID, u.user_login, COUNT(*) AS enrollments
FROM wp_posts p JOIN wp_users u ON u.ID=p.post_author
WHERE p.post_type='tutor_enrolled'
GROUP BY u.ID, u.user_login ORDER BY enrollments DESC LIMIT 10;
```

---

## 7. Reviews and course completions

```sql
-- Review ratings distribution (expected: 1=5, 2=10, 3=8, 4=54, 5=476; total 553)
SELECT m.meta_value AS rating, COUNT(*) AS reviews
FROM wp_comments c JOIN wp_commentmeta m ON m.comment_id=c.comment_ID
WHERE c.comment_type='tutor_course_rating' AND m.meta_key='tutor_rating'
GROUP BY m.meta_value ORDER BY rating;

-- Sample reviews
SELECT comment_ID, comment_post_ID, user_id, comment_approved, LEFT(comment_content,80) AS excerpt
FROM wp_comments WHERE comment_type='tutor_course_rating' ORDER BY comment_ID DESC LIMIT 10;

-- Sample completions and their meta
SELECT c.comment_ID, c.comment_post_ID, c.user_id, c.comment_date, m.meta_key, m.meta_value
FROM wp_comments c LEFT JOIN wp_commentmeta m ON m.comment_id=c.comment_ID
WHERE c.comment_type='course_completed' ORDER BY c.comment_ID DESC LIMIT 10;
```

---

## 8. WordPress-compatible serialization spot checks

Array/object values are stored as PHP-serialized strings (WordPress `maybe_serialize` format) so `get_post_meta()` / `get_user_meta()` / `get_option()` work normally.

```sql
-- Lesson 658 video settings (starts with a:11:{...)
SELECT post_id, meta_key, LEFT(meta_value,200) AS value_preview
FROM wp_postmeta WHERE post_id=658 AND meta_key='_video';

-- Course 34 metadata keys and sample values
SELECT meta_key, LEFT(meta_value,120) AS value_preview
FROM wp_postmeta WHERE post_id=34 ORDER BY meta_key;

-- Attachment URL fields preserved from export's attachment_links
SELECT post_id, meta_value FROM wp_postmeta WHERE meta_key='_tutor_export_attachment_url';

-- Count of serialized array values per table (sanity check)
SELECT 'postmeta' AS tbl, COUNT(*) AS serialized_rows FROM wp_postmeta WHERE meta_value LIKE 'a:%'
UNION ALL SELECT 'usermeta', COUNT(*) FROM wp_usermeta WHERE meta_value LIKE 'a:%'
UNION ALL SELECT 'options', COUNT(*) FROM wp_options WHERE option_value LIKE 'a:%'
UNION ALL SELECT 'commentmeta', COUNT(*) FROM wp_commentmeta WHERE meta_value LIKE 'a:%';
-- Expected: 582, 28643, 53, 0
```

---

## 9. Taxonomies

```sql
SELECT tt.taxonomy, COUNT(*) AS terms, SUM(tt.count) AS term_counts
FROM wp_term_taxonomy tt GROUP BY tt.taxonomy;
-- Expected: category=1 (core), course-category=15, course-tag=35

SELECT t.term_id, t.name, t.slug, tt.taxonomy, tt.count
FROM wp_term_relationships r
JOIN wp_term_taxonomy tt ON tt.term_taxonomy_id=r.term_taxonomy_id
JOIN wp_terms t ON t.term_id=tt.term_id
WHERE r.object_id=34;

SELECT COUNT(*) AS taxonomy_relationships FROM wp_term_relationships; -- 93 (1 core + 92 imported)
```

---

## 10. Tutor LMS settings (`wp_options`)

```sql
SELECT option_name, LEFT(option_value,120) AS option_value
FROM wp_options
WHERE option_name IN ('currency_code','monetize_by','supported_video_sources','fee_amount_type','course_permalink_base','lesson_permalink_base');
-- Expected: currency_code=USD, monetize_by=wc,
-- supported_video_sources=a:5:{i:0;s:12:"external_url";...}

-- Secret-key presence check WITHOUT printing secret values
SELECT option_name,
       CASE WHEN option_value='' THEN 'EMPTY' ELSE 'SET (value hidden)' END AS secret_status
FROM wp_options
WHERE option_name IN ('chatgpt_api_key','recaptcha_v2_secret_key','recaptcha_v3_secret_key');
-- Expected: chatgpt_api_key=EMPTY, recaptcha_v2_secret_key=SET, recaptcha_v3_secret_key=EMPTY
```

---

## 11. Referential integrity and known export gaps

```sql
SELECT
  (SELECT COUNT(*) FROM wp_posts WHERE post_parent>0 AND NOT EXISTS (SELECT 1 FROM wp_posts q WHERE q.ID=wp_posts.post_parent)) AS orphan_post_parent,
  (SELECT COUNT(*) FROM wp_comments WHERE comment_post_ID>0 AND NOT EXISTS (SELECT 1 FROM wp_posts p WHERE p.ID=wp_comments.comment_post_ID)) AS orphan_comment_post,
  (SELECT COUNT(*) FROM wp_usermeta m WHERE NOT EXISTS (SELECT 1 FROM wp_users u WHERE u.ID=m.user_id)) AS orphan_usermeta,
  (SELECT COUNT(*) FROM wp_postmeta m WHERE NOT EXISTS (SELECT 1 FROM wp_posts p WHERE p.ID=m.post_id)) AS orphan_postmeta,
  (SELECT COUNT(*) FROM wp_commentmeta m WHERE NOT EXISTS (SELECT 1 FROM wp_comments c WHERE c.comment_ID=m.comment_id)) AS orphan_commentmeta,
  (SELECT COUNT(*) FROM wp_posts p WHERE p.post_author>0 AND NOT EXISTS (SELECT 1 FROM wp_users u WHERE u.ID=p.post_author)) AS missing_post_authors,
  (SELECT COUNT(*) FROM wp_posts p WHERE p.post_type='tutor_enrolled' AND p.post_author>0 AND NOT EXISTS (SELECT 1 FROM wp_users u WHERE u.ID=p.post_author)) AS missing_enrollment_users;
-- Expected: 0 | 0 | 0 | 0 | 0 | 192 | 4
```

The non-zero columns are **source-export gaps**, not import errors. The export contains no user records for course author IDs `106`, `809`, `16644`, `16897`, `16899`, or for user `14077` (4 enrollments). Admin user ID `1` already exists in the WordPress restore.

```sql
-- Which author IDs are missing from wp_users
SELECT DISTINCT p.post_author
FROM wp_posts p WHERE p.post_author>0 AND NOT EXISTS (SELECT 1 FROM wp_users u WHERE u.ID=p.post_author)
ORDER BY p.post_author;
-- Expected: 106, 809, 14077, 16644, 16897, 16899
```

Zero `GMT` dates came directly from the export (`0000-00-00 00:00:00` is permitted by this server's `sql_mode`):

```sql
SELECT
  (SELECT COUNT(*) FROM wp_posts WHERE post_date_gmt='0000-00-00 00:00:00') AS posts_zero_date_gmt,
  (SELECT COUNT(*) FROM wp_posts WHERE post_modified_gmt='0000-00-00 00:00:00') AS posts_zero_modified_gmt,
  (SELECT COUNT(*) FROM wp_comments WHERE comment_date_gmt='0000-00-00 00:00:00') AS comments_zero_date_gmt;
-- Expected: 569 | 568 | 0
```

---

## 12. Confirm what the export did NOT contain

```sql
-- No WooCommerce order records, quizzes, assignments, or gradebook rows exist in the JSON export
SELECT COUNT(*) AS shop_orders FROM wp_posts WHERE post_type='shop_order';                   -- 0
SELECT COUNT(*) AS order_notes FROM wp_comments WHERE comment_type='order_note';            -- 0
SELECT COUNT(*) AS quiz_posts FROM wp_posts WHERE post_type IN ('tutor_quiz','tutor_assignments'); -- 0
SELECT COUNT(*) AS quiz_comments FROM wp_comments WHERE comment_type IN ('tutor_quiz_attempt','tutor_submitted_assignment'); -- 0
SELECT COUNT(*) AS original_order_refs FROM wp_postmeta WHERE meta_key='_tutor_enrolled_by_order_id'; -- 2303 (references only)
```

Media attachments are referenced by URL/ID only; no uploaded media files were in the archive:

```sql
SELECT COUNT(*) AS attachment_posts FROM wp_posts WHERE post_type='attachment'; -- 21
SELECT COUNT(*) AS attachment_url_meta FROM wp_postmeta WHERE meta_key='_tutor_export_attachment_url'; -- 11
```

---

## 13. Re-import safety

The importer script lives at `/tmp/opencode/import_tutor_lms.py` (outside this repo). It detects existing Tutor posts and refuses to append duplicate rows:

```bash
python3 /tmp/opencode/import_tutor_lms.py
# RuntimeError: Tutor posts already present (12858). Re-run with --reset-imported ...
```

Pass `--reset-imported` only if you intentionally want to delete and re-insert the export-owned rows (it preserves WordPress core/admin rows).
