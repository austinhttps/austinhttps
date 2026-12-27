import { ArrowUpRight, BadgeCheck, Award } from "lucide-react";
import { portfolioData, type Award as PortfolioAward, type Certification } from "@/data/portfolio";

function CredentialCard({ credential }: { credential: Certification | PortfolioAward }) {
  const isAward = "date" in credential;
  const detail = isAward
    ? `${credential.issuer} · ${credential.date}`
    : `${credential.issuer} · ${credential.issueDate}`;
  const state = isAward ? undefined : credential.issueDate;

  return (
    <article className="flex min-h-36 flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800/80 dark:bg-slate-900/60">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
          {isAward ? <Award className="h-4 w-4" /> : <BadgeCheck className="h-4 w-4" />}
        </div>
        {state && (
          <span className={`rounded border px-2 py-0.5 font-mono text-[10px] ${state === "Completed" ? "border-emerald-200/70 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300" : "border-amber-200/70 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300"}`}>
            {state}
          </span>
        )}
      </div>
      <h4 className="font-semibold leading-snug text-slate-900 dark:text-white">{credential.name}</h4>
      <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{detail}</p>
      {credential.credentialUrl && (
        <a href={credential.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1 pt-4 font-mono text-[11px] text-rose-600 transition-colors hover:text-rose-500 dark:text-rose-300 dark:hover:text-rose-200">
          Verify <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
    </article>
  );
}

export function CertificationsSection() {
  const { certifications, awards } = portfolioData;

  return (
    <section id="certifications" className="border-t border-rose-100/70 py-20 dark:border-rose-950/40">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-2 flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-rose-500">[04]</span>
          <span>ACCREDITATION &amp; VERIFICATIONS</span>
        </div>
        <h2 className="mb-10 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">Certifications &amp; Honors</h2>

        <div>
          <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">Certifications</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((credential) => <CredentialCard key={credential.id} credential={credential} />)}
          </div>
        </div>

        <div className="mt-10">
          <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">Honors &amp; Awards</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {awards.map((credential) => <CredentialCard key={credential.id} credential={credential} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
