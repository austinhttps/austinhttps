import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatArticleDate, formatAuthors, getArticles } from "@/lib/articles";

export async function WritingSection() {
  const articles = (await getArticles()).slice(0, 3);

  return (
    <section id="writing" className="border-t border-rose-100/70 py-20 dark:border-rose-950/40">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-2 flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-rose-500">[06]</span>
          <span>WRITING &amp; CASE STUDIES</span>
        </div>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">Articles &amp; Notes</h2>
          <Link href="/writing" className="inline-flex items-center gap-1.5 text-sm font-medium text-rose-600 transition-colors hover:text-rose-500 dark:text-rose-300 dark:hover:text-rose-200">
            All articles <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {articles.length ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link key={article.slug} href={`/writing/${article.slug}`} className="group flex min-h-52 flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-colors hover:border-rose-300 dark:border-slate-800/80 dark:bg-slate-900/60 dark:hover:border-rose-900/80">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {article.tags.slice(0, 3).map((tag) => <span key={tag} className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-400">{tag}</span>)}
                </div>
                <h3 className="font-bold leading-snug text-slate-900 transition-colors group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-300">{article.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{article.summary}</p>
                <p className="mt-auto pt-4 font-mono text-[10px] text-slate-500">{formatAuthors(article.authors)} · {formatArticleDate(article.date)}</p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/30 dark:text-slate-400">
            New articles will appear here when published from the repository.
          </div>
        )}
      </div>
    </section>
  );
}
