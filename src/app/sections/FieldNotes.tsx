"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollRevealText from "../components/ScrollRevealText";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const NOTES = [
  {
    date: "Dec 2026",
    title: "Tellbreak: replays you can trust, within honest limits",
    excerpt: "Devpost writeup for Tellbreak: Seat Duel, the 60-second seeded booth game.",
    readTime: "Devpost",
    url: "https://devpost.com/software/tellbreak-seat-duel",
    image: "/images/note-grid.jpg",
  },
  {
    date: "Dec 11, 2026",
    title: "The S3 simulation taught me three controls beginners mix up: versioning, bucket policies, and presigned URLs",
    excerpt: "Versioning, bucket policies, and presigned URLs are three different controls. The simulation made that concrete.",
    readTime: "AWS Builder Center",
    url: "https://builder.aws.com/content/3NJzCD3M2XjkGMZ4t1toMmWMcN0/the-s3-simulation-taught-me-three-controls-beginners-mix-up-versioning-bucket-policies-and-presigned-urls",
    image: "/images/note-modal.jpg",
  },
  {
    date: "Dec 11, 2026",
    title: "What SimuLearn taught me about building with Bedrock agents",
    excerpt: "What the SimuLearn exercises taught me about building with Bedrock agents.",
    readTime: "AWS Builder Center",
    url: "https://builder.aws.com/content/3NKOLGgblFahWafUS2SlyxDv4jS/what-simulearn-taught-me-about-building-with-bedrock-agents",
    image: "/images/note-t4.jpg",
  },
  {
    date: "Dec 10, 2026",
    title: "Defense in Depth Against Prompt Injection",
    excerpt: "Notes on defense in depth against prompt injection.",
    readTime: "AWS Builder Center",
    url: "https://builder.aws.com/content/3NGljOtGxtbxIkHjVYcSOUgh63J/defense-in-depth-against-prompt-injection",
    image: "/images/lab-chrome.jpg",
  },
];

export default function FieldNotes() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll(".field-note-item");
    
    gsap.fromTo(
      items,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        stagger: 0.1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section id="field-notes" ref={containerRef} className="w-full max-w-[1400px] mx-auto px-[clamp(1.5rem,5vw,4rem)] py-[clamp(6rem,15vh,12rem)]">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-8">
        <div>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tight text-[var(--text-primary)] font-display mb-2">FIELD NOTES</h2>
          <ScrollRevealText className="text-[1rem] text-[var(--text-secondary)]">Investigations, failures, rabbit holes, and things I'm learning.</ScrollRevealText>
        </div>
        <div className="hidden md:block">
          <Link href="/field-notes" className="group inline-flex items-center gap-2 text-[1rem] font-medium text-[var(--text-primary)] hover:text-[var(--chrome-light)] transition-colors">
            <span className="relative">
              View All Field Notes
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--chrome-mid)] transition-all duration-300 group-hover:w-full" />
            </span>
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <div className="flex flex-col border-t border-[rgba(255,255,255,0.04)]">
        {NOTES.map((note, idx) => (
          <Link
            key={idx}
            href={note.url}
            target="_blank"
            rel="noopener noreferrer"
            className="field-note-item group py-8 lg:py-12 border-b border-[rgba(255,255,255,0.04)] flex flex-col hover:bg-[rgba(255,255,255,0.01)] transition-colors px-4 -mx-4 rounded-xl gap-6 md:flex-row md:items-start"
          >
            <div className="w-full md:w-32 shrink-0 flex flex-col gap-1">
               <p className="font-mono text-[0.875rem] text-[var(--text-tertiary)] opacity-60 group-hover:text-[var(--text-secondary)] transition-colors">{note.date}</p>
               <span className="font-mono text-[0.75rem] text-[var(--text-tertiary)] opacity-60 mt-1">{note.readTime}</span>
            </div>
            
            <div className="flex flex-col gap-3 flex-1">
               <h3 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold text-[var(--text-primary)] group-hover:text-[var(--chrome-light)] transition-colors leading-tight">{note.title}</h3>
               <p className="text-[1rem] text-[var(--text-secondary)] leading-[1.6] max-w-[80ch] opacity-80">{note.excerpt}</p>
            </div>
            
            <div className="w-full md:w-[240px] shrink-0 mt-4 md:mt-0 ml-auto aspect-video rounded-lg overflow-hidden border border-[rgba(255,255,255,0.04)] bg-[var(--bg-surface)]">
              <Image
                src={note.image} 
                alt={note.title}
                width={400}
                height={225}
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          </Link>
        ))}
      </div>

      <div className="md:hidden mt-12 flex justify-center">
        <Link href="/field-notes" className="group inline-flex items-center gap-2 text-[1rem] font-medium text-[var(--text-primary)] hover:text-[var(--chrome-light)] transition-colors">
          <span className="relative">
            View All Field Notes
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--chrome-mid)] transition-all duration-300 group-hover:w-full" />
          </span>
          <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
