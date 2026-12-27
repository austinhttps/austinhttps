# Continuity

## Snapshot
- [USER] 2026-12-27T19:57Z — Portfolio articles are authored as Markdown files committed to this repository.
- [CODE] 2026-12-27T19:57Z — Article routes read `content/articles/*.md`; files beginning `_` are ignored. `/writing` and `/writing/[slug]` are present.
- [TOOL] 2026-12-27T20:04Z — Vercel build for commit `0e01984` failed after compilation/typecheck: empty `generateStaticParams` for `/writing/[slug]` conflicts with `cacheComponents: true`. Local build separately stopped earlier on unavailable Google Fonts network access.
- [CODE] 2026-12-27T20:11Z — Article index uses `use cache` and `cacheLife("max")` so homepage prerendering reads the Markdown index under Cache Components. Article frontmatter requires `author`, displayed in byline and Open Graph metadata.
- [TOOL] 2026-12-27T20:12Z — Vercel deployment for `677beee` is READY and `/writing` returns HTTP 200. Lint and TypeScript pass; the local build remains blocked by unavailable Google Fonts network access.
- [USER] 2026-12-27T20:15Z — Article authors should support multiple contributors when a post is collaborative.
- [CODE] 2026-12-27T20:15Z — Article frontmatter now accepts one or more names in an `authors` array; the listing, byline, and Open Graph metadata render all names.
- [TOOL] 2026-12-27T20:15Z — Lint and TypeScript pass after multi-author support.
- [USER] 2026-12-27T20:47Z — Writing should be its own homepage section; requested card layouts for projects, experience, education, credentials/honors, and articles to save space.
- [CODE] 2026-12-27T20:47Z — Added standalone Education and Articles sections, moved experience/education apart, changed requested content feeds to responsive card grids, and added Education/Writing dock links.
- [TOOL] 2026-12-27T20:47Z — Lint and TypeScript pass after homepage restructuring.
- [TOOL] 2026-12-27T21:26Z — Vercel deployment `dpl_CXp4VYQH1Piyxt7NCmw2tixZqb82` failed because `content/articles/oparrow26.md` used malformed date `2026-08-`.
- [CODE] 2026-12-27T21:26Z — Corrected the article to month-precision `2026-08`; date validation/rendering now accepts month or full-day precision. Lint and TypeScript pass.
- [TOOL] 2026-12-27T21:28Z — Vercel deployment for `a1f4031` is READY; `/writing/oparrow26` returns HTTP 200 and displays “August 2026.”
- [USER] 2026-12-27T22:00Z — Article Markdown should support tables.
- [CODE] 2026-12-27T22:00Z — `MarkdownContent` recognizes pipe tables, escaped pipes, inline formatting, and column alignment; publishing guide lists tables as supported.
- [TOOL] 2026-12-27T22:00Z — Lint and TypeScript pass; local production build remains blocked fetching Google Fonts.
- [USER] 2026-12-27T22:18Z — Main homepage heading is not visible in some browsers; requested a font fix.
- [CODE] 2026-12-27T22:18Z — Added explicit system font fallback stacks and swap display for Geist sans and mono; global body stack falls back to Arial/Helvetica/sans-serif.
- [TOOL] 2026-12-27T22:18Z — Lint and TypeScript pass; local build remains blocked fetching Google Fonts at build time.

## Done (recent)
- [CODE] 2026-12-27T19:57Z — Added Markdown article index, pages, metadata, sitemap URLs, homepage preview, and author instructions in `content/articles/_README.md`.
- [TOOL] 2026-12-27T20:04Z — Vercel deployment `dpl_Cxru995T3BgGXycWr6wiCPANrPa1` confirms article directory has no published `.md` files, so `generateStaticParams()` returns `[]` and the empty params validation fails.
- [TOOL] 2026-12-27T20:08Z — Next.js 16.4.6 installed docs permit a placeholder param handled with `notFound()` when real params are not known or available.
- [TOOL] 2026-12-27T20:11Z — Vercel retry failed prerendering `/` because `SkillsSection` called the filesystem-backed article index outside a cache scope; cached the data function.
- [TOOL] 2026-12-27T20:12Z — Follow-up deployment `dpl_7RHAGciRfBsD9QRbQcHhrh19ph6h` completed successfully; production aliases now point to it.

## Working set
- [CODE] 2026-12-27T19:57Z — `src/lib/articles.ts`, `src/components/MarkdownContent.tsx`, `src/components/SkillsSection.tsx`, `src/app/writing/`, `src/app/sitemap.ts`, `content/articles/`.

## Open
- [ASSUMPTION] 2026-12-27T19:57Z — No article text was added; the existing portfolio entries were placeholders. Add published articles as Markdown files when ready.
