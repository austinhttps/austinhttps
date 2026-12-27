import { GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section id="education" className="border-t border-rose-100/70 py-20 dark:border-rose-950/40">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-2 flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-rose-500">[03]</span>
          <span>ACADEMIC BACKGROUND</span>
        </div>
        <h2 className="mb-10 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">Education</h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {education.map((item) => (
            <article key={item.id} className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800/80 dark:bg-slate-900/60 sm:p-6">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="rounded bg-slate-100 px-2 py-1 font-mono text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item.period}</span>
              </div>
              <h3 className="mb-1 text-base font-bold text-slate-900 dark:text-white">{item.degree}</h3>
              <p className="text-sm text-rose-700 dark:text-rose-300">{item.institution}</p>
              {item.details && <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{item.details}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
