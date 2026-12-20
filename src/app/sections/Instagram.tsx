"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollRevealText from "../components/ScrollRevealText";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { INSTAGRAM_POSTS } from "../lib/instagram";
import InstagramGrid from "../components/InstagramGrid";

gsap.registerPlugin(ScrollTrigger);

export default function Instagram() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      gsap.fromTo(
        containerRef.current.querySelectorAll(".ig-card"),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "cubic-bezier(0.16, 1, 0.3, 1)",
          stagger: 0.06,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      id="instagram"
      ref={containerRef}
      className="w-full max-w-[1400px] mx-auto px-[clamp(1.5rem,5vw,4rem)] py-[clamp(6rem,15vh,12rem)]"
    >
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-8">
        <div className="max-w-[600px]">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tight text-[var(--text-primary)] font-display mb-4">
            From Instagram
          </h2>
          <ScrollRevealText className="text-[1rem] text-[var(--text-secondary)] leading-[1.6]">
            Top posts and the latest from @i_m_joshwilson. Previewed here,
            full post on Instagram.
          </ScrollRevealText>
        </div>
        <div className="hidden md:block">
          <Link
            href="/thoughts?platform=instagram"
            className="group inline-flex items-center gap-2 text-[1rem] font-medium text-[var(--text-primary)] hover:text-[var(--chrome-light)] transition-colors"
          >
            <span className="relative">
              See all on Thoughts
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--chrome-mid)] transition-all duration-300 group-hover:w-full" />
            </span>
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      <InstagramGrid posts={INSTAGRAM_POSTS.slice(0, 5)} />
      <div className="md:hidden mt-12 flex justify-center">
        <Link
          href="/thoughts?platform=instagram"
          className="group inline-flex items-center gap-2 text-[1rem] font-medium text-[var(--text-primary)]"
        >
          See all on Thoughts
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
