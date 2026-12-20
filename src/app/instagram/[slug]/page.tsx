import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import BackLink from "../../components/BackLink";
import { INSTAGRAM_POSTS } from "../../lib/instagram";

export function generateStaticParams() {
  return INSTAGRAM_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function InstagramPreview({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = INSTAGRAM_POSTS.find((item) => item.slug === slug);
  if (!post) notFound();

  const stats = [
    post.views ? `${post.views.toLocaleString()} views` : null,
    !post.views && post.plays
      ? `${post.plays.toLocaleString()} plays`
      : null,
    `${post.likes.toLocaleString()} likes`,
    `${post.comments.toLocaleString()} comments`,
  ].filter(Boolean);

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] w-full overflow-x-hidden pt-32 pb-24">
      <div className="w-full max-w-[900px] mx-auto px-[clamp(1.5rem,5vw,4rem)] flex flex-col gap-12">
        <div className="flex items-center gap-4 text-[0.875rem] font-mono tracking-widest uppercase text-[var(--text-tertiary)]">
          <BackLink
            href="/#instagram"
            className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft size={16} /> Instagram
          </BackLink>
          <span>/</span>
          <span className="text-[var(--text-secondary)]">
            @i_m_joshwilson
          </span>
        </div>

        <section className="flex flex-col gap-6">
          <p className="text-[0.75rem] font-mono uppercase tracking-[0.2em] text-[var(--text-tertiary)]">
            {post.date} · {post.type === "reel" ? "Reel" : post.type}
            {post.top ? " · Top post" : ""}
          </p>
          <h1 className="font-display font-bold text-[clamp(1.75rem,4vw,3rem)] leading-[1.1] tracking-tight">
            {post.caption.split("\n")[0]}
          </h1>
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-full max-w-[560px] aspect-[4/5] rounded-[1rem] overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]"
          >
            <Image
              src={post.image}
              alt={post.caption.split("\n")[0]}
              fill
              sizes="(max-width: 640px) 100vw, 560px"
              className="object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:scale-105"
              priority
            />
            {post.type === "reel" && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex items-center justify-center w-16 h-16 rounded-full bg-black/50 text-white group-hover:scale-110 transition-transform">
                  <Play size={28} fill="currentColor" />
                </span>
              </span>
            )}
          </a>
          <p className="text-[0.875rem] font-mono text-[var(--text-tertiary)]">
            {stats.join(" · ")}
          </p>
        </section>

        <section className="max-w-[80ch]">
          <p className="text-[1.0625rem] text-[var(--text-secondary)] leading-[1.8] whitespace-pre-line">
            {post.caption}
          </p>
        </section>

        <section className="flex flex-col sm:flex-row flex-wrap gap-4 items-start sm:items-center pt-8 border-t border-[rgba(255,255,255,0.1)]">
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-[var(--text-primary)] text-black px-6 py-3 rounded-full font-medium hover:bg-[var(--chrome-light)] transition-colors"
          >
            View on Instagram
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <BackLink
            href="/#instagram"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            Back to Instagram feed
          </BackLink>
        </section>
      </div>
    </main>
  );
}
