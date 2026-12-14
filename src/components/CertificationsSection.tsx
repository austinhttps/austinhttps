"use client";

import React from "react";
import { portfolioData, Certification, Award } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

export function CertificationsSection() {
  const { certifications, awards } = portfolioData;

  return (
    <section id="certifications" className="py-20 border-t border-rose-100/70 dark:border-rose-950/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-rose-500 font-semibold">[03]</span>
          <span>ACCREDITATION & VERIFICATIONS</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-10">
          Certifications &amp; Honors
        </h2>

        {/* Tabular Verification Ledger */}
        <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80 border-y border-slate-200/80 dark:border-slate-800/80">
          {certifications.map((cert: Certification) => (
            <div
              key={cert.id}
              className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
            >
              <div className="flex items-baseline gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {cert.issuer} • {cert.issueDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={`px-2 py-0.5 rounded font-mono text-[11px] border ${
                    cert.issueDate === "Completed"
                      ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200/70 dark:border-emerald-900/60"
                      : "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200/70 dark:border-amber-900/60"
                  }`}
                >
                  {cert.issueDate}
                </span>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                  >
                    <span>Verify</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Honors & Awards Ledger */}
        <div className="mt-12">
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
            Honors &amp; Awards
          </div>
          <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80 border-y border-slate-200/80 dark:border-slate-800/80">
            {awards.map((award: Award) => (
              <div
                key={award.id}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="flex items-baseline gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                      {award.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {award.issuer} • {award.date}
                    </p>
                  </div>
                </div>

                {award.credentialUrl && (
                  <a
                    href={award.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors self-start sm:self-center"
                  >
                    <span>Verify</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
