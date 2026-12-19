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

type Project = {
  title: string;
  tag: string;
  desc: string;
  tags: string[];
  image?: string;
  placeholderText?: string;
  link?: string;
};

const PROJECTS: Project[] = [
  {
    title: "PROMETHEUS",
    tag: "CO-FOUNDER, IN DEVELOPMENT",
    desc: "AI video editing platform. You record. We edit. We publish. Still building and validating the workflow from raw footage to a publishable cut.",
    tags: ["Next.js", "FFmpeg", "Remotion"],
    image: "/images/prometheus-landing.png",
    link: "/work/prometheus",
  },
  {
    title: "TELLBREAK: SEAT DUEL",
    tag: "LIVE GAME, SKY'S THE LIMIT CATEGORY 3",
    desc: "A 60-second, three-lane read-and-counter arcade game for event booths. Every player faces the same seeded challenge, feints arrive in the final 10 seconds, and the champion is a validated replay.",
    tags: ["TypeScript", "React", "Three.js"],
    placeholderText: "TELLBREAK: SEAT DUEL",
    link: "https://tellbreak-amber.vercel.app",
  },
  {
    title: "X CONTENT OS",
    tag: "PYTHON, EDITORIAL INTELLIGENCE",
    desc: "Local-first content operating system for one X account: source ingestion, deduplication, opportunity scoring, quality gates, repetition detection, and Telegram review. Read-only intelligence, no automated publishing. Phase 6 complete, not yet fully production-ready.",
    tags: ["Python", "SQLite", "Telegram"],
    placeholderText: "X CONTENT OS",
    link: "https://github.com/joshwilsonwill-boop/x-content-os",
  },
  {
    title: "TINY CHESS",
    tag: "4 KB PYTHON ENGINE",
    desc: "A chess engine in 4,096 bytes of Python: 0x88 board, alpha-beta search with quiescence, MVV-LVA ordering, iterative deepening to a fixed node budget. Deterministic, standard library only.",
    tags: ["Python", "Alpha-Beta", "Deterministic"],
    placeholderText: "TINY CHESS",
    link: "https://github.com/joshwilsonwill-boop/tiny-chess",
  },
];

export default function Work() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".project-card");
    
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
    <section id="work" ref={containerRef} className="w-full max-w-[1400px] mx-auto px-[clamp(1.5rem,5vw,4rem)] py-[clamp(6rem,15vh,12rem)]">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
        <div>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tight text-[var(--text-primary)] font-display mb-2">Featured Projects</h2>
          <ScrollRevealText className="text-[1rem] text-[var(--text-secondary)]">Work that speaks for itself.</ScrollRevealText>
        </div>
        <div className="hidden md:block">
          <Link href="/work" className="group inline-flex items-center gap-2 text-[1rem] font-medium text-[var(--text-primary)] hover:text-[var(--chrome-light)] transition-colors">
            <span className="relative">
              View All Work
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--chrome-mid)] transition-all duration-300 group-hover:w-full" />
            </span>
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {PROJECTS.map((project) => (
          <Link
            key={project.title}
            href={project.link || "/work"}
            target={project.link?.startsWith("http") ? "_blank" : undefined}
            rel={project.link?.startsWith("http") ? "noopener noreferrer" : undefined}
            className="project-card group flex flex-col bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.12)] hover:-translate-y-1 transition-all duration-300 rounded-[1rem] overflow-hidden"
          >
            {/* Thumbnail */}
            <div className="w-full aspect-video relative overflow-hidden bg-[var(--bg-surface)] border-b border-[rgba(255,255,255,0.04)]">
              {project.image ? (
                <Image
                  src={project.image} 
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#111] grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0 group-hover:bg-[#1a1a1a]">
                  <span className="text-[var(--text-tertiary)] font-mono text-sm tracking-widest text-center px-6 opacity-60">
                    {project.placeholderText}
                  </span>
                </div>
              )}
            </div>
            
            {/* Content (Asymmetric padding) */}
            <div className="flex flex-col pt-8 pb-10 pl-[clamp(1.5rem,4vw,3.5rem)] pr-[clamp(1.5rem,2vw,2rem)] flex-1">
              <span className="text-[0.75rem] font-mono tracking-[0.2em] uppercase text-[var(--text-tertiary)] mb-4 block">
                {project.tag}
              </span>
              
              <h3 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight text-[var(--text-primary)] leading-[1.1] mb-4 transition-colors group-hover:text-[var(--chrome-light)]">
                {project.title}
              </h3>
              
              <p className="text-[0.875rem] md:text-[1rem] text-[var(--text-secondary)] leading-[1.6] mb-8 line-clamp-3">
                {project.desc}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full border border-[rgba(255,255,255,0.1)] text-[0.75rem] font-mono text-[var(--text-secondary)]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="md:hidden mt-12 flex justify-center">
        <Link href="/work" className="group inline-flex items-center gap-2 text-[1rem] font-medium text-[var(--text-primary)] hover:text-[var(--chrome-light)] transition-colors">
          <span className="relative">
            View All Work
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--chrome-mid)] transition-all duration-300 group-hover:w-full" />
          </span>
          <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
