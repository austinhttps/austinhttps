import type { ReactNode } from "react";

function inline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let cursor = 0;
  let index = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > cursor) nodes.push(text.slice(cursor, start));
    const token = match[0];
    const key = `${keyPrefix}-${index++}`;
    if (token.startsWith("`")) nodes.push(<code key={key} className="rounded bg-slate-800 px-1.5 py-0.5 text-rose-200">{token.slice(1, -1)}</code>);
    else if (token.startsWith("**")) nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    else if (token.startsWith("*")) nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    else {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!link) nodes.push(token);
      else {
        const href = link[2];
        const safe = /^(https?:|mailto:|#)/i.test(href) || (/^\/(?!\/)/.test(href)) ? href : "#";
        nodes.push(<a key={key} href={safe} className="text-rose-300 underline decoration-rose-500/50 underline-offset-4 hover:text-rose-200">{link[1]}</a>);
      }
    }
    cursor = start + token.length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

export function MarkdownContent({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let listType: "ul" | "ol" | undefined;
  let code: string[] | undefined;
  let blockIndex = 0;

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(<p key={`p-${blockIndex++}`}>{inline(paragraph.join(" "), `p${blockIndex}`)}</p>);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (!listType) return;
    const List = listType;
    const listClass = listType === "ol" ? "list-decimal" : "list-disc";
    blocks.push(<List key={`list-${blockIndex++}`} className={`${listClass} space-y-2 pl-6`}>{list.map((item, index) => <li key={index}>{inline(item, `li${index}`)}</li>)}</List>);
    list = [];
    listType = undefined;
  };

  for (const line of lines) {
    if (line.trimStart().startsWith("```")) {
      flushParagraph();
      flushList();
      if (code) {
        blocks.push(<pre key={`code-${blockIndex++}`} className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm"><code>{code.join("\n")}</code></pre>);
        code = undefined;
      } else code = [];
      continue;
    }
    if (code) { code.push(line); continue; }
    if (!line.trim()) { flushParagraph(); flushList(); continue; }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flushParagraph(); flushList();
      const level = heading[1].length;
      const text = inline(heading[2], `h${blockIndex}`);
      const className = `${level === 1 ? "text-3xl" : level === 2 ? "text-2xl" : "text-xl"} font-bold leading-tight text-white`;
      const key = `h-${blockIndex++}`;
      if (level === 1) blocks.push(<h1 key={key} className={className}>{text}</h1>);
      else if (level === 2) blocks.push(<h2 key={key} className={className}>{text}</h2>);
      else if (level === 3) blocks.push(<h3 key={key} className={className}>{text}</h3>);
      else blocks.push(<h4 key={key} className={className}>{text}</h4>);
      continue;
    }

    const item = line.match(/^\s*(?:[-*+]\s+|\d+\.\s+)(.*)$/);
    if (item) {
      flushParagraph();
      const nextType = /^\s*\d+\./.test(line) ? "ol" : "ul";
      if (listType && listType !== nextType) flushList();
      listType = nextType;
      list.push(item[1]);
      continue;
    }
    flushList();
    const quote = line.match(/^>\s?(.*)$/);
    if (quote) {
      flushParagraph();
      blocks.push(<blockquote key={`q-${blockIndex++}`} className="border-l-2 border-rose-400 pl-4 italic text-slate-300">{inline(quote[1], `q${blockIndex}`)}</blockquote>);
      continue;
    }
    paragraph.push(line.trim());
  }
  flushParagraph();
  flushList();
  if (code) blocks.push(<pre key={`code-${blockIndex}`} className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm"><code>{code.join("\n")}</code></pre>);

  return <div className="article-content space-y-5 text-[1.05rem] leading-8 text-slate-300">{blocks}</div>;
}
