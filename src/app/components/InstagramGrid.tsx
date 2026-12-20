import Link from "next/link";
import Image from "next/image";
import { Layers, Play } from "lucide-react";
import type { InstagramPost } from "../lib/instagram";

export const fmtViews = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K` : String(n);

export default function InstagramGrid({ posts }: { posts: InstagramPost[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/instagram/${post.slug}`}
          className="ig-card group relative aspect-[4/5] rounded-lg overflow-hidden border border-[rgba(255,255,255,0.04)] bg-[var(--bg-surface)]"
        >
          <Image
            src={post.image}
            alt={post.caption.split("\n")[0]}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 pt-10">
            <p className="text-[0.8rem] font-medium text-white leading-snug line-clamp-2">
              {post.caption.split("\n")[0]}
            </p>
            <p className="text-[0.7rem] font-mono text-white/60 mt-1">
              {post.date}
              {post.top && post.views ? ` · ${fmtViews(post.views)} views` : ""}
            </p>
          </div>
          {post.top && (
            <span className="absolute top-3 left-3 text-[0.65rem] font-mono uppercase tracking-widest bg-white text-black px-2 py-1 rounded-full">
              Top post
            </span>
          )}
          <span className="absolute top-3 right-3 text-white/90">
            {post.type === "reel" ? (
              <Play size={18} fill="currentColor" />
            ) : post.type === "carousel" ? (
              <Layers size={18} />
            ) : null}
          </span>
        </Link>
      ))}
    </div>
  );
}
