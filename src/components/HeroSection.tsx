"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

export function HeroSection() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="about"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      {/* Top Metadata Line */}
      <div className="flex items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400 mb-8">
        <span className="text-rose-500 font-semibold">[00]</span>
        <span>INDEX & BIO</span>
        <span className="text-slate-300 dark:text-slate-700">/</span>
        <span>RALEIGH, NC</span>
        <span className="text-slate-300 dark:text-slate-700">/</span>
        <span className="text-rose-600 dark:text-rose-400">WAKE TECH</span>
      </div>

      {/* Main Identity & Statement */}
      <div className="space-y-6">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
          {personal.name} — {personal.headline}
        </h1>

        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed whitespace-pre-line">
          {personal.bio}
        </p>
      </div>

      {/* Interactive Command / Direct Reachout Bar */}
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <button
          onClick={copyEmail}
          aria-label={copied ? "Email copied to clipboard" : `Copy ${personal.contactEmail}`}
          className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-900 transition-all cursor-pointer shadow-xs"
        >
          <span className="text-rose-500 font-semibold">$</span>
          <span>{personal.contactEmail}</span>
          {copied ? (
            <span className="inline-flex items-center gap-1 text-emerald-500 ml-1">
              <Check className="w-3.5 h-3.5" />
              <span>Copied!</span>
            </span>
          ) : (
            <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 ml-1 transition-colors" />
          )}
        </button>

        <span className="sr-only" aria-live="polite">
          {copied ? "Email address copied to clipboard." : ""}
        </span>

        <a
          href={personal.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-900 transition-all cursor-pointer shadow-xs"
        >
          <GithubIcon className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
          <span>github/{personal.handle}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
        </a>

        <a
          href={personal.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-200 hover:border-rose-300 dark:hover:border-rose-900 transition-all cursor-pointer shadow-xs"
        >
          <LinkedinIcon className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
          <span>linkedin/austinmirando</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
        </a>
      </div>
    </section>
  );
}
