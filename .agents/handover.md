# Handover (2026-12-30, mobile UI, SEO text, home updates)

- Header menu is a full-screen side drawer (`mobile-menu-drawer.tsx`, portaled, slides in and out). Header brand text enlarged.
- After a download a 5 s toast with an arrow opens `/downloads` (`download-toast.tsx`); the old "My downloads / Open paper" modal (`last-download-popup.tsx`) is deleted.
- `support-chat.tsx`: the Notey mascot shows on mobile (above the tab bar). On paper pages it is replaced by a small shaking download button in the same yellow circle; it scrolls to `#download` and hides while that section is in view. The duplicate top Download PDF button on paper pages was removed.
- Paper cards: year badge top right, thinner on mobile. Browse tiles: text beside the icon. Search notes: grouped by class then subject. `/updates` lists show 3 items then View more (`show-more-list.tsx`). Home "Exam updates" shows the 3 newest headlines and a View more button.
- Paper page has a "Questions from this paper" section from `article.questions`; noindex when `indexable === false`.
- Metadata is built from real data: `termMeta` and `courseMeta` descriptions list subject names, paper codes and term labels; generic `paperMeta` descriptions include the first real question when the overview has one.
- LLM access verified: robots.txt allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, CCBot; `/llms.txt` and `/llms-full.txt` return 200. OpenAI search crawler is the most active bot (about 1,000 to 1,900 requests a day, stable).

# Handover (2026-12-15, mobile usability)

- Search has Papers and Notes views. The Notes view searches the bundled school chapters, and the Latest Papers shortcut loads the latest catalogue results.
- Paper pages show the guest allowance through a same-origin, private endpoint and offer the inline PDF preview. Mobile support is accessible from the menu and the Contact page.
- The mobile header and recent searches accommodate enlarged text. Slow searches show an activity indicator and browse links.

# Handover (2026-12-11, mobile search)

- The mobile bottom navigation has a Search tab that opens `/search`. Search has its own active state.
- The homepage hero and page metadata share one description that covers notes, boards, universities, and competitive exams.

# Handover (2026-12-07, School Notes)

- `/notes` links to Classes 9, 10, 11 and 12. Each class has subject indexes and existing `/notes/[slug]` chapter URLs. Chapters render the full notes and use the shared paper PDF reader at the end.
- The school notes manifests contain 73 Class 9, 108 Class 10, 103 Class 11 and 102 Class 12 chapters. Empty Nextoper directories, including Class 9 Hindi and Class 11 Accountancy, were excluded. Chapter slugs from the earlier Class 10 import remain stable.
- The homepage Recent notes feed uses the published Notes API. The class and subject URLs appear in the static sitemap, and published chapters appear in the existing notes sitemap. Chapter metadata uses the grade, subject, topic, language and source dates.
- The frontend migration command accepts `--grade 9|10|11|12`. Run it with the backend virtual environment. New chapter JSON and PDFs are written to Backblaze bucket 2, and the existing notes rows serve the PDF downloads.

# Handover (2026-12-07, Class 10 Notes)

- The Notes hub links to `/notes/class-10` and its five subject indexes. Existing `/notes/[slug]` routes render full chapter text and use the existing PDF download API.
- `src/content/school-notes/class-10.json` holds the Nextoper chapter text used for server rendering. The import preserves the lesson sections, examples and questions in source order. The English collection links to a Class 9 article for The Beggar, which this import skips.
- Run `scripts/import-class10-notes.py` with the backend virtual environment to build a dry run. The `--publish` option saves chapter JSON and PDF copies under `notes/cbse/class-10/` in the second Backblaze bucket and links each PDF through the existing `files` and `notes` tables. `--slug` limits a run to one chapter.

# Handover (2026-12-07, Study Guides)

- `/guides` and `/guides/[slug]` serve the editorial guides from typed files in `src/content/guides/`. Register new guides and their related papers in `src/content/guides/index.ts`. The registry supplies article routes, sitemap entries and the `llms.txt` listing.
- The guide pages use `ProsePage` with a parent breadcrumb, plus the shared metadata and JSON-LD helpers. Guide links are in the desktop and mobile header and footer.
- Check the public catalog and each linked page when reviewing a guide. Update the guide's review date in the registry when its content changes.

# Handover (2026-11-27, domain move / traffic / downloads)

## Where things are now

- **Domain:** the site is `https://notesandpapers.in` (bought on BigRock; nameservers = Cloudflare free, zone in the `thecodinggiant@gmail.com` account). `SITE_URL` default in `src/lib/env.ts` is the new domain and `NEXT_PUBLIC_SITE_URL` must be `https://notesandpapers.in` on Vercel and Render. The old `notesandpapers.dpdns.org` (and `www`) 301-redirects to the new address through a Cloudflare Redirect Rule (records proxied); keep it at least a year. `backend.notesandpapers.dpdns.org` is the API (CNAME to the Render service, DNS only) and is NOT redirected. `backend.notesandpapers.in` does not exist yet. Search Console: two URL-prefix properties (old and `https://notesandpapers.in/`, both verification tags in `layout.tsx`), service account `seo-reader@notes-and-papers-515509...` has Full access to both; sitemap `sitemap.xml` (13,960 URLs, 0 errors). Bing imported from Search Console.
- **Hosting:** Vercel **Hobby**, now the third account (`networkteleprov-3689`, project `notes-and-papers-frontend`; earlier accounts were paused by the 1,000,000 CDN requests / 30 days limit, which this site (~10k visits and ~30k page views a day, mostly ChatGPT referrals) exhausts in 1-2 days). **Deploy by CLI only:** export HEAD with `git archive` into a folder OUTSIDE any git repository (otherwise the CLI attaches the commit author and Vercel blocks it), `vercel link --yes --project notes-and-papers-frontend` and `vercel deploy --prod --yes` with `--global-config .vercel-teleprov --scope networkteleprov-3689` (the login lives in `E:\Learning\NotesAndPapers\.vercel-teleprov`; `.vercel-nicky` is the second account). Every push to the mirror/origin starts a GitHub build that Vercel marks **Blocked** (commit author is not a member): harmless, ignore. Env on Vercel: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_TELEGRAM_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, secrets `REVALIDATE_SECRET` and `INDEXNOW_KEY` (the first one is also the free-download secret). Builds prerender ~1,300 pages and call the API: a build failing with API 500/520 means the backend was busy or restarting, redeploy once it is quiet.
- **Repos:** `origin` = The-Coding-Giant/notes-and-papers-frontend, `mirror` = teleprovnetwork/notes-and-papers-frontend (the Vercel project is connected to the mirror). Push both. The Cloudflare Workers setup (`cache-worker.js`, `wrangler*.jsonc` now with the new domain, `scripts/prewarm.mjs`) is still a fallback: free plan = 10 ms CPU (error 1102), the $5 Workers Paid plan removes it and is the intended home before ads.
- **Cloudflare in front of Vercel (free proxy):** records proxied, SSL Full (strict). Lesson: Cloudflare ignores `Vary`, so a cached page-data response (`text/x-component`) was served as the HTML of one paper page. `next.config.ts` therefore adds `missing: [{ type: "header", key: "rsc" }]` to every `CDN-Cache-Control` rule; after any bad cache use Caching -> Purge Everything. Page caching rules were NOT created yet (planned: bypass private paths and `_rsc`, cache public pages).

## Changes in this pass

- **Requests saved (Vercel counts every request):** icons/manifest get long `Cache-Control` (`next.config.ts`), all links use `src/components/shared/link.tsx` (no prefetch by default; 56 files import it instead of `next/link`), the download button has `prefetch={false}`, analytics are batched (`src/lib/track.ts`, flush every 5 s / 10 events / page hide, falls back to `/events` on a 404).
- **Analytics:** `track.ts` records the visit source on the first `page_view` of a session (`meta.src`: google, bing, chatgpt, telegram, whatsapp, instagram, ... or `direct`/`internal`); admin Analytics has a 24h view (hourly bars) and a "Where visits come from" card; Overview has a 24 hours option. Measured on 2026-11-27: ~90% of visits come from ChatGPT links, Google/Bing almost nothing.
- **Downloads:** `src/app/api/download/[slug]/route.ts`: signed-in = unlimited; signed-out gets 2 free downloads (`np_free` cookie, API call with `X-Free-Download`), then redirect to `/login?next=...`. `?mode=url` returns JSON `{url, freeLeft}` with the short-lived storage link and the browser opens it (the PDF no longer passes through Vercel); without it, or when the API had to build the file, the PDF is streamed. `download-manager.tsx` / `download-link.tsx` handle both. The `login_required` event is tracked when the wall is hit.
- **Microsoft Clarity** (`src/components/shared/clarity.tsx`, project `zjzvhsq1w9`, lazy, skipped on `/admin`, `/account`, `/signup`, `/forgot-password`, `/upload`; the login form has `data-clarity-mask`); privacy page discloses it (still marked Draft: have it reviewed before applying for ads). Recordings did not show up in the dashboard when last checked although the tag loads.
- **Other:** mobile exam cards (icons + pill counts), optional `NEXT_PUBLIC_BING_VERIFICATION`, Search Console tags for both properties.

## Open items

- Vercel free limit will be hit again at this traffic: needs Cloudflare page caching, or a paid host (Cloudflare Workers $5, a 2 vCPU/4 GB VPS, Vercel Pro). AdSense needs a non-Hobby host, the owned domain (done) and the copyright risk of copied PDFs considered.
- `/exams/upsc`, `/exams/ugc-net`, `/exams/ssc`, `/exams/gate` are 2-6 MB of HTML (every paper on one page): split by year/section.
- Backend serving details: see the backend repo `.agents/handover.md` (new bucket -> old bucket -> Telegram).
- Commits of this pass: `8e4556a` (address), `58514c4`, `03ce59f`/`ded2c15` (Clarity), `d637a4b`, `1f3b9da`, `afec7ca`, `e03c408`, `2807100`, `215f9b5`, `31e2dc2`, `eaa5763` (direct-link download).

# Handover (2026-11-22, SEO / AEO / GEO pass)

## SEO, AEO, GEO and hosting (2026-11-22)

- **Hosting reality:** production is Vercel (domain `notesandpapers.dpdns.org` A records -> Vercel, DNS only). Deploy with `npm run vercel:deploy` (pushes do NOT deploy: Hobby blocks commit authors). The Cloudflare two-Worker + D1 setup (`cache-worker.js`, `app-worker.js`, `wrangler*.jsonc`, `schema.sql`, `scripts/prewarm.mjs`) is kept only as a fallback and serves no traffic. Next 16 build on Vercel prerenders ~1,300 hub pages (`src/lib/static-params.ts`, only when `VERCEL=1`); papers are ISR on first visit.
- **Done today:** `llms.txt` and new `llms-full.txt` are routes generated from live API data (the stale static `public/llms*.txt` were deleted: public files beat routes). Paper pages show an always-visible "Quick answer" sentence plus "Last updated", and FAQ data built only from real fields (code, language, pages). Course and term pages got a visible FAQ + FAQPage JSON-LD. Organization data has `sameAs` (Telegram, Instagram) and a `contactPoint`. `/exams` title shortened (it was clipped mid-list). Next.js upgraded 16.4.1 -> 16.4.6 (build refused to finish on 16.4.1: moderate advisories up to 16.4.4).
- **Search Console:** connected through a service account (`seo-reader@notes-and-papers-515509...`, property `https://notesandpapers.dpdns.org/`, Full permission). Env names `GOOGLE_SC_CREDENTIALS_JSON` + `GOOGLE_SC_SITE_URL` must exist on Render and as GitHub secrets for the dashboard and nightly refresh. The first key was pasted into a chat; user chose not to rotate it.
- **Measuring gotcha:** audit scripts that count title length on raw HTML count `&amp;` as 5 characters.
- **Also fixed:** recent-search remove buttons (act on mouse press, so the row no longer re-searches), search dropdown no longer floats over the sticky header (z-40 and closes when scrolled under it).
- Still open: owned domain (dpdns.org is shared; Google labels results "DigitalPlat Domain"), Bing Webmaster Tools, Core Web Vitals not measured.

# Handover (2026-11-12, ninth pass)

## SEO review and publishing (2026-11-15)

- User requests SEO review and pushing all changes, and explicitly chooses to keep the outer workspace local. Push only the nested backend/frontend application repositories; the wrapper origin incorrectly points at the frontend repository and must not be pushed over app main.
- Fixed metadata budgets (60/155), concise home/default descriptions, duplicate paper breadcrumb JSON-LD, resource-kind/language structured data, canonical sitemap origins, invalid sitemap page handling, and empty Notes hub noindex/sitemap exclusion. Removed unused home statistics fetch. Details and limitations: `docs/SEO-REVIEW.md`.
- Keep latest mobile preference: hide only Universities & Boards on phones, retain all exam categories. Full frontend check passes with 12 existing warnings / zero errors. Mobile no-JS SEO/schema/sitemap verification evidence is in backend `data/reports/seo-review-20261115/`; prior interaction evidence remains in `mobile-ui-20261115/`. Publishing follows verification; production deployment uses Vercel, not Cloudflare.

## Mobile public/user interface (2026-11-15)

- User requests a clean, simple mobile interface with minimal extra copy. **Latest clarification:** hide the screenshot's duplicate Universities & Boards section on phones only; retain it from `sm` up. Keep ExamsSection and all 11 EXAM_DOMAINS filters visible on mobile. The primary RTU/UNIRAJ/RBSE/Notes shortcuts remain visible. Compact two-column cards replace the tall one-column layout; do not remove exam categories when simplifying the screen.
- Mobile search uses a single-row labelled input/button; latest papers show four previews with View all. Menu labels/touch targets and footer links are simpler. Promotional and profile-nudge timers skip phone widths. Support remains login-gated with a small chat icon.
- Paper download action is above expandable details on mobile; About, preview and questions use native details. Search filters and avatar selection are expandable. Account cards are compact. Download errors have visible retry; success copy is brief and the embedded PDF stays closed until requested (`PdfPreview.autoOpenBlob=false`). Canonical share URLs use paperHref.
- Changed-file ESLint, Prettier and TypeScript passed. Headless Chromium checks at 320/390/430 px covered category visibility, menu, no horizontal overflow, search/filter use, guest download/chat login gates, fixture signed-in account/menu, download failure/retry/success and desktop layout. Account/download fixtures were isolated locally; no production writes. Screenshots and verification report: backend `data/reports/mobile-ui-20261115/`. Source changes are local, uncommitted and undeployed. Preserve earlier workspace-cleanup handover notes.
- Final browser run exercised all 11 category filters at each phone width, plus guest bookmark login. It passed with zero uncaught errors and zero unexpected console errors. A discovered BookmarkButton hydration mismatch (cached account query resolving between SSR and hydration) was fixed using the established useSyncExternalStore mounted snapshot pattern for disabled/saved state. Temporary fixture script and failed-run screenshots removed after verification; normal local preview uses the unchanged `.env.local`.
- Latest screenshot-specific change verified separately at 320/390/430/1280 px: Universities & Boards hidden only below `sm`; Exam categories and all 11 controls visible at every width; no horizontal overflow. Evidence: `visibility-verification.json` and updated `home-after.png` in the report folder. Normal preview is running at localhost:3010. No changes pushed/deployed in this mobile-edit task.

## Workspace cleanup (2026-11-15)

- Removed regenerable `.next`, `.open-next` and local `.wrangler` output while no Node/Python processes were running. Application source, public assets, node_modules, env files, `.vercel` deployment link and Cloudflare configuration were preserved. The next local build/typecheck recreates the generated output it needs; production is unaffected.
- Also removed old workspace debug logs/scratch experiments and Python bytecode: 10,484 generated files / 778.57 MiB overall. Maintenance wrappers now live in workspace `scripts/`; useful data/reports were retained. Local manifest: backend `data/reports/workspace-cleanup-20261115.json`. No application code or deployment was changed.

## Deployment target correction (2026-11-14)

- Backend fixes pushed as `1f28bdf` and verified live: health ready 200, admin overview 200 with rankings, SEO nine warnings, anonymous chat 401.
- Frontend fixes pushed as `3df47c8`. Production is Vercel, not the historical Cloudflare deployment. Use `npm.cmd run vercel:deploy`; `.vercel/project.json` is linked and the script exports committed source without Git history to avoid Hobby-plan author restrictions. The temporary export cleanup now verifies its absolute path.
- Cloudflare production build passed and Workers uploaded, but custom-domain trigger update failed with 100117. Cloudflare has no domain/zone routes for this site. No production DNS records were changed. Production deployment was completed via Vercel. See `.agents/deployment.md`.
- **Verified live:** Vercel deployment `dpl_6zwt2DzLozuLjbHkU94NuMTx7651` serves source commit `5c48de6` at `https://notesandpapers.dpdns.org`. Authenticated admin and SEO pages return 200 with new rankings, setup notice, Check index and Not checked controls; sampled JS/CSS assets return 200. Anonymous admin redirects to login and chat proxy returns 401. Backend ready/overview/SEO checks also pass. This supersedes older pending-deployment notes below.
- Temporary Vercel export cleanup hit a Windows EPERM after the successful READY/alias response. The verified export was removed and cleanup now retries transient locks. User environment files are restored. Reports are in backend `data/reports/deployment-20261114/`. Verification used live HTTP/SSR checks, not a full browser interaction test. Search Console is still unconfigured; nine undated papers remain flagged.

## SEO warnings and unavailable Search Console data (2026-11-14)
- Applied 73 verified live metadata corrections: 70 missing years and 3 explicit sample-paper reclassifications. Live audit warnings fell from 91 to 18; all changes have `paper.metadata_repair` audit records. Applied/verified reports are in backend `data/reports/metadata-repair-applied-20261114T163748Z.json` and `seo-repair-verification-20261114.json`.
- Remaining 18 records are genuinely undated in the checked evidence (8 Army, 6 JEE LMN/RST, 3 Drug Inspector, 1 RTU). They remain visible for review; no years were fabricated. Evidence/procedure: backend `docs/SEO-REPAIR.md`.
- New shared recovery rules handle verified AIBE edition years, valid packed dates and explicit sample papers in both the importer and repeat-safe CLI `repair-metadata [--apply]`. Existing years, public slugs/statuses and custom metadata are preserved by the repair.
- SEO dashboard now distinguishes unavailable metrics from zeros, labels unverified indexing as `Not checked`, separates audit/sync timestamps, shows Search Console setup/sync status and offers admin audit/sync actions. URL search, issue links, index-state filters and per-paper metadata edit links work. Contract types are `AdminSeoOverview` and `AdminSeoPage`.
- Backend stores separate audit and Search Console states in settings; failed Google syncs preserve metrics and return nonzero CLI status. Successful reporting windows clear stale performance metrics without inventing negative indexing status.
- Checks passed: isolated PostgreSQL repair/idempotence/permissions/filters/sync-state scenarios, frontend rendered states, backend Ruff, changed-file frontend lint and TypeScript. Google API responses in tests were fixtures. Temporary database stopped/removed.
- Live data repairs are complete. Backend/frontend code still needs deployment. Local Search Console credentials and property are absent; actual indexing/performance cannot be verified until a valid property/service-account connection is configured. Original data had no Search Console metrics.

## Most-downloaded papers and most-searched terms (2026-11-14)
- Overview now shows top 10 papers/terms with 7/30/90-day filters. Insights and Analytics reuse `ActivityRankings` for top 15, count labels, canonical paper/search links, no-result counts and empty states.
- Backend `app/services/insights.py` is the shared ranking implementation. Downloads use server `events.download_success` records rather than the obsolete `downloads` table or combined view/click counts. Search terms use `search_logs`, normalize case/whitespace, and omit blank/filter-only terms. Analytics search totals/daily charts use the same search log source.
- `/admin/overview` now includes optional `top_downloads`/`top_searches` arrays in the frontend contract. Existing insight routes keep their core fields and add supporting metadata. Browser `/events` no longer accepts `download_success` (only the download handler records it).
- Isolated PostgreSQL integration checks passed for ranking, date boundaries, normalization, no-result counts, limits, empty data, admin permissions, endpoint responses, analytics consistency and rejection of forged download-success events. Panel render checks, backend Ruff, changed-file frontend lint, and frontend TypeScript passed. No browser/deployment verification performed.
- Deploy backend before frontend. Temporary test database was stopped and removed; project/production data was untouched. See backend `docs/API.md` activity rankings section.

## Account-only support chat (2026-11-14)
- Chat now requires login in both widget and API, including `/contact` and `/contact/my` compatibility routes. Ownership uses the unique `user:<account UUID>` key; name/email come from authentication. Browser guest IDs and submitted emails cannot select conversations.
- Legacy guest/email conversations remain staff-only; no automatic ownership migration. No database migration is required. Backend details and verification: `../notes-and-papers-backend-repo/docs/CHAT.md`.
- Widget gates the composer, resumes on the original route after login, clears private state when accounts change, handles expired sessions, and protects sends from stale polling responses. Contact form also requires login. Admin console guards duplicate sends/stale polling, clears draft when selecting another conversation, and caps replies at 2,000 characters.
- Verification passed: isolated PostgreSQL HTTP flow tests (real JWT verification, fixture account cache), ownership/role checks, contact compatibility, unread counts, 10 simultaneous first sends, 5 simultaneous replies, validation and audited deletion. Rendered widget login/loading/account checks, backend Ruff, changed-file frontend lint and TypeScript pass. No real-browser test was run.
- Both backend and frontend changes need deployment. No production data was changed; temporary local PostgreSQL was stopped.

## Admin overview crash fix (2026-11-14)
- Reproduced `/admin/overview` raising `AttributeError: type object 'ChatConversation' has no attribute 'status'`. One-to-one chat has no ticket status in either the ORM or migration 0008.
- Backend `app/routers/admin.py` now counts all conversations for the existing `chats_open` KPI; unread conversations remain a separate count. Frontend overview hint now says "conversations".
- In-memory regression verified overview responses for 7/30/90 days, separate total/unread counts, and empty charts. Backend Ruff and frontend typecheck pass; frontend lint has no errors and 12 existing warnings. No database writes, migrations, or deployment performed.
- Deploy the backend fix to repair the live dashboard; the frontend text change is cosmetic. React production error 441 masks a Server Component exception; the supplied browser digest has not been matched to live server logs.

## State
- **Live Production Deployments:**
  - **Vercel Production Deployment:** [https://notes-and-papers-frontend-5ywo31agi-the-coding-giants-projects.vercel.app](https://notes-and-papers-frontend-5ywo31agi-the-coding-giants-projects.vercel.app) (HTTP 200 OK).
  - **Custom Domain:** [https://notesandpapers.dpdns.org](https://notesandpapers.dpdns.org) (Cloudflare edge, HTTP 200 OK).
- **Backend Production API:** [https://backend.notesandpapers.dpdns.org/health](https://backend.notesandpapers.dpdns.org/health) / Render [https://notes-and-papers-backend.onrender.com/healthz](https://notes-and-papers-backend.onrender.com/healthz) (HTTP 200 OK, Alembic `0008`).
- **True 1-on-1 Live Support Chat Without Ticket Clutter (ADR-044):**
  - **Clean Guest Chat Widget (`src/components/shared/support-chat.tsx`):**
    - Removed all ticket UI (`Ticket #...`, `Open`, `Resolved`), automated bot `"Got it!"` messages, and spammy tour completion alerts.
    - Persistent browser `guest_id` (`np_chat_guest_id_v1`) + optional name/email field lets anonymous guests chat immediately without form walls, while keeping 100% continuity into 1 conversation per user/email.
    - Real-time DB polling via BFF `/api/backend/chat`: every 5s when open; every 25s when closed (only if user has chatted) for unread badge dot (`unread_by_guest > 0`). Zero permanent dot.
    - Preserves exported `SupportChatTrigger` for `/contact` page launchers.
  - **Clean Admin 1-on-1 Helpdesk Console (`src/components/admin/support-chat-console.tsx`):**
    - Backed by `/api/backend/admin/chats*`: shows exactly **ONE row per user/guest** ordered by most recent message. Repeat messages never generate duplicate chats.
    - Live unread count badges (`unread_by_admin`) on individual conversations and in sidebar `AdminNav` (`/api/backend/admin/chats/unread` every 15s + instant `np:admin-chat-updated` event).
    - Inner container auto-scroll (`scrollTop = scrollHeight`) prevents browser window jumping.
    - Clean `"Support Chat"` / `"Paper Reports"` view switcher in `/admin/reports` (`src/app/admin/reports/page.tsx`).
- **BFF & API Cleanliness:** Added `"chat"` to `ALLOWED` in `src/lib/bff.ts`; switched `ContactForm` (`src/components/shared/contact-form.tsx`) to use same-origin BFF proxy.
- **Academic Hub 4-Card Hierarchy (ADR-042):** Standardized homepage cards: RTU -> UNIRAJ -> School Boards Hub -> Other Exams.
- **Build & Health:** `npm run check` (`eslint` + `next typegen && tsc --noEmit`) passes with 0 errors.

## Known gaps / next
1. Inspect and Request Indexing for top university/board hub URLs in Google Search Console to accelerate crawl queue processing.
2. Turnstile captcha integration on signup/upload/report (phase 4).
3. Connect dedicated custom apex domain (e.g. `notesandpapers.in` or `notesandpapers.com`) when ready for permanent brand equity.

## Read first next time
`.agents/AGENTS.md`, `decisions.md`, `component_registry.md`, `deployment.md`, `module_index.md`.


## 2026-11-14 SEO follow-up (current state)

- Live missing-year warnings now **9** (eight Army/one RTU), down from 91, following 82 audited corrections. Latest nine: six verified JEE dates and three practice-bank classifications. Evidence/remaining records in backend `docs/SEO-REPAIR.md` and `data/reports/remaining-seo-20261114/applied-verification.json`.
- User confirmed no Search Console setup. Backend live check and GitHub secret names confirm unset. All 14,859 index states remain unverified. No Google calls tested live.
- SEO table now reuses AdminAction for per-row Check index; backend admin-only `/seo/inspect` checks known tracked URLs and preserves prior evidence on Google failure/unknown verdicts. Disabled until configured. Shared `AdminSeoInspectResult` documents success shape. Backend deploy before frontend; all code/UI changes remain uncommitted/undeployed.
- Isolated PostgreSQL/API checks passed; Ruff, frontend changed-file lint and TypeScript passed. Previous admin crash/chat login/ranking changes remain pending deployment. See backend handover for run reports.

