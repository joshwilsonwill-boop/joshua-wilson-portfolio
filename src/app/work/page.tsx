"use client";

import { useRef } from "react";
import BackLink from "../components/BackLink";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Navigation from "../components/Navigation";
import ScrollRevealText from "../components/ScrollRevealText";
import Footer from "../sections/Footer";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "PROMETHEUS",
    tag: "CO-FOUNDER, IN DEVELOPMENT",
    desc: "AI video editing platform. You record. We edit. We publish. Still building and validating the workflow from raw footage to a publishable cut.",
    tags: ["Next.js", "FFmpeg", "Remotion"],
    image: "/images/prometheus-landing.png",
    id: "prometheus",
    link: "/work/prometheus",
  },
  {
    title: "TELLBREAK: SEAT DUEL",
    tag: "LIVE GAME, SKY'S THE LIMIT CATEGORY 3",
    desc: "A 60-second, three-lane read-and-counter arcade game for event booths. Every player faces the same seeded challenge, feints arrive in the final 10 seconds, and the champion is a validated replay.",
    tags: ["TypeScript", "React", "Three.js"],
    image: "https://raw.githubusercontent.com/joshwilsonwill-boop/tellbreak/main/docs/screenshots/03-gameplay-telegraph.png",
    id: "tellbreak",
    link: "/work/tellbreak",
  },
];

export default function WorkPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".work-grid-card");

    // Hero entrance
    gsap.fromTo(
      ".work-hero-text",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, ease: "cubic-bezier(0.16, 1, 0.3, 1)", stagger: 0.1 }
    );

    // Cards entrance
    gsap.fromTo(
      cards,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".work-grid",
          start: "top 80%",
        },
      }
    );
  }, { scope: containerRef });

  return (
    <main ref={containerRef} className="relative w-full flex flex-col min-h-screen bg-[var(--bg-primary)] overflow-x-hidden">
      <Navigation />

      {/* Background Gradient to match void theme */}
      <div className="fixed inset-0 z-[-1] pointer-events-none bg-gradient-to-br from-[#050505] via-[#0a0a0f] to-[#050505]" />

      <section className="w-full max-w-[1600px] mx-auto px-[clamp(1.5rem,5vw,4rem)] pt-[clamp(8rem,20vh,12rem)] pb-12">
        <BackLink href="/" className="inline-flex items-center gap-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors mb-12 text-sm font-mono uppercase tracking-widest group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </BackLink>

        <h1 className="work-hero-text text-[clamp(3rem,10vw,8rem)] font-display font-bold leading-[0.9] tracking-tight text-[var(--text-primary)] mb-6">
          Selected<br />Work.
        </h1>
        
        <div className="work-hero-text max-w-[600px]">
          <ScrollRevealText className="text-[clamp(1rem,1.5vw,1.25rem)] text-[var(--text-secondary)] leading-[1.6]">
            Real projects, with links to the live work, the code, or the writeup.
          </ScrollRevealText>
        </div>
      </section>

      <section className="w-full max-w-[1600px] mx-auto px-[clamp(1.5rem,5vw,4rem)] pb-[clamp(6rem,15vh,12rem)]">
        <div className="work-grid grid grid-cols-1 md:grid-cols-2 gap-[clamp(2rem,4vw,3rem)]">
          {PROJECTS.map((project, idx) => (
            <Link
              key={idx}
              href={project.link || "/work"}
              target={project.link.startsWith("http") ? "_blank" : undefined}
              rel={project.link.startsWith("http") ? "noopener noreferrer" : undefined}
              id={project.id}
              className="work-grid-card group relative w-full rounded-[1rem] overflow-hidden bg-[var(--bg-surface)] aspect-[4/3] border border-[rgba(255,255,255,0.06)]"
            >
              {/* Image Container with Parallax wrapper */}
              <div className="absolute inset-0">
                {"image" in project && project.image ? (
                <Image
                  src={project.image} 
                  alt={project.title}
                  width={1200}
                  height={900}
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  loading="lazy"
                />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#111]">
                    <span className="text-[var(--text-tertiary)] font-mono text-sm tracking-widest text-center px-6 opacity-60">
                      {project.title}
                    </span>
                  </div>
                )}
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.92)] via-[rgba(0,0,0,0.45)] to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-[clamp(1.5rem,3vw,3rem)] flex flex-col justify-end">
                <span className="text-[0.75rem] font-mono tracking-[0.2em] uppercase text-[var(--chrome-light)] mb-3 block transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  {project.tag}
                </span>
                
                <h3 className="font-display font-bold text-[clamp(1.75rem,3.5vw,2.75rem)] tracking-tight text-white leading-[1.1] mb-3 transform translate-y-0 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] drop-shadow-2xl">
                  {project.title}
                </h3>
                <p className="text-[0.9375rem] text-[rgba(255,255,255,0.82)] leading-[1.55] mb-5 line-clamp-2 max-w-[52ch]">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 rounded-full bg-[rgba(255,255,255,0.1)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] text-[0.75rem] font-mono text-white shadow-xl">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
