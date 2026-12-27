import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { formatAuthors, getArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Writing — Austin Mirando",
  description: "Articles and notes on cybersecurity, software, and applied AI by Austin Mirando.",
  alternates: { canonical: "/writing" },
};

export default async function WritingPage() {
  const articles = await getArticles();

  return (
    <section className="min-h-screen border-t border-rose-950/40 px-4 pb-24 pt-28 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link href="/#stack" className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-rose-300">
          <ArrowLeft className="h-4 w-4" /> Back to portfolio
        </Link>
        <p className="mb-2 font-mono text-xs uppercase tracking-wider text-rose-400">Writing &amp; case studies</p>
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">Articles &amp; Notes</h1>
        <p className="mb-12 max-w-2xl leading-7 text-slate-400">Field notes and longer thoughts on cybersecurity, software, and applied AI.</p>

        {articles.length ? (
          <div className="divide-y divide-slate-800 border-y border-slate-800">
            {articles.map((article) => (
              <article key={article.slug} className="py-7">
                <p className="mb-2 font-mono text-xs text-slate-500">
                  <span>By {formatAuthors(article.authors)}</span><span className="px-2">·</span>
                  <time dateTime={article.date}>{new Date(`${article.date}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time>
                  <span className="px-2">·</span>{Math.max(1, Math.ceil(article.content.split(/\s+/).length / 220))} min read
                </p>
                <h2 className="mb-2 text-xl font-semibold text-white transition-colors hover:text-rose-300">
                  <Link href={`/writing/${article.slug}`} className="inline-flex items-center gap-2">{article.title}<ArrowUpRight className="h-4 w-4" /></Link>
                </h2>
                <p className="mb-4 leading-6 text-slate-400">{article.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => <span key={tag} className="rounded bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-400">{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-7 text-slate-400">
            <h2 className="mb-2 text-lg font-semibold text-white">The first article is in progress.</h2>
            <p>New writing will appear here as it is published.</p>
          </div>
        )}
      </div>
    </section>
  );
}
