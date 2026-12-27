# Continuity

## Snapshot
- [USER] 2026-12-27T19:57Z — Portfolio articles are authored as Markdown files committed to this repository.
- [CODE] 2026-12-27T19:57Z — Article routes read `content/articles/*.md`; files beginning `_` are ignored. `/writing` and `/writing/[slug]` are present.
- [TOOL] 2026-12-27T20:04Z — Vercel build for commit `0e01984` failed after compilation/typecheck: empty `generateStaticParams` for `/writing/[slug]` conflicts with `cacheComponents: true`. Local build separately stopped earlier on unavailable Google Fonts network access.
- [CODE] 2026-12-27T20:11Z — Article index is now cached with `use cache` and `cacheLife("max")` so homepage prerendering can read the Markdown index under Cache Components.
- [TOOL] 2026-12-27T20:11Z — Lint and TypeScript pass after the cache change. Vercel retry `5dcfa7c` cleared the empty params error but exposed uncached homepage file reads; follow-up fix is pending deployment verification.

## Done (recent)
- [CODE] 2026-12-27T19:57Z — Added Markdown article index, pages, metadata, sitemap URLs, homepage preview, and author instructions in `content/articles/_README.md`.
- [TOOL] 2026-12-27T20:04Z — Vercel deployment `dpl_Cxru995T3BgGXycWr6wiCPANrPa1` confirms article directory has no published `.md` files, so `generateStaticParams()` returns `[]` and the empty params validation fails.
- [TOOL] 2026-12-27T20:08Z — Next.js 16.4.6 installed docs permit a placeholder param handled with `notFound()` when real params are not known or available.
- [TOOL] 2026-12-27T20:11Z — Vercel retry failed prerendering `/` because `SkillsSection` called the filesystem-backed article index outside a cache scope; cached the data function.

## Working set
- [CODE] 2026-12-27T19:57Z — `src/lib/articles.ts`, `src/components/MarkdownContent.tsx`, `src/components/SkillsSection.tsx`, `src/app/writing/`, `src/app/sitemap.ts`, `content/articles/`.

## Open
- [ASSUMPTION] 2026-12-27T19:57Z — No article text was added; the existing portfolio entries were placeholders. Add published articles as Markdown files when ready.
