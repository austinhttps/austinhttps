import "server-only";

import { cacheLife } from "next/cache";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

export interface Article {
  slug: string;
  title: string;
  author: string;
  date: string;
  summary: string;
  tags: string[];
  content: string;
}

const articleDirectory = path.join(process.cwd(), "content", "articles");

function parseScalar(value: string): string {
  const quote = value[0];
  if (value.length < 2 || (quote !== "\"" && quote !== "'") || value.at(-1) !== quote) return value;
  const inner = value.slice(1, -1);
  return quote === "'" ? inner.replace(/''/g, "'") : inner.replace(/\\"/g, "\"").replace(/\\\\/g, "\\");
}

function parseArticle(slug: string, raw: string): Article {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`Article ${slug} is missing YAML frontmatter.`);

  const fields = new Map<string, string>();
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([a-z]+):\s*(.*)$/);
    if (field) fields.set(field[1], parseScalar(field[2].trim()));
  }

  const title = fields.get("title");
  const author = fields.get("author");
  const date = fields.get("date");
  const summary = fields.get("summary");
  const tagsValue = fields.get("tags") ?? "[]";
  const tags = tagsValue.replace(/^\[|\]$/g, "").split(",").map((tag) => tag.trim()).filter(Boolean);
  if (!title || !author || !date || !summary) {
    throw new Error(`Article ${slug} must define title, author, date, and summary.`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
    throw new Error(`Article ${slug} has an invalid date: ${date}`);
  }

  return { slug, title, author, date, summary, tags, content: match[2].trim() };
}

export async function getArticles(): Promise<Article[]> {
  "use cache";
  cacheLife("max");

  const files = (await readdir(articleDirectory)).filter((file) => file.endsWith(".md") && !file.startsWith("_"));
  const articles = await Promise.all(files.map(async (file) => {
    const slug = file.slice(0, -3);
    return parseArticle(slug, await readFile(path.join(articleDirectory, file), "utf8"));
  }));
  return articles.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  const articles = await getArticles();
  return articles.find((article) => article.slug === slug);
}
