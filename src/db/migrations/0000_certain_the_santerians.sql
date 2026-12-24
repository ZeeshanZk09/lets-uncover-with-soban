CREATE TABLE `audit_logs` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`actor_id` bigint unsigned,
	`actor_name` varchar(255),
	`target_type` varchar(64),
	`action` varchar(200) NOT NULL,
	`target` varchar(200),
	`target_id` bigint unsigned,
	`metadata` json DEFAULT ('{}'),
	`ip_address` varchar(64),
	`user_agent` varchar(500),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `audit_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `blog_categories` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`name` varchar(200) NOT NULL,
	`slug` varchar(200) NOT NULL,
	`description` mediumtext,
	`sort_order` int NOT NULL DEFAULT 0,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `blog_categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `blog_categories_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `blog_posts` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`title` varchar(300) NOT NULL,
	`slug` varchar(300) NOT NULL,
	`excerpt` mediumtext,
	`content` mediumtext NOT NULL,
	`cover_image_url` varchar(500),
	`author_id` bigint unsigned,
	`blog_category_id` bigint unsigned,
	`seo_title` varchar(300),
	`seo_description` mediumtext,
	`tags` json DEFAULT ('[]'),
	`reading_time_minutes` int NOT NULL DEFAULT 0,
	`featured` boolean NOT NULL DEFAULT false,
	`status` varchar(32) NOT NULL DEFAULT 'draft',
	`published_at` timestamp,
	`legacy_wp_id` bigint unsigned,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `blog_posts_id` PRIMARY KEY(`id`),
	CONSTRAINT `blog_posts_slug_unique` UNIQUE(`slug`),
	CONSTRAINT `blog_posts_legacy_wp_id_unique` UNIQUE(`legacy_wp_id`)
);
--> statement-breakpoint
CREATE TABLE `certificates` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`student_id` bigint unsigned NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`certificate_number` varchar(100) NOT NULL,
	`verification_hash` varchar(128),
	`template_id` varchar(100),
	`metadata` json DEFAULT ('{}'),
	`legacy_wp_comment_id` bigint unsigned,
	`issued_at` timestamp NOT NULL DEFAULT (now()),
	`download_url` varchar(500),
	CONSTRAINT `certificates_id` PRIMARY KEY(`id`),
	CONSTRAINT `certificates_certificate_number_unique` UNIQUE(`certificate_number`),
	CONSTRAINT `certificates_verification_hash_unique` UNIQUE(`verification_hash`),
	CONSTRAINT `certificates_legacy_wp_comment_id_unique` UNIQUE(`legacy_wp_comment_id`),
	CONSTRAINT `certificates_student_id_course_id_unique` UNIQUE(`student_id`,`course_id`)
);
--> statement-breakpoint
CREATE TABLE `cms_faqs` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`question` text NOT NULL,
	`answer` text NOT NULL,
	`category` varchar(100),
	`order` int NOT NULL DEFAULT 0,
	`status` varchar(32) NOT NULL DEFAULT 'published',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_faqs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cms_homepage_sections` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`key` varchar(100) NOT NULL,
	`name` varchar(200) NOT NULL,
	`description` text,
	`enabled` boolean NOT NULL DEFAULT true,
	`order` int NOT NULL DEFAULT 0,
	`config` json DEFAULT ('{}'),
	`updated_by` bigint unsigned,
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_homepage_sections_id` PRIMARY KEY(`id`),
	CONSTRAINT `cms_homepage_sections_key_unique` UNIQUE(`key`)
);
--> statement-breakpoint
CREATE TABLE `cms_navigation_items` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`menu_id` bigint unsigned NOT NULL,
	`parent_id` bigint unsigned,
	`group_label` varchar(200),
	`label` varchar(200) NOT NULL,
	`href` varchar(500) NOT NULL,
	`order` int NOT NULL DEFAULT 0,
	`is_external` boolean NOT NULL DEFAULT false,
	`visible` boolean NOT NULL DEFAULT true,
	CONSTRAINT `cms_navigation_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cms_navigation_menus` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`name` varchar(200) NOT NULL,
	`location` varchar(16) NOT NULL DEFAULT 'header',
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_navigation_menus_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cms_page_revisions` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`page_id` bigint unsigned NOT NULL,
	`version` int NOT NULL,
	`author_id` bigint unsigned,
	`change_summary` varchar(300),
	`status` varchar(32) NOT NULL DEFAULT 'draft',
	`snapshot` json DEFAULT ('{}'),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `cms_page_revisions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cms_page_sections` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`page_id` bigint unsigned NOT NULL,
	`type` varchar(32) NOT NULL,
	`title` varchar(300),
	`order` int NOT NULL DEFAULT 0,
	`enabled` boolean NOT NULL DEFAULT true,
	`content` json DEFAULT ('{}'),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_page_sections_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cms_pages` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`title` varchar(300) NOT NULL,
	`slug` varchar(300) NOT NULL,
	`status` varchar(32) NOT NULL DEFAULT 'draft',
	`author_id` bigint unsigned,
	`seo_title` varchar(300),
	`seo_description` text,
	`published_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `cms_pages_id` PRIMARY KEY(`id`),
	CONSTRAINT `cms_pages_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `categories` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`name` varchar(200) NOT NULL,
	`slug` varchar(200) NOT NULL,
	`description` mediumtext,
	`image_url` varchar(500),
	`color` varchar(16) DEFAULT '#0f172a',
	`is_active` boolean NOT NULL DEFAULT true,
	`sort_order` int NOT NULL DEFAULT 0,
	`course_count` int NOT NULL DEFAULT 0,
	`legacy_wp_id` bigint unsigned,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `categories_slug_unique` UNIQUE(`slug`),
	CONSTRAINT `categories_legacy_wp_id_unique` UNIQUE(`legacy_wp_id`)
);
--> statement-breakpoint
CREATE TABLE `course_sections` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`course_id` bigint unsigned NOT NULL,
	`title` varchar(300) NOT NULL,
	`order` int NOT NULL DEFAULT 0,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `course_sections_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `courses` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`title` varchar(300) NOT NULL,
	`slug` varchar(300) NOT NULL,
	`short_description` mediumtext,
	`description` mediumtext,
	`image_url` varchar(500),
	`category_id` bigint unsigned,
	`instructor_id` bigint unsigned,
	`level` varchar(32) NOT NULL DEFAULT 'Beginner',
	`price` int NOT NULL DEFAULT 0,
	`sale_price` int,
	`duration_minutes` int NOT NULL DEFAULT 0,
	`language` varchar(32) NOT NULL DEFAULT 'en',
	`status` varchar(32) NOT NULL DEFAULT 'draft',
	`is_free` boolean NOT NULL DEFAULT false,
	`is_featured` boolean NOT NULL DEFAULT false,
	`offers_certificate` boolean NOT NULL DEFAULT false,
	`requirements` json DEFAULT ('[]'),
	`learning_outcomes` json DEFAULT ('[]'),
	`audience` mediumtext,
	`tags` json DEFAULT ('[]'),
	`rating` decimal(3,2) NOT NULL DEFAULT '0.00',
	`review_count` int NOT NULL DEFAULT 0,
	`student_count` int NOT NULL DEFAULT 0,
	`legacy_wp_id` bigint unsigned,
	`certificate_template` varchar(500),
	`intro_video_url` varchar(500),
	`published_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `courses_id` PRIMARY KEY(`id`),
	CONSTRAINT `courses_slug_unique` UNIQUE(`slug`),
	CONSTRAINT `courses_legacy_wp_id_unique` UNIQUE(`legacy_wp_id`)
);
--> statement-breakpoint
CREATE TABLE `lessons` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`section_id` bigint unsigned NOT NULL,
	`title` varchar(300) NOT NULL,
	`slug` varchar(300),
	`type` varchar(32) NOT NULL DEFAULT 'video',
	`description` mediumtext,
	`content` mediumtext,
	`duration_minutes` int NOT NULL DEFAULT 0,
	`order` int NOT NULL DEFAULT 0,
	`is_preview` boolean NOT NULL DEFAULT false,
	`video_url` varchar(500),
	`video_provider` varchar(32),
	`video_embed_code` text,
	`legacy_wp_id` bigint unsigned,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `lessons_id` PRIMARY KEY(`id`),
	CONSTRAINT `lessons_slug_unique` UNIQUE(`slug`),
	CONSTRAINT `lessons_legacy_wp_id_unique` UNIQUE(`legacy_wp_id`)
);
--> statement-breakpoint
CREATE TABLE `enrollments` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`student_id` bigint unsigned NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`status` varchar(32) NOT NULL DEFAULT 'active',
	`enrollment_source` varchar(32) NOT NULL DEFAULT 'order',
	`enrolled_at` timestamp NOT NULL DEFAULT (now()),
	`completed_at` timestamp,
	`progress` int NOT NULL DEFAULT 0,
	`last_accessed_at` timestamp,
	`certificate_id` bigint unsigned,
	`legacy_wp_id` bigint unsigned,
	CONSTRAINT `enrollments_id` PRIMARY KEY(`id`),
	CONSTRAINT `enrollments_legacy_wp_id_unique` UNIQUE(`legacy_wp_id`),
	CONSTRAINT `enrollments_student_id_course_id_unique` UNIQUE(`student_id`,`course_id`)
);
--> statement-breakpoint
CREATE TABLE `learning_progress` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`student_id` bigint unsigned NOT NULL,
	`lesson_id` bigint unsigned NOT NULL,
	`is_completed` boolean NOT NULL DEFAULT false,
	`completed_at` timestamp,
	`last_position_seconds` int NOT NULL DEFAULT 0,
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `learning_progress_id` PRIMARY KEY(`id`),
	CONSTRAINT `learning_progress_student_id_lesson_id_unique` UNIQUE(`student_id`,`lesson_id`)
);
--> statement-breakpoint
CREATE TABLE `instructor_applications` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`applicant_name` varchar(255) NOT NULL,
	`applicant_email` varchar(255) NOT NULL,
	`phone` varchar(50),
	`proposed_course` varchar(300),
	`expertise` text NOT NULL,
	`experience` text NOT NULL,
	`portfolio_url` varchar(500),
	`status` varchar(32) NOT NULL DEFAULT 'pending',
	`submitted_at` timestamp NOT NULL DEFAULT (now()),
	`reviewed_at` timestamp,
	`reviewer_notes` text,
	`reviewed_by` bigint unsigned,
	`converted_user_id` bigint unsigned,
	CONSTRAINT `instructor_applications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `instructor_earnings` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`instructor_id` bigint unsigned NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`order_id` bigint unsigned NOT NULL,
	`order_item_id` bigint unsigned NOT NULL,
	`gross_amount` int NOT NULL DEFAULT 0,
	`platform_fee` int NOT NULL DEFAULT 0,
	`net_amount` int NOT NULL DEFAULT 0,
	`commission_rate` decimal(5,2),
	`currency` varchar(8) NOT NULL DEFAULT 'PKR',
	`status` varchar(32) NOT NULL DEFAULT 'pending',
	`available_at` timestamp,
	`payout_id` bigint unsigned,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `instructor_earnings_id` PRIMARY KEY(`id`),
	CONSTRAINT `instructor_earnings_order_item_id_unique` UNIQUE(`order_item_id`)
);
--> statement-breakpoint
CREATE TABLE `instructor_payouts` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`instructor_id` bigint unsigned NOT NULL,
	`amount` int NOT NULL DEFAULT 0,
	`currency` varchar(8) NOT NULL DEFAULT 'PKR',
	`method` varchar(32) NOT NULL,
	`account_details` json DEFAULT ('{}'),
	`status` varchar(32) NOT NULL DEFAULT 'pending',
	`reference` varchar(200),
	`reviewer_notes` text,
	`requested_at` timestamp NOT NULL DEFAULT (now()),
	`processed_at` timestamp,
	`processed_by` bigint unsigned,
	CONSTRAINT `instructor_payouts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `instructor_profiles` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`user_id` bigint unsigned NOT NULL,
	`slug` varchar(200) NOT NULL,
	`headline` varchar(300),
	`title` varchar(200),
	`bio` text,
	`expertise` json DEFAULT ('[]'),
	`social` json DEFAULT ('{}'),
	`rating` decimal(3,2) DEFAULT '0.00',
	`review_count` int NOT NULL DEFAULT 0,
	`student_count` int NOT NULL DEFAULT 0,
	`course_count` int NOT NULL DEFAULT 0,
	`commission_rate` decimal(5,2),
	`payout_method` varchar(32),
	`payout_details` json DEFAULT ('{}'),
	`is_featured` boolean NOT NULL DEFAULT false,
	`joined_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `instructor_profiles_id` PRIMARY KEY(`id`),
	CONSTRAINT `instructor_profiles_user_id_unique` UNIQUE(`user_id`),
	CONSTRAINT `instructor_profiles_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `lead_submissions` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`type` varchar(32) NOT NULL DEFAULT 'contact',
	`name` varchar(255) NOT NULL,
	`email` varchar(255) NOT NULL,
	`phone` varchar(50),
	`subject` varchar(300),
	`message` text,
	`metadata` json DEFAULT ('{}'),
	`status` varchar(32) NOT NULL DEFAULT 'new',
	`assigned_to` bigint unsigned,
	`notes` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `lead_submissions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `media_assets` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`name` varchar(300) NOT NULL,
	`filename` varchar(300) NOT NULL,
	`url` varchar(500) NOT NULL,
	`type` varchar(32) NOT NULL,
	`mime_type` varchar(100) NOT NULL,
	`storage_provider` varchar(16) NOT NULL DEFAULT 'local',
	`size_bytes` bigint unsigned,
	`width` int,
	`height` int,
	`alt_text` varchar(300),
	`uploaded_by` bigint unsigned,
	`legacy_wp_id` bigint unsigned,
	`uploaded_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `media_assets_id` PRIMARY KEY(`id`),
	CONSTRAINT `media_assets_legacy_wp_id_unique` UNIQUE(`legacy_wp_id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`user_id` bigint unsigned NOT NULL,
	`title` varchar(300) NOT NULL,
	`message` text NOT NULL,
	`type` varchar(32) NOT NULL DEFAULT 'info',
	`read` boolean NOT NULL DEFAULT false,
	`link` varchar(500),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cart_items` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`cart_id` bigint unsigned NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`added_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `cart_items_id` PRIMARY KEY(`id`),
	CONSTRAINT `cart_items_cart_id_course_id_unique` UNIQUE(`cart_id`,`course_id`)
);
--> statement-breakpoint
CREATE TABLE `carts` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`user_id` bigint unsigned,
	`cart_token` varchar(128),
	`coupon_id` bigint unsigned,
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `carts_id` PRIMARY KEY(`id`),
	CONSTRAINT `carts_user_id_unique` UNIQUE(`user_id`),
	CONSTRAINT `carts_cart_token_unique` UNIQUE(`cart_token`)
);
--> statement-breakpoint
CREATE TABLE `coupon_redemptions` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`coupon_id` bigint unsigned NOT NULL,
	`order_id` bigint unsigned NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`discount_amount` int NOT NULL DEFAULT 0,
	`redeemed_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `coupon_redemptions_id` PRIMARY KEY(`id`),
	CONSTRAINT `coupon_redemptions_coupon_id_order_id_unique` UNIQUE(`coupon_id`,`order_id`)
);
--> statement-breakpoint
CREATE TABLE `coupons` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`code` varchar(50) NOT NULL,
	`type` varchar(16) NOT NULL DEFAULT 'percentage',
	`value` int NOT NULL DEFAULT 0,
	`min_purchase` int,
	`max_discount` int,
	`usage_limit` int,
	`used_count` int NOT NULL DEFAULT 0,
	`expires_at` timestamp,
	`active` boolean NOT NULL DEFAULT true,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `coupons_id` PRIMARY KEY(`id`),
	CONSTRAINT `coupons_code_unique` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `order_items` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`order_id` bigint unsigned NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`price` int NOT NULL DEFAULT 0,
	`quantity` int NOT NULL DEFAULT 1,
	CONSTRAINT `order_items_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `orders` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`order_number` varchar(100) NOT NULL,
	`student_id` bigint unsigned NOT NULL,
	`subtotal` int NOT NULL DEFAULT 0,
	`discount` int NOT NULL DEFAULT 0,
	`total` int NOT NULL DEFAULT 0,
	`currency` varchar(8) NOT NULL DEFAULT 'PKR',
	`payment_method` varchar(32),
	`status` varchar(32) NOT NULL DEFAULT 'pending',
	`payment_status` varchar(32) NOT NULL DEFAULT 'pending',
	`manual_payment_reference` varchar(200),
	`billing_name` varchar(255),
	`billing_email` varchar(255),
	`billing_phone` varchar(50),
	`billing_city` varchar(100),
	`coupon_id` bigint unsigned,
	`coupon_code` varchar(50),
	`notes` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `orders_id` PRIMARY KEY(`id`),
	CONSTRAINT `orders_order_number_unique` UNIQUE(`order_number`)
);
--> statement-breakpoint
CREATE TABLE `payments` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`order_id` bigint unsigned NOT NULL,
	`method` varchar(32) NOT NULL,
	`amount` int NOT NULL DEFAULT 0,
	`status` varchar(32) NOT NULL DEFAULT 'pending',
	`reference` varchar(200),
	`sender_name` varchar(255),
	`receipt_url` varchar(500),
	`receipt_asset_id` bigint unsigned,
	`reviewed_by` bigint unsigned,
	`submitted_at` timestamp NOT NULL DEFAULT (now()),
	`reviewed_at` timestamp,
	`reviewer_notes` text,
	CONSTRAINT `payments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `push_subscriptions` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`user_id` bigint unsigned,
	`endpoint` varchar(500) NOT NULL,
	`p256dh` varchar(500) NOT NULL,
	`auth` varchar(200) NOT NULL,
	`user_agent` varchar(500),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `push_subscriptions_id` PRIMARY KEY(`id`),
	CONSTRAINT `push_subscriptions_endpoint_unique` UNIQUE(`endpoint`)
);
--> statement-breakpoint
CREATE TABLE `lesson_answers` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`question_id` bigint unsigned NOT NULL,
	`author_id` bigint unsigned NOT NULL,
	`body` text NOT NULL,
	`is_instructor_answer` boolean NOT NULL DEFAULT false,
	`is_accepted` boolean NOT NULL DEFAULT false,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `lesson_answers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `lesson_questions` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`course_id` bigint unsigned NOT NULL,
	`lesson_id` bigint unsigned,
	`student_id` bigint unsigned NOT NULL,
	`title` varchar(300) NOT NULL,
	`body` text NOT NULL,
	`is_resolved` boolean NOT NULL DEFAULT false,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `lesson_questions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `student_notes` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`student_id` bigint unsigned NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`lesson_id` bigint unsigned,
	`content` text NOT NULL,
	`timestamp_seconds` int,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `student_notes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `reviews` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`course_id` bigint unsigned NOT NULL,
	`student_id` bigint unsigned NOT NULL,
	`rating` int NOT NULL,
	`title` varchar(300),
	`comment` text,
	`status` varchar(32) NOT NULL DEFAULT 'approved',
	`verified_purchase` boolean NOT NULL DEFAULT false,
	`legacy_wp_comment_id` bigint unsigned,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `reviews_id` PRIMARY KEY(`id`),
	CONSTRAINT `reviews_legacy_wp_comment_id_unique` UNIQUE(`legacy_wp_comment_id`),
	CONSTRAINT `reviews_course_id_student_id_unique` UNIQUE(`course_id`,`student_id`)
);
--> statement-breakpoint
CREATE TABLE `site_settings` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`key` varchar(200) NOT NULL,
	`group` varchar(32) NOT NULL DEFAULT 'commerce',
	`value` json DEFAULT ('{}'),
	`is_public` boolean NOT NULL DEFAULT false,
	`description` text,
	`updated_by` bigint unsigned,
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `site_settings_id` PRIMARY KEY(`id`),
	CONSTRAINT `site_settings_key_unique` UNIQUE(`key`)
);
--> statement-breakpoint
CREATE TABLE `app_users` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`email` varchar(255) NOT NULL,
	`password_hash` varchar(255) NOT NULL,
	`full_name` varchar(255) NOT NULL,
	`role` varchar(32) NOT NULL DEFAULT 'student',
	`status` varchar(32) NOT NULL DEFAULT 'active',
	`avatar_url` varchar(500),
	`phone` varchar(50),
	`city` varchar(100),
	`country` varchar(2) NOT NULL DEFAULT 'PK',
	`bio` text,
	`password_algo` varchar(32) NOT NULL DEFAULT 'bcrypt',
	`legacy_wp_id` bigint unsigned,
	`email_verified_at` timestamp,
	`last_login_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `app_users_id` PRIMARY KEY(`id`),
	CONSTRAINT `app_users_email_unique` UNIQUE(`email`),
	CONSTRAINT `app_users_legacy_wp_id_unique` UNIQUE(`legacy_wp_id`)
);
--> statement-breakpoint
CREATE TABLE `auth_tokens` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`user_id` bigint unsigned NOT NULL,
	`type` varchar(32) NOT NULL DEFAULT 'password_reset',
	`token_hash` varchar(128) NOT NULL,
	`expires_at` timestamp NOT NULL,
	`used_at` timestamp,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `auth_tokens_id` PRIMARY KEY(`id`),
	CONSTRAINT `auth_tokens_token_hash_unique` UNIQUE(`token_hash`)
);
--> statement-breakpoint
CREATE TABLE `roles` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`name` varchar(32) NOT NULL,
	`label` varchar(64) NOT NULL,
	`description` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `roles_id` PRIMARY KEY(`id`),
	CONSTRAINT `roles_name_unique` UNIQUE(`name`)
);
--> statement-breakpoint
CREATE TABLE `sessions` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`user_id` bigint unsigned NOT NULL,
	`token_hash` varchar(128) NOT NULL,
	`expires_at` timestamp NOT NULL,
	`revoked_at` timestamp,
	`ip_address` varchar(64),
	`user_agent` varchar(500),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `sessions_id` PRIMARY KEY(`id`),
	CONSTRAINT `sessions_token_hash_unique` UNIQUE(`token_hash`)
);
--> statement-breakpoint
CREATE TABLE `user_preferences` (
	`user_id` bigint unsigned NOT NULL,
	`email_notifications` boolean NOT NULL DEFAULT true,
	`assignment_alerts` boolean NOT NULL DEFAULT true,
	`qa_updates` boolean NOT NULL DEFAULT true,
	`submission_alerts` boolean NOT NULL DEFAULT true,
	`enrollment_digest` boolean NOT NULL DEFAULT true,
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_preferences_user_id` PRIMARY KEY(`user_id`)
);
--> statement-breakpoint
CREATE TABLE `user_roles` (
	`id` bigint unsigned NOT NULL AUTO_INCREMENT,
	`user_id` bigint unsigned NOT NULL,
	`role_id` bigint unsigned NOT NULL,
	`assigned_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `user_roles_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_roles_user_id_role_id_unique` UNIQUE(`user_id`,`role_id`)
);
--> statement-breakpoint
ALTER TABLE `audit_logs` ADD CONSTRAINT `audit_logs_actor_id_app_users_id_fk` FOREIGN KEY (`actor_id`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `blog_posts` ADD CONSTRAINT `blog_posts_author_id_app_users_id_fk` FOREIGN KEY (`author_id`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `blog_posts` ADD CONSTRAINT `blog_posts_blog_category_id_blog_categories_id_fk` FOREIGN KEY (`blog_category_id`) REFERENCES `blog_categories`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `certificates` ADD CONSTRAINT `certificates_student_id_app_users_id_fk` FOREIGN KEY (`student_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `certificates` ADD CONSTRAINT `certificates_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `cms_homepage_sections` ADD CONSTRAINT `cms_homepage_sections_updated_by_app_users_id_fk` FOREIGN KEY (`updated_by`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `cms_navigation_items` ADD CONSTRAINT `cms_navigation_items_menu_id_cms_navigation_menus_id_fk` FOREIGN KEY (`menu_id`) REFERENCES `cms_navigation_menus`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `cms_navigation_items` ADD CONSTRAINT `cms_navigation_items_parent_id_cms_navigation_items_id_fk` FOREIGN KEY (`parent_id`) REFERENCES `cms_navigation_items`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `cms_page_revisions` ADD CONSTRAINT `cms_page_revisions_page_id_cms_pages_id_fk` FOREIGN KEY (`page_id`) REFERENCES `cms_pages`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `cms_page_revisions` ADD CONSTRAINT `cms_page_revisions_author_id_app_users_id_fk` FOREIGN KEY (`author_id`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `cms_page_sections` ADD CONSTRAINT `cms_page_sections_page_id_cms_pages_id_fk` FOREIGN KEY (`page_id`) REFERENCES `cms_pages`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `cms_pages` ADD CONSTRAINT `cms_pages_author_id_app_users_id_fk` FOREIGN KEY (`author_id`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_sections` ADD CONSTRAINT `course_sections_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `courses` ADD CONSTRAINT `courses_category_id_categories_id_fk` FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `courses` ADD CONSTRAINT `courses_instructor_id_app_users_id_fk` FOREIGN KEY (`instructor_id`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lessons` ADD CONSTRAINT `lessons_section_id_course_sections_id_fk` FOREIGN KEY (`section_id`) REFERENCES `course_sections`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `enrollments` ADD CONSTRAINT `enrollments_student_id_app_users_id_fk` FOREIGN KEY (`student_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `enrollments` ADD CONSTRAINT `enrollments_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `enrollments` ADD CONSTRAINT `enrollments_certificate_id_certificates_id_fk` FOREIGN KEY (`certificate_id`) REFERENCES `certificates`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `learning_progress` ADD CONSTRAINT `learning_progress_student_id_app_users_id_fk` FOREIGN KEY (`student_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `learning_progress` ADD CONSTRAINT `learning_progress_lesson_id_lessons_id_fk` FOREIGN KEY (`lesson_id`) REFERENCES `lessons`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `instructor_applications` ADD CONSTRAINT `instructor_applications_reviewed_by_app_users_id_fk` FOREIGN KEY (`reviewed_by`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `instructor_applications` ADD CONSTRAINT `instructor_applications_converted_user_id_app_users_id_fk` FOREIGN KEY (`converted_user_id`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `instructor_earnings` ADD CONSTRAINT `instructor_earnings_instructor_id_app_users_id_fk` FOREIGN KEY (`instructor_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `instructor_earnings` ADD CONSTRAINT `instructor_earnings_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `instructor_earnings` ADD CONSTRAINT `instructor_earnings_order_id_orders_id_fk` FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `instructor_earnings` ADD CONSTRAINT `instructor_earnings_order_item_id_order_items_id_fk` FOREIGN KEY (`order_item_id`) REFERENCES `order_items`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `instructor_earnings` ADD CONSTRAINT `instructor_earnings_payout_id_instructor_payouts_id_fk` FOREIGN KEY (`payout_id`) REFERENCES `instructor_payouts`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `instructor_payouts` ADD CONSTRAINT `instructor_payouts_instructor_id_app_users_id_fk` FOREIGN KEY (`instructor_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `instructor_payouts` ADD CONSTRAINT `instructor_payouts_processed_by_app_users_id_fk` FOREIGN KEY (`processed_by`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `instructor_profiles` ADD CONSTRAINT `instructor_profiles_user_id_app_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lead_submissions` ADD CONSTRAINT `lead_submissions_assigned_to_app_users_id_fk` FOREIGN KEY (`assigned_to`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `media_assets` ADD CONSTRAINT `media_assets_uploaded_by_app_users_id_fk` FOREIGN KEY (`uploaded_by`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `notifications` ADD CONSTRAINT `notifications_user_id_app_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `cart_items` ADD CONSTRAINT `cart_items_cart_id_carts_id_fk` FOREIGN KEY (`cart_id`) REFERENCES `carts`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `cart_items` ADD CONSTRAINT `cart_items_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `carts` ADD CONSTRAINT `carts_user_id_app_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `carts` ADD CONSTRAINT `carts_coupon_id_coupons_id_fk` FOREIGN KEY (`coupon_id`) REFERENCES `coupons`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `coupon_redemptions` ADD CONSTRAINT `coupon_redemptions_coupon_id_coupons_id_fk` FOREIGN KEY (`coupon_id`) REFERENCES `coupons`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `coupon_redemptions` ADD CONSTRAINT `coupon_redemptions_order_id_orders_id_fk` FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `coupon_redemptions` ADD CONSTRAINT `coupon_redemptions_user_id_app_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `order_items` ADD CONSTRAINT `order_items_order_id_orders_id_fk` FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `order_items` ADD CONSTRAINT `order_items_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `orders` ADD CONSTRAINT `orders_student_id_app_users_id_fk` FOREIGN KEY (`student_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `orders` ADD CONSTRAINT `orders_coupon_id_coupons_id_fk` FOREIGN KEY (`coupon_id`) REFERENCES `coupons`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `payments` ADD CONSTRAINT `payments_order_id_orders_id_fk` FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `payments` ADD CONSTRAINT `payments_receipt_asset_id_media_assets_id_fk` FOREIGN KEY (`receipt_asset_id`) REFERENCES `media_assets`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `payments` ADD CONSTRAINT `payments_reviewed_by_app_users_id_fk` FOREIGN KEY (`reviewed_by`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `push_subscriptions` ADD CONSTRAINT `push_subscriptions_user_id_app_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lesson_answers` ADD CONSTRAINT `lesson_answers_question_id_lesson_questions_id_fk` FOREIGN KEY (`question_id`) REFERENCES `lesson_questions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lesson_answers` ADD CONSTRAINT `lesson_answers_author_id_app_users_id_fk` FOREIGN KEY (`author_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lesson_questions` ADD CONSTRAINT `lesson_questions_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lesson_questions` ADD CONSTRAINT `lesson_questions_lesson_id_lessons_id_fk` FOREIGN KEY (`lesson_id`) REFERENCES `lessons`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lesson_questions` ADD CONSTRAINT `lesson_questions_student_id_app_users_id_fk` FOREIGN KEY (`student_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `student_notes` ADD CONSTRAINT `student_notes_student_id_app_users_id_fk` FOREIGN KEY (`student_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `student_notes` ADD CONSTRAINT `student_notes_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `student_notes` ADD CONSTRAINT `student_notes_lesson_id_lessons_id_fk` FOREIGN KEY (`lesson_id`) REFERENCES `lessons`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `reviews` ADD CONSTRAINT `reviews_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `reviews` ADD CONSTRAINT `reviews_student_id_app_users_id_fk` FOREIGN KEY (`student_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `site_settings` ADD CONSTRAINT `site_settings_updated_by_app_users_id_fk` FOREIGN KEY (`updated_by`) REFERENCES `app_users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `auth_tokens` ADD CONSTRAINT `auth_tokens_user_id_app_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `sessions` ADD CONSTRAINT `sessions_user_id_app_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `user_preferences` ADD CONSTRAINT `user_preferences_user_id_app_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `user_roles` ADD CONSTRAINT `user_roles_user_id_app_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `app_users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `user_roles` ADD CONSTRAINT `user_roles_role_id_roles_id_fk` FOREIGN KEY (`role_id`) REFERENCES `roles`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `audit_logs_actor_id_idx` ON `audit_logs` (`actor_id`);--> statement-breakpoint
CREATE INDEX `audit_logs_action_idx` ON `audit_logs` (`action`);--> statement-breakpoint
CREATE INDEX `audit_logs_target_type_idx` ON `audit_logs` (`target_type`);--> statement-breakpoint
CREATE INDEX `audit_logs_target_id_idx` ON `audit_logs` (`target_id`);--> statement-breakpoint
CREATE INDEX `audit_logs_created_at_idx` ON `audit_logs` (`created_at`);--> statement-breakpoint
CREATE INDEX `audit_logs_actor_created_idx` ON `audit_logs` (`actor_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `blog_posts_author_id_idx` ON `blog_posts` (`author_id`);--> statement-breakpoint
CREATE INDEX `blog_posts_blog_category_id_idx` ON `blog_posts` (`blog_category_id`);--> statement-breakpoint
CREATE INDEX `blog_posts_status_idx` ON `blog_posts` (`status`);--> statement-breakpoint
CREATE INDEX `blog_posts_featured_idx` ON `blog_posts` (`featured`);--> statement-breakpoint
CREATE INDEX `blog_posts_published_at_idx` ON `blog_posts` (`published_at`);--> statement-breakpoint
CREATE INDEX `blog_posts_created_at_idx` ON `blog_posts` (`created_at`);--> statement-breakpoint
CREATE INDEX `certificates_student_id_idx` ON `certificates` (`student_id`);--> statement-breakpoint
CREATE INDEX `certificates_course_id_idx` ON `certificates` (`course_id`);--> statement-breakpoint
CREATE INDEX `certificates_issued_at_idx` ON `certificates` (`issued_at`);--> statement-breakpoint
CREATE INDEX `cms_faqs_status_idx` ON `cms_faqs` (`status`);--> statement-breakpoint
CREATE INDEX `cms_faqs_category_idx` ON `cms_faqs` (`category`);--> statement-breakpoint
CREATE INDEX `cms_faqs_order_idx` ON `cms_faqs` (`order`);--> statement-breakpoint
CREATE INDEX `cms_faqs_created_at_idx` ON `cms_faqs` (`created_at`);--> statement-breakpoint
CREATE INDEX `cms_homepage_sections_enabled_idx` ON `cms_homepage_sections` (`enabled`);--> statement-breakpoint
CREATE INDEX `cms_homepage_sections_order_idx` ON `cms_homepage_sections` (`order`);--> statement-breakpoint
CREATE INDEX `cms_navigation_items_menu_id_idx` ON `cms_navigation_items` (`menu_id`);--> statement-breakpoint
CREATE INDEX `cms_navigation_items_parent_id_idx` ON `cms_navigation_items` (`parent_id`);--> statement-breakpoint
CREATE INDEX `cms_navigation_items_menu_order_idx` ON `cms_navigation_items` (`menu_id`,`order`);--> statement-breakpoint
CREATE INDEX `cms_navigation_items_visible_idx` ON `cms_navigation_items` (`visible`);--> statement-breakpoint
CREATE INDEX `cms_page_revisions_page_id_idx` ON `cms_page_revisions` (`page_id`);--> statement-breakpoint
CREATE INDEX `cms_page_revisions_page_version_idx` ON `cms_page_revisions` (`page_id`,`version`);--> statement-breakpoint
CREATE INDEX `cms_page_revisions_created_at_idx` ON `cms_page_revisions` (`created_at`);--> statement-breakpoint
CREATE INDEX `cms_page_sections_page_id_idx` ON `cms_page_sections` (`page_id`);--> statement-breakpoint
CREATE INDEX `cms_page_sections_page_order_idx` ON `cms_page_sections` (`page_id`,`order`);--> statement-breakpoint
CREATE INDEX `cms_page_sections_type_idx` ON `cms_page_sections` (`type`);--> statement-breakpoint
CREATE INDEX `cms_pages_author_id_idx` ON `cms_pages` (`author_id`);--> statement-breakpoint
CREATE INDEX `cms_pages_status_idx` ON `cms_pages` (`status`);--> statement-breakpoint
CREATE INDEX `cms_pages_created_at_idx` ON `cms_pages` (`created_at`);--> statement-breakpoint
CREATE INDEX `categories_is_active_idx` ON `categories` (`is_active`);--> statement-breakpoint
CREATE INDEX `course_sections_course_id_idx` ON `course_sections` (`course_id`);--> statement-breakpoint
CREATE INDEX `course_sections_course_order_idx` ON `course_sections` (`course_id`,`order`);--> statement-breakpoint
CREATE INDEX `courses_category_id_idx` ON `courses` (`category_id`);--> statement-breakpoint
CREATE INDEX `courses_instructor_id_idx` ON `courses` (`instructor_id`);--> statement-breakpoint
CREATE INDEX `courses_status_idx` ON `courses` (`status`);--> statement-breakpoint
CREATE INDEX `courses_is_free_idx` ON `courses` (`is_free`);--> statement-breakpoint
CREATE INDEX `courses_is_featured_idx` ON `courses` (`is_featured`);--> statement-breakpoint
CREATE INDEX `courses_created_at_idx` ON `courses` (`created_at`);--> statement-breakpoint
CREATE INDEX `courses_published_at_idx` ON `courses` (`published_at`);--> statement-breakpoint
CREATE INDEX `lessons_section_id_idx` ON `lessons` (`section_id`);--> statement-breakpoint
CREATE INDEX `lessons_section_order_idx` ON `lessons` (`section_id`,`order`);--> statement-breakpoint
CREATE INDEX `enrollments_student_id_idx` ON `enrollments` (`student_id`);--> statement-breakpoint
CREATE INDEX `enrollments_course_id_idx` ON `enrollments` (`course_id`);--> statement-breakpoint
CREATE INDEX `enrollments_status_idx` ON `enrollments` (`status`);--> statement-breakpoint
CREATE INDEX `enrollments_enrollment_source_idx` ON `enrollments` (`enrollment_source`);--> statement-breakpoint
CREATE INDEX `enrollments_certificate_id_idx` ON `enrollments` (`certificate_id`);--> statement-breakpoint
CREATE INDEX `learning_progress_student_id_idx` ON `learning_progress` (`student_id`);--> statement-breakpoint
CREATE INDEX `learning_progress_lesson_id_idx` ON `learning_progress` (`lesson_id`);--> statement-breakpoint
CREATE INDEX `learning_progress_is_completed_idx` ON `learning_progress` (`is_completed`);--> statement-breakpoint
CREATE INDEX `instructor_applications_status_idx` ON `instructor_applications` (`status`);--> statement-breakpoint
CREATE INDEX `instructor_applications_applicant_email_idx` ON `instructor_applications` (`applicant_email`);--> statement-breakpoint
CREATE INDEX `instructor_applications_submitted_at_idx` ON `instructor_applications` (`submitted_at`);--> statement-breakpoint
CREATE INDEX `instructor_applications_reviewed_by_idx` ON `instructor_applications` (`reviewed_by`);--> statement-breakpoint
CREATE INDEX `instructor_applications_converted_user_id_idx` ON `instructor_applications` (`converted_user_id`);--> statement-breakpoint
CREATE INDEX `instructor_earnings_instructor_id_idx` ON `instructor_earnings` (`instructor_id`);--> statement-breakpoint
CREATE INDEX `instructor_earnings_course_id_idx` ON `instructor_earnings` (`course_id`);--> statement-breakpoint
CREATE INDEX `instructor_earnings_order_id_idx` ON `instructor_earnings` (`order_id`);--> statement-breakpoint
CREATE INDEX `instructor_earnings_status_idx` ON `instructor_earnings` (`status`);--> statement-breakpoint
CREATE INDEX `instructor_earnings_created_at_idx` ON `instructor_earnings` (`created_at`);--> statement-breakpoint
CREATE INDEX `instructor_payouts_instructor_id_idx` ON `instructor_payouts` (`instructor_id`);--> statement-breakpoint
CREATE INDEX `instructor_payouts_status_idx` ON `instructor_payouts` (`status`);--> statement-breakpoint
CREATE INDEX `instructor_payouts_requested_at_idx` ON `instructor_payouts` (`requested_at`);--> statement-breakpoint
CREATE INDEX `instructor_payouts_processed_by_idx` ON `instructor_payouts` (`processed_by`);--> statement-breakpoint
CREATE INDEX `instructor_profiles_is_featured_idx` ON `instructor_profiles` (`is_featured`);--> statement-breakpoint
CREATE INDEX `lead_submissions_type_idx` ON `lead_submissions` (`type`);--> statement-breakpoint
CREATE INDEX `lead_submissions_status_idx` ON `lead_submissions` (`status`);--> statement-breakpoint
CREATE INDEX `lead_submissions_email_idx` ON `lead_submissions` (`email`);--> statement-breakpoint
CREATE INDEX `lead_submissions_assigned_to_idx` ON `lead_submissions` (`assigned_to`);--> statement-breakpoint
CREATE INDEX `lead_submissions_created_at_idx` ON `lead_submissions` (`created_at`);--> statement-breakpoint
CREATE INDEX `media_assets_type_idx` ON `media_assets` (`type`);--> statement-breakpoint
CREATE INDEX `media_assets_storage_provider_idx` ON `media_assets` (`storage_provider`);--> statement-breakpoint
CREATE INDEX `media_assets_uploaded_by_idx` ON `media_assets` (`uploaded_by`);--> statement-breakpoint
CREATE INDEX `media_assets_uploaded_at_idx` ON `media_assets` (`uploaded_at`);--> statement-breakpoint
CREATE INDEX `notifications_user_id_idx` ON `notifications` (`user_id`);--> statement-breakpoint
CREATE INDEX `notifications_read_idx` ON `notifications` (`read`);--> statement-breakpoint
CREATE INDEX `notifications_user_read_idx` ON `notifications` (`user_id`,`read`);--> statement-breakpoint
CREATE INDEX `notifications_created_at_idx` ON `notifications` (`created_at`);--> statement-breakpoint
CREATE INDEX `cart_items_cart_id_idx` ON `cart_items` (`cart_id`);--> statement-breakpoint
CREATE INDEX `cart_items_course_id_idx` ON `cart_items` (`course_id`);--> statement-breakpoint
CREATE INDEX `carts_updated_at_idx` ON `carts` (`updated_at`);--> statement-breakpoint
CREATE INDEX `coupon_redemptions_coupon_id_idx` ON `coupon_redemptions` (`coupon_id`);--> statement-breakpoint
CREATE INDEX `coupon_redemptions_order_id_idx` ON `coupon_redemptions` (`order_id`);--> statement-breakpoint
CREATE INDEX `coupon_redemptions_user_id_idx` ON `coupon_redemptions` (`user_id`);--> statement-breakpoint
CREATE INDEX `coupons_active_idx` ON `coupons` (`active`);--> statement-breakpoint
CREATE INDEX `coupons_expires_at_idx` ON `coupons` (`expires_at`);--> statement-breakpoint
CREATE INDEX `order_items_order_id_idx` ON `order_items` (`order_id`);--> statement-breakpoint
CREATE INDEX `order_items_course_id_idx` ON `order_items` (`course_id`);--> statement-breakpoint
CREATE INDEX `orders_student_id_idx` ON `orders` (`student_id`);--> statement-breakpoint
CREATE INDEX `orders_status_idx` ON `orders` (`status`);--> statement-breakpoint
CREATE INDEX `orders_payment_status_idx` ON `orders` (`payment_status`);--> statement-breakpoint
CREATE INDEX `orders_created_at_idx` ON `orders` (`created_at`);--> statement-breakpoint
CREATE INDEX `orders_coupon_id_idx` ON `orders` (`coupon_id`);--> statement-breakpoint
CREATE INDEX `payments_order_id_idx` ON `payments` (`order_id`);--> statement-breakpoint
CREATE INDEX `payments_method_idx` ON `payments` (`method`);--> statement-breakpoint
CREATE INDEX `payments_status_idx` ON `payments` (`status`);--> statement-breakpoint
CREATE INDEX `payments_reviewed_by_idx` ON `payments` (`reviewed_by`);--> statement-breakpoint
CREATE INDEX `payments_submitted_at_idx` ON `payments` (`submitted_at`);--> statement-breakpoint
CREATE INDEX `push_subscriptions_user_id_idx` ON `push_subscriptions` (`user_id`);--> statement-breakpoint
CREATE INDEX `push_subscriptions_created_at_idx` ON `push_subscriptions` (`created_at`);--> statement-breakpoint
CREATE INDEX `lesson_answers_question_id_idx` ON `lesson_answers` (`question_id`);--> statement-breakpoint
CREATE INDEX `lesson_answers_author_id_idx` ON `lesson_answers` (`author_id`);--> statement-breakpoint
CREATE INDEX `lesson_answers_is_instructor_answer_idx` ON `lesson_answers` (`is_instructor_answer`);--> statement-breakpoint
CREATE INDEX `lesson_answers_is_accepted_idx` ON `lesson_answers` (`is_accepted`);--> statement-breakpoint
CREATE INDEX `lesson_answers_created_at_idx` ON `lesson_answers` (`created_at`);--> statement-breakpoint
CREATE INDEX `lesson_questions_course_id_idx` ON `lesson_questions` (`course_id`);--> statement-breakpoint
CREATE INDEX `lesson_questions_lesson_id_idx` ON `lesson_questions` (`lesson_id`);--> statement-breakpoint
CREATE INDEX `lesson_questions_student_id_idx` ON `lesson_questions` (`student_id`);--> statement-breakpoint
CREATE INDEX `lesson_questions_is_resolved_idx` ON `lesson_questions` (`is_resolved`);--> statement-breakpoint
CREATE INDEX `lesson_questions_created_at_idx` ON `lesson_questions` (`created_at`);--> statement-breakpoint
CREATE INDEX `student_notes_student_id_idx` ON `student_notes` (`student_id`);--> statement-breakpoint
CREATE INDEX `student_notes_course_id_idx` ON `student_notes` (`course_id`);--> statement-breakpoint
CREATE INDEX `student_notes_lesson_id_idx` ON `student_notes` (`lesson_id`);--> statement-breakpoint
CREATE INDEX `student_notes_student_id_course_id_idx` ON `student_notes` (`student_id`,`course_id`);--> statement-breakpoint
CREATE INDEX `student_notes_created_at_idx` ON `student_notes` (`created_at`);--> statement-breakpoint
CREATE INDEX `reviews_course_id_idx` ON `reviews` (`course_id`);--> statement-breakpoint
CREATE INDEX `reviews_student_id_idx` ON `reviews` (`student_id`);--> statement-breakpoint
CREATE INDEX `reviews_status_idx` ON `reviews` (`status`);--> statement-breakpoint
CREATE INDEX `reviews_verified_purchase_idx` ON `reviews` (`verified_purchase`);--> statement-breakpoint
CREATE INDEX `reviews_created_at_idx` ON `reviews` (`created_at`);--> statement-breakpoint
CREATE INDEX `site_settings_group_idx` ON `site_settings` (`group`);--> statement-breakpoint
CREATE INDEX `site_settings_is_public_idx` ON `site_settings` (`is_public`);--> statement-breakpoint
CREATE INDEX `site_settings_updated_at_idx` ON `site_settings` (`updated_at`);--> statement-breakpoint
CREATE INDEX `app_users_status_idx` ON `app_users` (`status`);--> statement-breakpoint
CREATE INDEX `auth_tokens_user_id_idx` ON `auth_tokens` (`user_id`);--> statement-breakpoint
CREATE INDEX `auth_tokens_type_idx` ON `auth_tokens` (`type`);--> statement-breakpoint
CREATE INDEX `sessions_user_id_idx` ON `sessions` (`user_id`);--> statement-breakpoint
CREATE INDEX `sessions_expires_at_idx` ON `sessions` (`expires_at`);--> statement-breakpoint
CREATE INDEX `user_roles_user_id_idx` ON `user_roles` (`user_id`);--> statement-breakpoint
CREATE INDEX `user_roles_role_id_idx` ON `user_roles` (`role_id`);