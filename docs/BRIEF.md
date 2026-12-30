# PART 1: MASTER BRIEF (send once)

## Role
Act as a senior product designer, frontend architect and technical SEO engineer. Build a production-quality, Vercel-deployable personal site for Sawgat Chhetri: one digital identity covering portfolio, case studies, engineering notes and contact. It is not a developer template or a SaaS landing page.

## Identity and positioning
- Name: Sawgat Chhetri
- Role: Backend & Applied AI Developer
- Location: India
- Seeking: internships and entry-level roles in Backend, Applied AI or Full-Stack engineering (India or remote)
- Philosophy: "Build systems that remain reliable when things go wrong."
- Positioning: reliable backend systems and practical AI applications, with emphasis on failure behaviour
- Focus: concurrent requests, network retries, database consistency, transaction integrity, slow query paths, background job failures, authentication and authorization boundaries, AI tools accessing application data, retrieval quality and evaluation
- Background: Diploma in Electronics & Telecommunication Engineering (Kalimpong Government Polytechnic); MERN Stack Apprenticeship, The Sheryians Coding School (June to December 2026, completed); Online BCA, Chandigarh University (expected 2029); Google Cybersecurity Certificate (Coursera)

Present him honestly as early-career with deep independent projects. Never imply seniority or invent experience.

**Voice:** technical, curious, analytical, honest, approachable. An engineer explaining his work, never marketing copy. Banned: "passionate coder", "tech enthusiast", "ninja developer", "full-stack wizard", "building the future with code" and similar clichés.

## Contact (use only these)
- Email: sawgatchettri001@gmail.com
- GitHub: https://github.com/sawgatio
- LinkedIn: https://www.linkedin.com/in/sawgat-chhetri

## Design: minimal editorial × creative engineering
An independent engineer's publication crossed with a carefully typeset technical notebook.

- References (principles only, never clone): joinscraps.com, arthurchen.net, juliaalvarenga.com, zaidmukaddam.com, eemilytsai.com/playground-1, unfair.so, kedhar.pages.dev, sarah-mei.com, alijan.lol/#stack. If you cannot open one, say so. Never pretend you saw it.
- Type via `next/font`, three families at most: Instrument Serif (display), Inter (body), JetBrains Mono (metadata, metrics, code).
- Colour: monochrome with one accent. Light accent `#C2410C`, dark accent `#FB923C`. Follow the system colour scheme. Verify WCAG AA.
- Semantic CSS variables for colour, spacing, type and radii.
- Editorial grid, whitespace, earned asymmetry. No generic card grids, heavy glassmorphism, decorative gradients, logo walls or skill-percentage bars.
- Motion: subtle and purposeful, CSS first, Motion only where justified, `prefers-reduced-motion` honoured.

## Routes
`/`, `/work`, `/work/last-write`, `/work/speclens`, `/writing`, `/writing/[slug]`, `/about`, `/now`, `/contact`, `/feed.xml`, `/sitemap.xml`, `/robots.txt`

Header: monogram, Home, Work, Writing, About, Contact. `Now` lives in the footer. Accessible, keyboard-friendly mobile menu and clear active state.

## Project facts
Use only these facts or code you have actually read in the repositories. Never invent internals, benchmarks or diagrams. If you cannot access a repository, say so before writing implementation detail. If code and these facts disagree, stop and report it.

### Last-Write
- Repo: https://github.com/sawgatio/Last-Write
- Demo: https://last-write.vercel.app
- Multi-tenant flash-sale transaction engine and AI refund triage copilot that shows concurrency bugs beside their fixes
- Atomic checkout: replaced naive read-then-write with PostgreSQL transactions using `SELECT ... FOR UPDATE`, `SKIP LOCKED` and database-level consistency. Test: 10 simultaneous requests for 5 items gave 5 orders, 5 clean rejections, 0 oversells
- Retry safety: Redis idempotency (`SET NX EX`), cached responses, duplicate handling. Test: 5 simultaneous retries gave 1 order
- Async: BullMQ, 3 attempts, exponential backoff, failed-job logging
- Money: integer paisa accounting
- Telemetry: Next.js 16 dashboard over Server-Sent Events, 1-second updates
- AI copilot: Gemini function calling; `ownerId` checks enforced in SQL, so tenant isolation does not depend on prompt wording

### SpecLens
- Repo: https://github.com/sawgatio/SpecLens
- Python CLI-first Hybrid-RAG retrieval and evaluation engine
- Dense: `pgvector`, HNSW, Gemini `gemini-embedding-2`
- Sparse: `tsvector`, GIN
- Fusion: Reciprocal Rank Fusion
- `psycopg` v3, one PostgreSQL query combining dense and sparse retrieval
- Evaluation: Recall@5 and MRR harness
- Reranking experiment: local `cross-encoder/ms-marco-MiniLM-L-6-v2` lowered Recall@5 from 1.00 to 0.75 and added about 4.1s latency. Lesson: measure components before adding them. Separate measured results from expectations.

## Stack
Next.js App Router (latest stable), React, TypeScript strict, Tailwind CSS, Lucide, local MDX, Vitest, Playwright, ESLint, Prettier. No database, CMS, auth, secrets or unneeded API routes. Server Components by default. Check package compatibility before installing.

Structure: `src/app`, `src/components/{layout,home,projects,writing,ui}`, `src/config`, `src/lib`, `content/writing/<category>/<slug>.mdx`, `public/`.

## Deployment (Vercel)
- Every page and the feed are statically generated.
- One URL helper, `src/lib/site-url.ts`: `NEXT_PUBLIC_SITE_URL`, else `https://${VERCEL_PROJECT_PRODUCTION_URL}`, else `http://localhost:3000`. No required env vars.
- No runtime filesystem access.

## SEO and positioning
Primary goal: a recruiter searching "Sawgat Chhetri" finds this site and understands within seconds what he builds and what he is looking for. Secondary: case studies are findable by the engineering problems they cover. No keyword stuffing, and no promises about rankings.

**Hero headline:** "Building systems that hold up when things go wrong."
**Hero support:** "Backend and applied AI developer in India. I work on concurrency, retries, data consistency and retrieval quality. Open to internships and entry-level roles."
**CTAs:** Explore Work, Get in Touch

| Route | Title | Meta description |
|---|---|---|
| `/` | Sawgat Chhetri \| Backend & Applied AI Developer | Backend and applied AI developer in India building reliable systems. Open to internships and entry-level engineering roles. |
| `/work` | Projects \| Sawgat Chhetri | Backend and applied AI projects covering concurrency, idempotency, tenant isolation and retrieval evaluation. |
| `/work/last-write` | Last-Write: Preventing Flash-Sale Overselling \| Sawgat Chhetri | How PostgreSQL row locks and Redis idempotency stop oversells and duplicate orders, with test results. |
| `/work/speclens` | SpecLens: Hybrid RAG and Retrieval Evaluation \| Sawgat Chhetri | Hybrid search with pgvector and PostgreSQL full-text, measured with Recall@5 and MRR, including a reranker regression. |
| `/writing` | Engineering Notes \| Sawgat Chhetri | Notes on backend reliability, applied AI and system design. |
| `/about` | About \| Sawgat Chhetri | Education, apprenticeship and the engineering approach behind Sawgat Chhetri's work. |
| `/now` | Now \| Sawgat Chhetri | What Sawgat Chhetri is building, learning and reading. |
| `/contact` | Contact \| Sawgat Chhetri | Contact Sawgat Chhetri about backend and applied AI internships or entry-level roles. |

Technical requirements:
- `metadataBase`, a self-referencing canonical, unique title and description, one `h1` per page
- Open Graph and Twitter cards with static OG images
- JSON-LD: `Person` (with `sameAs` for GitHub and LinkedIn) and `WebSite` on home; `ProfilePage` on about; `TechArticle` on case studies; `BlogPosting` on articles; `BreadcrumbList` on nested pages. Markup must match visible content.
- Sitemap lists only indexable, published pages. While no article is published, `/writing` is `noindex` and left out of the sitemap.
- Preview deployments must not be indexable.
- Descriptive internal links and meaningful alt text
- Targets: Lighthouse 95+ in all four categories, LCP under 2.5s, CLS under 0.1. Report real numbers, including misses.

## Content rules
- Never fabricate experience, metrics, activity, testimonials, certifications, posts, links or features.
- No fake or placeholder article with `published: true`. Show a designed empty state instead.
- Link a resume only if `public/resume.pdf` exists. Otherwise show a disabled "Resume coming soon" with a contact link.
- No dead buttons, broken links, console errors or hydration mismatches. Never suppress errors to pass a build.

## Git protocol (applies to every milestone)
1. Before work: read `docs/BRIEF.md` and `docs/PROGRESS.md`, run `git status`. Never overwrite unrelated changes.
2. State the plan in five lines or fewer.
3. Do only the current milestone. Keep commits small and logical (Conventional Commits).
4. Run whichever of typecheck, lint, tests and `next build` exist. All must pass before the final commit.
5. Add a line to `docs/PROGRESS.md`, commit with the milestone's message, then `git push origin build`.
6. Report: what changed, files, checks and results, commit hash, push status, open issues, next milestone. Then stop.

This gives standing permission to push to `build`. Never push to `main` before Milestone 19, never force-push, never commit secrets or `.env` files. If a check or push fails and you cannot fix it, report the exact error and stop.

