"use client";

import { Suspense, useRef, useState } from "react";
import BackLink from "../components/BackLink";
import { useSearchParams } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Navigation from "../components/Navigation";
import ScrollRevealText from "../components/ScrollRevealText";
import Footer from "../sections/Footer";
import FilterBar, { Platform, XAccountFilter } from "../components/FilterBar";
import { ArrowLeft, ExternalLink, Camera as InstagramIcon, Play } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { THOUGHTS } from "../lib/articles";
import { INSTAGRAM_POSTS } from "../lib/instagram";
import { fmtViews } from "../components/InstagramGrid";
import { X_POSTS } from "../lib/x";
import { MEDIUM_ARTICLES } from "../lib/medium";

gsap.registerPlugin(ScrollTrigger);

interface Post {
  id: string;
  platform: Exclude<Platform, "All">;
  date: string;
  content: string;
  url: string;
  image?: string;
  username: string;
  top?: boolean;
  pinned?: boolean;
  views?: number;
  reel?: boolean;
  verdict?: string;
}

const POSTS: Post[] = THOUGHTS.map((article) => ({
  id: article.slug,
  platform: "AWS Builder Center",
  date: article.date,
  content: `${article.title}. ${article.excerpt}`,
  url: `/thoughts/${article.slug}`,
  image: article.image,
  username: "@lexluthor",
}));

const IG_POSTS: Post[] = INSTAGRAM_POSTS.map((post) => ({
  id: post.slug,
  platform: "Instagram",
  date: post.date,
  content: post.caption.split("\n").filter(Boolean).slice(0, 2).join(" "),
  url: `/instagram/${post.slug}`,
  image: post.image,
  username: "@i_m_joshwilson",
  top: post.top,
  views: post.views,
  reel: post.type === "reel",
}));

const X_FEED: Post[] = X_POSTS.map((post) => ({
  id: `${post.account}-${post.statusId}`,
  platform: "X",
  date: post.date,
  content: post.text,
  url: `/x/${post.account}/${post.statusId}`,
  username: `@${post.account}`,
  pinned: post.pinned,
}));

const MEDIUM_POSTS: Post[] = MEDIUM_ARTICLES.map((article) => ({
  id: article.slug,
  platform: "Medium",
  date: article.date,
  content: `${article.title}. ${article.excerpt}`,
  url: `/medium/${article.slug}`,
  image: article.image,
  username: "@joshwilsonwill",
  verdict: article.verdict,
}));

const PLATFORM_ICONS = {
  "AWS Builder Center": <ExternalLink size={16} />,
  Instagram: <InstagramIcon size={16} />,
  X: <span className="font-bold text-[0.8rem]">𝕏</span>,
  Medium: <span className="font-display font-bold text-[0.85rem]">M</span>,
};

function ThoughtsInner() {
  const containerRef = useRef<HTMLDivElement>(null);
  // Home teaser links here with ?platform=instagram preselected.
  const platformParam = useSearchParams().get("platform");
  const [filter, setFilter] = useState<Platform>(
    platformParam === "instagram"
      ? "Instagram"
      : platformParam === "aws"
        ? "AWS Builder Center"
        : platformParam === "x"
          ? "X"
          : platformParam === "medium"
            ? "Medium"
            : "All"
  );
  const [xAccount, setXAccount] = useState<XAccountFilter>("joshwilson_will");

  const filteredPosts =
    filter === "Instagram"
      ? IG_POSTS
      : filter === "AWS Builder Center"
        ? POSTS
        : filter === "X"
          ? X_FEED.filter((post) => post.username === `@${xAccount}`)
          : filter === "Medium"
            ? MEDIUM_POSTS
          : [
              ...IG_POSTS.filter((post) => post.top),
              ...[
                ...POSTS,
                ...IG_POSTS.filter((post) => !post.top),
                // All stays readable: latest 3 X posts per account only.
                ...X_FEED.filter((post) => post.username === "@joshwilson_will" && !post.pinned).slice(0, 3),
                ...X_FEED.filter((post) => post.username === "@gadflyrebel" && !post.pinned).slice(0, 3),
                ...MEDIUM_POSTS.slice(0, 3),
              ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)),
            ];

  useGSAP(() => {
    if (!containerRef.current) return;

    // Hero entrance
    gsap.fromTo(
      ".thoughts-hero-text",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, ease: "cubic-bezier(0.16, 1, 0.3, 1)", stagger: 0.1 }
    );

    // Filter entrance
    gsap.fromTo(
      ".filter-bar",
      { opacity: 0 },
      { opacity: 1, duration: 1, delay: 0.3 }
    );
  }, { scope: containerRef });

  // Handle post animations when filter changes
  useGSAP(() => {
    if (!containerRef.current) return;
    
    const postCards = containerRef.current.querySelectorAll(".post-card-anim");
    
    if (postCards.length > 0) {
      gsap.fromTo(
        postCards,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" }
      );
    }
  }, { scope: containerRef, dependencies: [filter, xAccount] });

  return (
    <main ref={containerRef} className="relative w-full flex flex-col min-h-screen bg-[var(--bg-primary)] overflow-x-hidden">
      <Navigation />

      <div className="fixed inset-0 z-[-1] pointer-events-none bg-gradient-to-br from-[#050505] via-[#0a0a0f] to-[#050505]" />

      <section className="w-full max-w-[1200px] mx-auto px-[clamp(1.5rem,5vw,4rem)] pt-[clamp(8rem,20vh,12rem)] pb-12">
        <BackLink href="/" className="inline-flex items-center gap-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors mb-12 text-sm font-mono uppercase tracking-widest group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </BackLink>

        <h1 className="thoughts-hero-text text-[clamp(3rem,8vw,6rem)] font-display font-bold leading-[0.9] tracking-tight text-[var(--text-primary)] mb-6">
          Thoughts.
        </h1>
        
        <div className="thoughts-hero-text max-w-[600px] mb-16">
          <ScrollRevealText className="text-[clamp(1rem,1.5vw,1.25rem)] text-[var(--text-secondary)] leading-[1.6]">
            Articles, Instagram, X and Medium posts, previewed here first, full piece on the platform.
          </ScrollRevealText>
        </div>
        
        <div className="filter-bar">
          <FilterBar activeFilter={filter} onFilterChange={setFilter} xAccount={xAccount} onXAccountChange={setXAccount} />
        </div>
      </section>

      <section className="w-full max-w-[1200px] mx-auto px-[clamp(1.5rem,5vw,4rem)] pb-[clamp(6rem,15vh,12rem)] min-h-[50vh]">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredPosts.map((post) => (
            <Link
              key={post.id}
              href={post.url}
              className="post-card-anim group block w-full bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.15)] rounded-2xl p-5 transition-all duration-300 hover:bg-[rgba(255,255,255,0.03)] hover:-translate-y-1 break-inside-avoid"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-[var(--text-primary)] font-medium text-sm">{post.username}</span>
                  <span className="text-[var(--text-tertiary)] text-xs font-mono">{post.date}</span>
                </div>
                <div className="flex items-center gap-2 text-[var(--text-tertiary)]">
                  {post.pinned && (
                    <span className="text-[0.65rem] font-mono uppercase tracking-widest bg-white text-black px-2 py-1 rounded-full">
                      Pinned
                    </span>
                  )}
                  {post.top && (
                    <span className="text-[0.65rem] font-mono uppercase tracking-widest bg-white text-black px-2 py-1 rounded-full">
                      Top post{post.views ? ` · ${fmtViews(post.views)} views` : ""}
                    </span>
                  )}
                  {post.verdict && (
                    <span className="text-[0.65rem] font-mono uppercase tracking-widest border border-[rgba(255,255,255,0.25)] text-[var(--text-secondary)] px-2 py-1 rounded-full">
                      {post.verdict}
                    </span>
                  )}
                  {post.reel && <Play size={14} fill="currentColor" />}
                  {PLATFORM_ICONS[post.platform]}
                </div>
              </div>
              
              {post.image && (
                <div className="w-full aspect-[4/3] rounded-lg overflow-hidden mb-4 border border-[rgba(255,255,255,0.04)]">
                <Image src={post.image} alt="Post attachment" width={800} height={600} className="w-full h-full object-cover grayscale opacity-80 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105" />
                </div>
              )}
              
              <p className="text-[var(--text-secondary)] text-[0.9375rem] leading-[1.6] mb-4">
                {post.content}
              </p>
              
              <div className="flex items-center text-[0.75rem] text-[var(--chrome-mid)] font-medium gap-1 group-hover:text-[var(--text-primary)] transition-colors">
                Read preview
                <ExternalLink size={12} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
              </div>
            </Link>
          ))}
        </div>
        
        {filteredPosts.length === 0 && (
          <div className="w-full py-20 text-center text-[var(--text-tertiary)]">
            No posts found for this platform.
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}

export default function ThoughtsPage() {
  return (
    <Suspense>
      <ThoughtsInner />
    </Suspense>
  );
}
