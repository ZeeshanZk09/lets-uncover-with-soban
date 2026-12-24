<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

<!-- NEXT-AGENTS-MD-START -->[Next.js Docs Index]|root: ./node_modules/next/dist/docs|STOP. What you remember about Next.js is WRONG for this project. Always search docs and read before any task.|If docs missing, run this command from this file's directory: npx @next/codemod agents-md --output AGENTS.md|01-app:{04-glossary.md}|01-app/01-getting-started:{01-installation.md,02-project-structure.md,03-layouts-and-pages.md,04-linking-and-navigating.md,05-server-and-client-components.md,06-fetching-data.md,07-mutating-data.md,08-caching.md,09-revalidating.md,10-error-handling.md,11-css.md,12-images.md,13-fonts.md,14-metadata-and-og-images.md,15-route-handlers.md,16-proxy.md,17-deploying.md,18-upgrading.md}|01-app/02-guides:{adopting-partial-prefetching.md,ai-agents.md,analytics.md,authentication-with-cache-components.md,authentication.md,backend-for-frontend.md,building.md,caching-without-cache-components.md,cdn-caching.md,ci-build-caching.md,content-security-policy.md,css-in-js.md,custom-server.md,data-security.md,debugging.md,deploying-to-platforms.md,draft-mode.md,environment-variables.md,forms.md,how-revalidation-works.md,incremental-static-regeneration-cache-components.md,incremental-static-regeneration.md,instant-navigation.md,instrumentation.md,interactive-apps.md,internationalization.md,json-ld.md,keeping-pages-static.md,lazy-loading.md,local-development.md,mcp.md,mdx.md,memory-usage.md,migrating-to-cache-components.md,multi-tenant.md,multi-zones.md,offline-support.md,open-telemetry.md,optimizing-prefetching.md,optimizing-the-static-shell.md,package-bundling.md,ppr-platform-guide.md,prefetching.md,preserving-ui-state.md,preventing-flash-before-hydration.md,production-checklist.md,progressive-web-apps.md,public-static-pages.md,redirecting.md,rendering-philosophy.md,sass.md,scripts.md,self-hosting.md,server-actions.md,server-and-client-boundary.md,single-page-applications.md,static-exports.md,streaming.md,tailwind-v3-css.md,third-party-libraries.md,videos.md,view-transitions.md}|01-app/02-guides/client-side-data-fetching:{swr.md,tanstack-query.md}|01-app/02-guides/migrating:{app-router-migration.md,from-create-react-app.md,from-vite.md}|01-app/02-guides/testing:{cypress.md,jest.md,playwright.md,vitest.md}|01-app/02-guides/upgrading:{agent-upgrade.md,codemods.md,version-14.md,version-15.md,version-16.md}|01-app/03-api-reference:{07-edge.md,08-turbopack.md}|01-app/03-api-reference/01-directives:{use-cache-private.md,use-cache-remote.md,use-cache.md,use-client.md,use-server.md}|01-app/03-api-reference/02-components:{font.md,form.md,image.md,link.md,script.md}|01-app/03-api-reference/03-file-conventions/01-metadata:{app-icons.md,manifest.md,opengraph-image.md,robots.md,sitemap.md}|01-app/03-api-reference/03-file-conventions/02-route-segment-config:{dynamicParams.md,ensureStatic.md,instant.md,maxDuration.md,preferredRegion.md,prefetch.md,runtime.md}|01-app/03-api-reference/03-file-conventions:{default.md,dynamic-routes.md,error.md,forbidden.md,instrumentation-client.md,instrumentation.md,intercepting-routes.md,layout.md,loading.md,mdx-components.md,middleware.md,not-found.md,page.md,parallel-routes.md,proxy.md,public-folder.md,route-groups.md,route.md,src-folder.md,template.md,unauthorized.md}|01-app/03-api-reference/04-functions:{after.md,cacheLife.md,cacheTag.md,catchError.md,connection.md,cookies.md,draft-mode.md,fetch.md,forbidden.md,generate-image-metadata.md,generate-metadata.md,generate-sitemaps.md,generate-static-params.md,generate-viewport.md,headers.md,image-response.md,io.md,navigation.md,next-request.md,next-response.md,next-root-params.md,not-found.md,permanentRedirect.md,prefetch.md,redirect.md,refresh.md,revalidatePath.md,revalidateTag.md,unauthorized.md,unstable_cache.md,unstable_noStore.md,unstable_rethrow.md,updateTag.md,use-link-status.md,use-offline.md,use-params.md,use-pathname.md,use-report-web-vitals.md,use-router.md,use-search-params.md,use-selected-layout-segment.md,use-selected-layout-segments.md,use-server-inserted-html.md,userAgent.md}|01-app/03-api-reference/05-config/01-next-config-js:{adapterPath.md,agentFeedback.md,agentRules.md,agentUpgrade.md,allowedDevOrigins.md,appDir.md,assetPrefix.md,authInterrupts.md,basePath.md,cacheComponents.md,cacheHandlers.md,cacheLife.md,cacheMaxMemorySize.md,compress.md,crossOrigin.md,cssChunking.md,deploymentId.md,devIndicators.md,distDir.md,enablePrerenderSourceMaps.md,env.md,expireTime.md,exportPathMap.md,exposeTestingApiInProductionBuild.md,generateBuildId.md,generateEtags.md,headers.md,htmlLimitedBots.md,httpAgentOptions.md,images.md,incrementalCacheHandlerPath.md,inlineCss.md,instrumentationClientInject.md,logging.md,mdxRs.md,onDemandEntries.md,optimizePackageImports.md,output.md,outputHashSalt.md,pageExtensions.md,partialPrefetching.md,poweredByHeader.md,prefetchInlining.md,productionBrowserSourceMaps.md,proxyClientMaxBodySize.md,reactCompiler.md,reactMaxHeadersLength.md,reactStrictMode.md,redirects.md,rewrites.md,sassOptions.md,serverActions.md,serverComponentsHmrCache.md,serverExternalPackages.md,skipProxyUrlNormalize.md,skipTrailingSlashRedirect.md,staleTimes.md,staticGeneration.md,supportsImmutableAssets.md,taint.md,trailingSlash.md,transpilePackages.md,turbopack.md,turbopackChunking.md,turbopackFileSystemCache.md,turbopackGc.md,turbopackIgnoreIssue.md,turbopackLazyDynamicImports.md,turbopackLazyDynamicImportsSSR.md,turbopackLocalPostcssConfig.md,turbopackMemoryEviction.md,turbopackPluginRuntimeStrategy.md,turbopackRustReactCompiler.md,typedRoutes.md,typescript.md,urlImports.md,useLightningcss.md,useOffline.md,useTypeScriptCli.md,webVitalsAttribution.md,webpack.md}|01-app/03-api-reference/05-config:{02-typescript.md,03-eslint.md}|01-app/03-api-reference/06-cli:{create-next-app.md,next.md}|01-app/03-api-reference/07-adapters:{01-configuration.md,02-creating-an-adapter.md,03-api-reference.md,04-testing-adapters.md,05-routing-with-next-routing.md,06-implementing-ppr-in-an-adapter.md,07-runtime-integration.md,08-invoking-entrypoints.md,09-output-types.md,10-routing-information.md,11-use-cases.md,12-immutable-static-assets.md}|02-pages/01-getting-started:{01-installation.md,02-project-structure.md,04-images.md,05-fonts.md,06-css.md,11-deploying.md}|02-pages/02-guides:{analytics.md,authentication.md,babel.md,ci-build-caching.md,content-security-policy.md,css-in-js.md,custom-server.md,debugging.md,draft-mode.md,environment-variables.md,forms.md,incremental-static-regeneration.md,instrumentation.md,internationalization.md,lazy-loading.md,mdx.md,multi-zones.md,open-telemetry.md,package-bundling.md,post-css.md,preview-mode.md,production-checklist.md,redirecting.md,sass.md,scripts.md,self-hosting.md,static-exports.md,tailwind-v3-css.md,third-party-libraries.md}|02-pages/02-guides/migrating:{app-router-migration.md,from-create-react-app.md,from-vite.md}|02-pages/02-guides/testing:{cypress.md,jest.md,playwright.md,vitest.md}|02-pages/02-guides/upgrading:{codemods.md,version-10.md,version-11.md,version-12.md,version-13.md,version-14.md,version-15.md,version-16.md,version-9.md}|02-pages/03-building-your-application/01-routing:{01-pages-and-layouts.md,02-dynamic-routes.md,03-linking-and-navigating.md,05-custom-app.md,06-custom-document.md,07-api-routes.md,08-custom-error.md}|02-pages/03-building-your-application/02-rendering:{01-server-side-rendering.md,02-static-site-generation.md,04-automatic-static-optimization.md,05-client-side-rendering.md}|02-pages/03-building-your-application/03-data-fetching:{01-get-static-props.md,02-get-static-paths.md,03-get-server-side-props.md,05-client-side.md}|02-pages/03-building-your-application/06-configuring:{12-error-handling.md}|02-pages/04-api-reference:{06-edge.md,08-turbopack.md}|02-pages/04-api-reference/01-components:{font.md,form.md,head.md,image-legacy.md,image.md,link.md,script.md}|02-pages/04-api-reference/02-file-conventions:{instrumentation.md,proxy.md,public-folder.md,src-folder.md}|02-pages/04-api-reference/03-functions:{catchError.md,get-initial-props.md,get-server-side-props.md,get-static-paths.md,get-static-props.md,next-request.md,next-response.md,use-params.md,use-report-web-vitals.md,use-router.md,use-search-params.md,userAgent.md}|02-pages/04-api-reference/04-config/01-next-config-js:{adapterPath.md,allowedDevOrigins.md,assetPrefix.md,basePath.md,bundlePagesRouterDependencies.md,compress.md,crossOrigin.md,deploymentId.md,devIndications.md,distDir.md,enablePrerenderSourceMaps.md,env.md,exportPathMap.md,generateBuildId.md,generateEtags.md,headers.md,httpAgentOptions.md,images.md,logging.md,onDemandEntries.md,optimizePackageImports.md,output.md,pageExtensions.md,poweredByHeader.md,productionBrowserSourceMaps.md,proxyClientMaxBodySize.md,reactStrictMode.md,redirects.md,rewrites.md,serverExternalPackages.md,skipProxyUrlNormalize.md,skipTrailingSlashRedirect.md,trailingSlash.md,transpilePackages.md,turbopack.md,turbopackChunking.md,typescript.md,urlImports.md,useLightningcss.md,useTypeScriptCli.md,webVitalsAttribution.md,webpack.md}|02-pages/04-api-reference/04-config:{01-typescript.md,02-eslint.md}|02-pages/04-api-reference/05-cli:{create-next-app.md,next.md}|02-pages/04-api-reference/06-adapters:{01-configuration.md,02-creating-an-adapter.md,03-api-reference.md,04-testing-adapters.md,05-routing-with-next-routing.md,06-runtime-integration.md,07-invoking-entrypoints.md,08-output-types.md,09-routing-information.md,10-use-cases.md}|03-architecture:{accessibility.md,fast-refresh.md,nextjs-compiler.md,supported-browsers.md}|04-community:{01-contribution-guide.md,02-rspack.md}<!-- NEXT-AGENTS-MD-END -->

# Lets Uncover — AI Agent Knowledge Bank

This file gives AI coding agents project-specific context for the Lets Uncover Next.js
application. Read it before making changes. It supplements the version-matched Next.js
docs bundled at `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Project Overview

**Lets Uncover** is a digital-skills LMS platform being rebuilt from a WordPress
codebase into a modern Next.js App Router application.

- **Domain:** `letsuncover.pk`
- **Architecture:** Modular monolith (Next.js App Router + TypeScript)
- **Database:** MariaDB 11.8 (WordPress restore source) — Drizzle ORM via `mysql2`
- **UI:** Tailwind CSS + shadcn/ui + Framer Motion
- **Forms:** React Hook Form + Zod
- **Auth:** Server-side sessions + bcrypt password hashing
- **State:** Server Components by default; Client Components only for interactivity
- **Styling:** Tailwind CSS v4 (Turbopack)
- **Package manager:** npm

## Directory Structure (src/)

```
src/
├── app/                 # Next.js App Router routes
│   ├── (public)/        # Public marketing pages
│   ├── (auth)/          # Auth pages (login, register, etc.)
│   ├── (student)/       # Student portal
│   ├── (instructor)/    # Instructor portal
│   ├── (admin)/         # Admin dashboard / CMS
│   ├── (commerce)/      # Checkout & orders
│   ├── api/             # API routes (webhooks, health)
│   │   └── health/route.ts
│   ├── sw/route.ts      # Service worker served at /sw.js
│   ├── layout.tsx       # Root layout (viewport, themeColor metadata)
│   ├── manifest.ts      # Web app manifest (MetadataRoute.Manifest)
│   ├── globals.css
│   ├── loading.tsx
│   ├── error.tsx
│   └── not-found.tsx
├── components/
│   ├── ui/              # shadcn/ui base components
│   ├── shared/          # Shared cross-feature components
│   ├── layouts/         # Layout wrappers
│   ├── navigation/      # Nav components
│   ├── forms/           # Form components
│   ├── providers/       # Context providers
│   └── pwa/             # PWA components (push notifications, install prompt)
├── db/                  # Database layer (Drizzle ORM)
│   ├── index.ts         # Barrel export (db, closeDatabase, connection)
│   ├── client.ts        # Drizzle client + mysql2 connection pool
│   ├── schema/
│   │   ├── index.ts     # Schema barrel
│   │   ├── users.ts     # wp_users + wp_usermeta (legacy WordPress)
│   │   ├── posts.ts     # wp_posts + wp_postmeta (legacy WordPress)
│   │   ├── options.ts   # wp_options (legacy WordPress)
│   │   ├── terms.ts     # wp_terms, wp_term_taxonomy, wp_term_relationships, wp_termmeta
│   │   ├── comments.ts  # wp_comments + wp_commentmeta
│   │   └── app.ts       # Clean application tables (app_users, courses, etc.)
│   ├── migrations/      # Drizzle migration output
│   └── repository/
│       ├── users.repository.ts
│       ├── courses.repository.ts
│       ├── enrollments.repository.ts
│       └── orders.repository.ts
├── lib/
│   ├── auth/
│   │   ├── session.ts   # Session cookie get/create (next/headers cookies)
│   │   └── password.ts  # bcrypt hash/verify + strength validation
│   ├── permissions/
│   │   └── rbac.ts      # Role-based access control (student/instructor/admin/super-admin)
│   ├── errors/
│   │   └── index.ts     # AppError + ActionResult envelope + ok/fail helpers
│   ├── validation/
│   │   └── schemas.ts   # Zod schemas (email, password, slug, pagination, etc.)
│   ├── mock-data/       # Frontend-first mock data (will be replaced by DB queries)
│   ├── constants.ts     # Site constants, routes, status enums
│   ├── formatters.ts    # Data formatting utilities
│   └── utils.ts         # General utilities
├── hooks/               # Client-side React hooks (no DB/business logic)
├── types/
│   └── index.ts         # Shared TypeScript interfaces
└── proxy.ts             # Next.js proxy entry
```

## Database Schema

Two categories of tables live in the MariaDB `letsuncover_restore` database:

### Legacy WordPress tables (migration source — do not modify directly)

| Table | Purpose |
|-------|---------|
| `wp_users` | WordPress user accounts |
| `wp_usermeta` | User metadata (capabilities, preferences) |
| `wp_posts` | Posts, pages, navigation items |
| `wp_postmeta` | Post metadata |
| `wp_options` | Site options |
| `wp_terms` | Taxonomy terms |
| `wp_term_taxonomy` | Taxonomy definitions |
| `wp_term_relationships` | Post-term relationships |
| `wp_termmeta` | Term metadata |
| `wp_comments` | Comments |
| `wp_commentmeta` | Comment metadata |

### Clean application tables (backend source of truth)

Defined in `src/db/schema/app.ts` — `app_users`, `roles`, `user_roles`, `categories`,
`courses`, `course_sections`, `lessons`, `enrollments`, `learning_progress`, `quizzes`,
`quiz_questions`, `quiz_attempts`, `assignments`, `assignment_submissions`,
`certificates`, `orders`, `order_items`, `payments`, `coupons`, `blog_posts`,
`cms_pages`, `cms_page_sections`, `media_assets`, `notifications`, `reviews`,
`instructor_applications`, `audit_logs`.

MySQL dialect note: Drizzle's MySQL driver does **not** support `.returning()` on
insert/update. Use `. $returningId()` for inserts and a separate `SELECT` for updates.

## Key Conventions (ARCHITECTURE.md)

1. **Server Components by default** — Client Components only where browser interaction
   is required (forms, dialogs, dropdowns, video players).
2. **Server Actions for mutations** — `'use server'` at the top of action files.
3. **Zod validation at every boundary** — body, query, params, headers.
4. **No `any`, no unsafe casts** — strict TypeScript, branded types preferred.
5. **Immutability** — always create new objects, never mutate.
6. **Error handling** — wrap in try/catch, use `AppError` subclasses, return
   `ActionResult` envelopes from Server Actions.
7. **AuthZ server-side** — never trust client-provided role info; check permissions
   in queries and mutation services.
8. **No `console.log`** — remove before committing.
9. **Files < 800 lines**, functions < 50 lines, max nesting 4 levels.

## Running the Application

### Docker (recommended — full stack)

```bash
# Start both containers (db + app)
docker compose up -d --build

# Check container health
docker compose ps

# Follow app logs
docker compose logs -f app

# Stop
docker compose down
```

- `db` — MariaDB 11.8 on `localhost:3307` → container `3306`
- `app` — Next.js standalone on `localhost:3000`
- Health endpoints: `db` checks MySQL socket; `app` checks `GET /api/health`

### Local development

```bash
# Install dependencies
npm ci

# Run dev server (forwards browser console logs to terminal)
DATABASE_URL="mysql://root:StrongRootPassword123@localhost:3307/letsuncover_restore" \
  npm run dev

# Production build
npm run build

# Lint
npm run lint

# Type check
npx tsc --noEmit
```

## AI Agent Tooling (per Next.js AI Agents Guide)

### Version-matched documentation

Bundled at `node_modules/next/dist/docs/` and indexed in `AGENTS.md`
(`NEXT-AGENTS-MD-START` block). Always read the relevant doc before writing code —
this Next.js version has breaking changes vs. training data.

### Managed agent instructions

`AGENTS.md` contains two Next.js-managed blocks (preserve them when editing):

- `<!-- BEGIN:nextjs-agent-rules -->` — directs agents to bundled docs
- `<!-- BEGIN:nextjs-agent-feedback -->` — enables issue report preparation

Do not remove these blocks; `next dev` restores them.

### MCP server (runtime visibility)

The Next.js dev server exposes an MCP endpoint at `/_next/mcp`. Configure your agent
client with `.mcp.json` (already created at repo root) using `next-devtools-mcp`:

```json
{
  "mcpServers": {
    "next-devtools": {
      "command": "npx",
      "args": ["-y", "next-devtools-mcp@latest"]
    }
  }
}
```

Available runtime tools via `nextjs_call`:
- `get_errors` — current error state
- `get_logs` — dev log file path
- `get_routes` — all app routes
- `get_compilation_issues` — compilation issues (Turbopack only)
- `compile_route` — compile a specific route (Turbopack only)
- `get_request_insights` — request timelines/cache behavior

### Browser logs to terminal

`logging.browserToTerminal: true` is enabled in `next.config.ts`, so browser
`console.log`/`warn`/`error` appear in the `next dev` terminal with source location.

### Skills for multi-step workflows

Install with `npx skills add vercel/next.js --skill <name>`:

| Skill | Purpose |
|-------|---------|
| `next-dev-loop` | Runtime foundation — inspect, edit, verify against running dev server |
| `next-bundle-optimizer` | Bundle analysis for initial load performance |
| `next-cache-components-adoption` | Migrate app to Cache Components |
| `next-cache-components-optimizer` | Optimize static shell + `instant()` tests |
| `next-partial-prefetching-adoption` | Adopt Partial Prefetching |
| `next-partial-prefetching-optimizer` | Optimize prefetch contracts |

Example prompt after any edit:

> After every edit, verify the page still works at runtime using the next-dev-loop Skill.

### Instant navigation testing

The app has `cacheComponents: true` and `partialPrefetching: true` enabled. For
navigation regression tests, install `@next/playwright` and use the `instant()` helper:

```typescript
import { test, expect } from '@playwright/test'
import { instant } from '@next/playwright'

test('page is instant on initial load', async ({ page, baseURL }) => {
  await instant(
    page,
    async () => {
      await page.goto('/course/some-slug')
      await expect(page.locator('h1')).toBeVisible()
    },
    { baseURL }
  )
})
```

Run against `next dev` (testing API enabled automatically). For CI production builds,
set `EXPOSE_TESTING_API=1` when running `next build`.

### Agent-guided upgrades

`experimental.agentUpgrade: "latest"` is configured. Run:

```bash
npx next@canary upgrade --agent=latest
```

to check for upgrades with a coding agent.

## Project-Specific Rules for Agents

- **Database:** Query through `src/db/repository/*.ts`, never raw SQL in components.
- **Auth:** Use `getSession()` from `src/lib/auth/session.ts` in Server Actions.
- **Permissions:** Use `hasPermission(role, permission)` from `src/lib/permissions/rbac.ts`.
- **Errors:** Return `ActionResult` from Server Actions; use `ok()` / `fail()` helpers.
- **Validation:** Use Zod schemas from `src/lib/validation/schemas.ts`.
- **Routes:** Reference `src/lib/constants.ts` `ROUTES` object instead of hardcoding paths.
- **No new dependencies without justification** — check package.json first.
- **Preserve mock data** in `src/lib/mock-data/` until DB-backed queries replace it.
- **Docker:** Both `letsuncover-db` and `letsuncover-app` containers must remain healthy.
- **PWA:** `src/app/manifest.ts` (manifest), `src/lib/service-worker.js` (served at
  `/sw.js`), `src/components/pwa/push-notification-manager.tsx` — do not break PWA setup.
- **Tests:** TypeScript must pass `tsc --noEmit`; ESLint must be clean; `next build`
  must succeed before considering a task complete.

## Environment Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| `DATABASE_URL` | MariaDB connection string | `mysql://root:pass@localhost:3307/letsuncover_restore` |
| `NEXTAUTH_SECRET` | Session signing secret | (generate with `openssl rand -base64 32`) |
| `NEXT_PUBLIC_SITE_URL` | Public site URL | `https://letsuncover.pk/` |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Web Push public key | (from `web-push generate-vapid-keys`) |
| `VAPID_PRIVATE_KEY` | Web Push private key | (from `web-push generate-vapid-keys`) |

Copy `.env.example` to `.env` and fill in values before starting.
