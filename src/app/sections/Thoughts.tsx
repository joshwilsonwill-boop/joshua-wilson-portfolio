"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollRevealText from "../components/ScrollRevealText";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const POSTS = [
  {
    date: "Dec 17, 2026",
    title: "The shared responsibility model, explained with real breaches",
    excerpt: "Where the cloud provider's responsibility ends, where yours begins, and what real breaches teach about the line.",
    url: "https://builder.aws.com/content/3NcOe4H1ZVXCSib7UnqyMKzH6Zv/the-shared-responsibility-model-explained-with-real-breaches",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
  },
  {
    date: "Dec 16, 2026",
    title: "RAG done right: chunking, embeddings, and evaluating retrieval before you blame the model",
    excerpt: "Chunking, embeddings, and evaluating retrieval before blaming the model for a bad answer.",
    url: "https://builder.aws.com/content/3NYKwopREoeZhdpK1KJOiIekibg/rag-done-right-chunking-embeddings-and-evaluating-retrieval-before-you-blame-the-model",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
  },
  {
    date: "Dec 15, 2026",
    title: "How Bedrock Agents actually work under the hood",
    excerpt: "A plain look at how Bedrock Agents work under the hood.",
    url: "https://builder.aws.com/content/3NWL55PQZKFa3timrwbfO4U1pWY/how-bedrock-agents-actually-work-under-the-hood",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
  },
  {
    date: "Dec 14, 2026",
    title: "EC2 hands-on: launching, securing, and killing a Windows Server instance without breaking anything",
    excerpt: "Launching, securing, and killing a Windows Server instance without breaking anything.",
    url: "https://builder.aws.com/content/3NTVu2IPQb12DQ7MAbxkBGomvuI/ec2-hands-on-launching-securing-and-killing-a-windows-server-instance-without-breaking-anything",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1200",
  },
  {
    date: "Dec 14, 2026",
    title: "Cloud 101's 7 core services in plain English",
    excerpt: "The seven core cloud services, explained in plain English.",
    url: "https://builder.aws.com/content/3NSHFjCZhsK5IXohIbyvpfsIITm/cloud-101s-7-core-services-in-plain-english",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
  },
];

export default function Thoughts() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".post-card");
    
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        stagger: 0.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section id="thoughts" ref={containerRef} className="w-full max-w-[1400px] mx-auto px-[clamp(1.5rem,5vw,4rem)] py-[clamp(6rem,15vh,12rem)]">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-8">
        <div className="max-w-[600px]">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tight text-[var(--text-primary)] font-display mb-4">Thoughts</h2>
          <ScrollRevealText className="text-[1rem] text-[var(--text-secondary)] leading-[1.6]">
            Published articles on AWS Builder Center, linked to the originals.
          </ScrollRevealText>
        </div>
        <div className="hidden md:block">
          <Link href="/thoughts" className="group inline-flex items-center gap-2 text-[1rem] font-medium text-[var(--text-primary)] hover:text-[var(--chrome-light)] transition-colors">
            <span className="relative">
              View All Posts
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--chrome-mid)] transition-all duration-300 group-hover:w-full" />
            </span>
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="flex flex-col border-t border-[rgba(255,255,255,0.04)]">
        {POSTS.map((post) => (
          <Link
            key={post.title}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="post-item group py-8 lg:py-12 border-b border-[rgba(255,255,255,0.04)] grid grid-cols-1 md:grid-cols-12 gap-6 items-start hover:bg-[rgba(255,255,255,0.01)] transition-colors px-4 -mx-4 rounded-xl"
          >
            <div className="md:col-span-3 flex flex-col pt-1">
              <span className="text-[0.875rem] font-mono text-[var(--text-tertiary)] group-hover:text-[var(--text-secondary)] transition-colors">
                {post.date}
              </span>
            </div>
            
            <div className="md:col-span-6 flex flex-col gap-3">
              <h3 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold text-[var(--text-primary)] group-hover:text-[var(--chrome-light)] transition-colors">
                {post.title}
              </h3>
              <p className="text-[1rem] text-[var(--text-secondary)] leading-[1.6]">
                {post.excerpt}
              </p>
            </div>
            
            <div className="md:col-span-3 w-full md:w-3/4 ml-auto aspect-video rounded-lg overflow-hidden border border-[rgba(255,255,255,0.04)] bg-[var(--bg-surface)] mt-4 md:mt-0">
              <Image
                src={post.image} 
                alt={post.title}
                width={1200}
                height={675}
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          </Link>
        ))}
      </div>

      <div className="md:hidden mt-12 flex justify-center">
        <Link href="/thoughts" className="group inline-flex items-center gap-2 text-[1rem] font-medium text-[var(--text-primary)] hover:text-[var(--chrome-light)] transition-colors">
          <span className="relative">
            View All Posts
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--chrome-mid)] transition-all duration-300 group-hover:w-full" />
          </span>
          <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
