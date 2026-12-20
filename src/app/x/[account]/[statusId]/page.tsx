import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BackLink from "../../../components/BackLink";
import { X_POSTS } from "../../../lib/x";

export function generateStaticParams() {
  return X_POSTS.map((post) => ({
    account: post.account,
    statusId: post.statusId,
  }));
}

export default async function XPreview({
  params,
}: {
  params: Promise<{ account: string; statusId: string }>;
}) {
  const { account, statusId } = await params;
  const post = X_POSTS.find(
    (item) => item.account === account && item.statusId === statusId
  );
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] w-full overflow-x-hidden pt-32 pb-24">
      <div className="w-full max-w-[900px] mx-auto px-[clamp(1.5rem,5vw,4rem)] flex flex-col gap-12">
        <div className="flex items-center gap-4 text-[0.875rem] font-mono tracking-widest uppercase text-[var(--text-tertiary)]">
          <BackLink
            href="/thoughts?platform=x"
            className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} /> Thoughts
          </BackLink>
          <span>/</span>
          <span className="text-[var(--text-secondary)]">@{post.account}</span>
        </div>

        <section className="flex flex-col gap-6">
          <p className="text-[0.75rem] font-mono uppercase tracking-[0.2em] text-[var(--text-tertiary)]">
            {post.date} · X{post.pinned ? " · Pinned" : ""}
          </p>
          <blockquote className="border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] rounded-2xl p-8">
            <p className="text-[clamp(1.25rem,2.5vw,1.75rem)] leading-[1.5] whitespace-pre-wrap">
              {post.text}
            </p>
            {post.quoted && (
              <p className="mt-6 border-l-2 border-[rgba(255,255,255,0.15)] pl-4 text-[0.9375rem] text-[var(--text-tertiary)]">
                {post.quoted}
              </p>
            )}
            {post.note && (
              <p className="mt-4 text-[0.875rem] font-mono text-[var(--text-tertiary)]">{post.note}</p>
            )}
            <footer className="mt-6 text-[0.875rem] font-mono text-[var(--text-tertiary)]">
              @{post.account} · {post.date}
            </footer>
          </blockquote>
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start px-6 py-3 rounded-full border border-[var(--chrome-mid)] bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] transition-colors font-medium"
          >
            View on X <ArrowRight size={16} />
          </a>
        </section>
      </div>
    </main>
  );
}
