# Continuity

## Snapshot
- [USER] 2026-12-27T19:57Z — Portfolio articles are authored as Markdown files committed to this repository.
- [CODE] 2026-12-27T19:57Z — Article routes read `content/articles/*.md`; files beginning `_` are ignored. `/writing` and `/writing/[slug]` are present.
- [TOOL] 2026-12-27T20:04Z — Vercel build for commit `0e01984` failed after compilation/typecheck: empty `generateStaticParams` for `/writing/[slug]` conflicts with `cacheComponents: true`. Local build separately stopped earlier on unavailable Google Fonts network access.
- [CODE] 2026-12-27T20:08Z — Added the documented placeholder-param fallback for an empty article directory and required author frontmatter with byline/Open Graph author metadata.
- [TOOL] 2026-12-27T20:08Z — Lint and TypeScript pass after the fix. Local build remains blocked before route validation because this environment cannot fetch the existing Google Fonts.

## Done (recent)
- [CODE] 2026-12-27T19:57Z — Added Markdown article index, pages, metadata, sitemap URLs, homepage preview, and author instructions in `content/articles/_README.md`.
- [TOOL] 2026-12-27T20:04Z — Vercel deployment `dpl_Cxru995T3BgGXycWr6wiCPANrPa1` confirms article directory has no published `.md` files, so `generateStaticParams()` returns `[]` and the empty params validation fails.
- [TOOL] 2026-12-27T20:08Z — Next.js 16.4.6 installed docs permit a placeholder param handled with `notFound()` when real params are not known or available.

## Working set
- [CODE] 2026-12-27T19:57Z — `src/lib/articles.ts`, `src/components/MarkdownContent.tsx`, `src/components/SkillsSection.tsx`, `src/app/writing/`, `src/app/sitemap.ts`, `content/articles/`.

## Open
- [ASSUMPTION] 2026-12-27T19:57Z — No article text was added; the existing portfolio entries were placeholders. Add published articles as Markdown files when ready.
