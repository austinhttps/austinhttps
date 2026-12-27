import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MarkdownContent } from "@/components/MarkdownContent";
import { formatAuthors, getArticle, getArticles } from "@/lib/articles";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const articles = await getArticles();
  if (articles.length) return articles.map(({ slug }) => ({ slug }));
  return [{ slug: "__article_build_placeholder__" }];
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: `${article.title} — Austin Mirando`,
    description: article.summary,
    alternates: { canonical: `/writing/${article.slug}` },
    openGraph: { type: "article", title: article.title, description: article.summary, publishedTime: article.date, authors: article.authors },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const date = new Date(`${article.date}T00:00:00Z`);

  return (
    <article className="min-h-screen border-t border-rose-950/40 px-4 pb-24 pt-28 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link href="/writing" className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-rose-300">
          <ArrowLeft className="h-4 w-4" /> All articles
        </Link>
        <header className="mb-12 border-b border-slate-800 pb-8">
          <p className="mb-3 font-mono text-xs text-rose-400">{article.tags.join(" · ")}</p>
          <h1 className="mb-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">{article.title}</h1>
          <p className="mb-5 text-lg leading-7 text-slate-400">{article.summary}</p>
          <p className="font-mono text-xs text-slate-500">
            <span>By {formatAuthors(article.authors)}</span><span className="px-2">·</span>
            <time dateTime={article.date}>{date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time>
            <span className="px-2">·</span>{Math.max(1, Math.ceil(article.content.split(/\s+/).length / 220))} min read
          </p>
        </header>
        <MarkdownContent content={article.content} />
      </div>
    </article>
  );
}
