import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { getArticles } from "@/lib/articles";

export async function SkillsSection() {
  const { skills } = portfolioData;
  const articles = (await getArticles()).slice(0, 3);

  return (
    <section id="stack" className="py-20 border-t border-rose-100/70 dark:border-rose-950/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-rose-500 font-semibold">[04]</span>
          <span>STACK & USES</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-10">
          Tools, Languages & Runtimes
        </h2>

        {/* 2-column minimal matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800/80 shadow-xs"
            >
              <h3 className="font-mono text-xs text-rose-600 dark:text-rose-400 font-semibold uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((s) => (
                  <span
                    key={s.name}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800/80 dark:bg-slate-900/60 sm:p-7">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-1 font-mono text-xs uppercase tracking-wider text-rose-600 dark:text-rose-400">Writing &amp; case studies</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Articles &amp; Notes</h3>
            </div>
            <Link href="/writing" className="inline-flex items-center gap-1.5 text-sm font-medium text-rose-600 transition-colors hover:text-rose-500 dark:text-rose-300 dark:hover:text-rose-200">
              All articles <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          {articles.length ? (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {articles.map((article) => (
                <Link key={article.slug} href={`/writing/${article.slug}`} className="group flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <span>
                    <span className="mb-1 block font-mono text-[11px] text-slate-500">{article.date} · {article.tags.join(" / ")}</span>
                    <span className="font-semibold text-slate-900 transition-colors group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-300">{article.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-600 dark:text-slate-400">{article.summary}</span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-rose-400" />
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-400">New articles will show up here as they are published from the repository.</p>
          )}
        </div>
      </div>
    </section>
  );
}
