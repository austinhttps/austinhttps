# Publishing articles

Create one `.md` file per article in this directory. The filename becomes the URL slug: `privacy-first-ai.md` is published at `/writing/privacy-first-ai`.

Add YAML frontmatter at the top of each file:

```yaml
---
title: "Article title"
authors: ["Austin Mirando", "Collaborator Name"]
date: "2026-12-27"
summary: "A short description for the article list and search previews."
tags: [Cybersecurity, AI]
---
```

Write the body in Markdown. Supported formatting includes headings, paragraphs, bullet and numbered lists, tables, blockquotes, links, inline code, and fenced code blocks. The `authors` field is a required inline list; add one or more names. Authors appear together in the article byline and metadata. Use `YYYY-MM` when only the month is known, or `YYYY-MM-DD` when the day is known. Commit and push the file to publish it with the site. Copy `_template.md` to get started; files beginning with `_` are ignored by the publishing index.
