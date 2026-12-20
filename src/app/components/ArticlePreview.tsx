import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Article } from "../lib/articles";
import ListenButton from "./ListenButton";
import BackLink from "./BackLink";

export default function ArticlePreview({
  article,
  backHref,
  backLabel,
}: {
  article: Article;
  backHref: string;
  backLabel: string;
}) {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] w-full overflow-x-hidden pt-32 pb-24">
      <div className="w-full max-w-[900px] mx-auto px-[clamp(1.5rem,5vw,4rem)] flex flex-col gap-12">
        <div className="flex items-center gap-4 text-[0.875rem] font-mono tracking-widest uppercase text-[var(--text-tertiary)]">
          <BackLink
            href={backHref}
            className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} /> {backLabel}
          </BackLink>
          <span>/</span>
          <span className="text-[var(--text-secondary)]">{article.source}</span>
        </div>

        <section className="flex flex-col gap-6">
          <p className="text-[0.75rem] font-mono uppercase tracking-[0.2em] text-[var(--text-tertiary)]">
            {article.date} · {article.source}
          </p>
          <h1 className="font-display font-bold text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] tracking-tight">
            {article.title}
          </h1>
          {article.verdict && (
            <p className="self-start text-[0.75rem] font-mono uppercase tracking-widest bg-white text-black px-3 py-1.5 rounded-full">
              Verdict: {article.verdict}
            </p>
          )}
          <div className="group w-full aspect-video relative rounded-[1rem] overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
            <Image
              src={article.image}
              alt={article.title}
              fill
              sizes="(max-width: 900px) 100vw, 900px"
              className="object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:scale-105"
              priority
            />
          </div>
        </section>

        <section className="flex flex-col gap-6 max-w-[80ch]">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight border-b border-[rgba(255,255,255,0.1)] pb-4">
            TLDR
          </h2>
          <p className="text-[1.125rem] text-[var(--text-secondary)] leading-[1.8]">
            {article.tldr}
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-3 text-[1rem] text-[var(--text-secondary)] leading-[1.6]">
            {article.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col sm:flex-row flex-wrap gap-4 items-start sm:items-center pt-8 border-t border-[rgba(255,255,255,0.1)]">
          <ListenButton text={`${article.title}. ${article.tldr}`} />
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-[var(--text-primary)] text-black px-6 py-3 rounded-full font-medium hover:bg-[var(--chrome-light)] transition-colors"
          >
            View full article on {article.source}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <BackLink
            href={backHref}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            Back to {backLabel}
          </BackLink>
        </section>
      </div>
    </main>
  );
}
