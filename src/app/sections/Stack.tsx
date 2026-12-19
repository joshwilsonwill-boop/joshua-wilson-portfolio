"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollRevealText from "../components/ScrollRevealText";
import { Atom, Bot, Cloud, Database, Film, FlaskConical, GitBranch, Plug, SearchCheck, Snowflake, Sparkles, Terminal, type LucideIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type StackItem = { name: string; desc: string; svgPath?: string; Icon?: LucideIcon };

const STACK: StackItem[] = [
  { name: "Next.js", desc: "App Router, server components, static export", svgPath: "M14.438 23.957c-1.579.028-3.15-.224-4.63-.739a11.97 11.97 0 0 1-5.756-3.805 11.956 11.956 0 0 1-2.614-5.23 11.968 11.968 0 0 1 .158-6.953 11.96 11.96 0 0 1 3.208-5.59 11.94 11.94 0 0 1 5.393-3.056 11.973 11.973 0 0 1 6.946.012 11.963 11.963 0 0 1 5.666 3.087 11.952 11.952 0 0 1 3.245 5.57 11.962 11.962 0 0 1 .176 6.954 11.956 11.956 0 0 1-2.583 5.247 11.958 11.958 0 0 1-5.71 3.847 12.012 12.012 0 0 1-3.499.657Zm-4.996-15.01L16.5 20.08a9.888 9.888 0 0 0 4.091-6.176L9.442 8.947Zm7.228 10.37 1.341-1.636V8.947h-1.34Z" },
  { name: "TypeScript", desc: "Type-safe everything", svgPath: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c3.125 0 5.125 2.162 5.125 4.887 0 2.924-2.224 5.224-5.386 5.224-1.362 0-2.612-.413-3.524-1.15l1.05-1.787c.812.562 1.762 1.012 2.624 1.012 1.575 0 2.45-1 2.45-2.062 0-1.187-.925-1.837-2.687-2.65-2.312-.962-3.8-2.124-3.8-4.248 0-2.5 1.95-4.224 4.148-4.224 1.387 0 2.487.388 3.237.938l-.937 1.838c-.537-.375-1.462-.838-2.362-.838-1.225 0-1.925.75-1.925 1.638 0 1.125.875 1.637 2.687 2.424m-10.748 9.85H4.215V11.45H.615V9.45h7.125v2h-3.6v8.15z" },
  { name: "Tailwind CSS", desc: "Utility-first, design-system native", svgPath: "M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" },
  { name: "Framer Motion", desc: "React animation orchestration", svgPath: "M12 0h12v12L12 0zM0 12h12v12L0 12zM12 12h12v12l-6-6-6-6zM0 0h12v12L0 0z" },
  { name: "GSAP", desc: "Scroll-driven timelines, complex sequences", svgPath: "M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z" },
  { name: "Three.js / R3F", desc: "WebGL scenes, spatial experiences", svgPath: "M12.022 0 0 6.953l12.022 6.952V0ZM0 17.065l12.022 6.935V17.04ZM24 6.953 11.978 0v13.905ZM11.978 24l12.022-6.935L11.978 17.04Z" },
  { name: "Python", desc: "Automation, data, backend when needed", svgPath: "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23-.01-1.35V5.55l.03-1.06.07-.94.13-.84.2-.74.26-.65.34-.57.42-.5.5-.43.59-.36.69-.29.8-.23.9-.17 1.01-.11 1.13-.05h3.04L13.8.06l.45.12zM15.6 10.43l.59-.05.59-.14.5-.22.41-.27.33-.32.27-.35.2-.36.15-.37.1-.35.07-.32.04-.27.02-.21v-3.06H20.83l.21.03.28.07.32.12.35.18.36.26.36.36.35.46.32.59.28.73.21.88.14 1.05.05 1.23.01 1.35v6.4l-.03 1.06-.07.94-.13.84-.2.74-.26.65-.34.57-.42.5-.5.43-.59.36-.69.29-.8.23-.9.17-1.01.11-1.13.05h-3.04l-1.05-.06-.45-.12-.9-.2-.73-.26-.59-.3-.45-.32-.34-.34-.25-.34-.16-.33-.1-.3-.04-.26-.02-.2.01-.13V15.5l.05-.63.13-.55.21-.46.26-.38.3-.31.33-.25.35-.19.35-.14.33-.1.3-.07.26-.04.21-.02h4.52l.69-.05zM5.4 3.73a1.18 1.18 0 1 0 0 2.36 1.18 1.18 0 0 0 0-2.36zm13.2 14.18a1.18 1.18 0 1 0 0 2.36 1.18 1.18 0 0 0 0-2.36z" },
  { name: "Supabase", desc: "Postgres, auth, real-time", svgPath: "M21.362 9.354H12V.163a.16.16 0 0 0-.275-.112L2.091 10.354A1.218 1.218 0 0 0 2.955 12h9.045v9.837a.16.16 0 0 0 .275.112l9.954-10.406a1.218 1.218 0 0 0-.867-2.189Z" },
  { name: "PostgreSQL", desc: "Relational data", svgPath: "M11.905 0c-4.463 0-5.467 1.205-5.467 3.238 0 1.954.912 2.766 2.33 3.65l1.97.94c.324.161.802.433 1.096.643-1.637-.184-3.518-.328-5.32-.422L2.73 7.848s-.59.046-1.066.302L.375 8.879l-1.07.604c-.339.224-1.096.793-1.096.793S1.632 9.5 3.333 9.488C2.553 9.945 1.545 10.741 0 11.83l.873-.105c2.451-.314 4.542-.51 7.23-.623l-3.235 1.057-2.733.896-.282.115c-.413.197-1.393.818-1.393.818s3.473-1.258 5.702-1.724l2.164-.473-4.148 1.706-2.923 1.181-.225.105s-1.503.86-2.17 1.34c3.968-1.892 5.518-2.52 7.728-3.32l2.646-1.026c.725-.333.155.674.155.674l-4.158 2.05-3.084 1.517-.2.11s-1.242.812-2.117 1.488l2.673-1.295 4.962-2.453 1.492-.76c.404-.26.24.493.24.493l-4.225 2.502-3.235 1.9-.307.25c-.563.504-2.144 2.148-2.144 2.148s3.447-2.316 6.306-4.041l3.526-2.155c.783-.497.514.398.514.398l-3.593 2.75-2.822 2.152-.257.24s-1.42 1.636-2.003 2.392l2.57-1.838 5.286-3.843c1.03-.84.773-.021.773-.021L8.38 18.232l-2.43 2.378-.204.246c-.463.633-1.745 2.766-1.745 2.766s3.04-3.076 5.626-5.461l3.96-3.666c.883-.88.948.068.948.068L10.36 18.66l-2.07 2.65-.17.248c-.407.674-1.393 2.684-1.393 2.684l2.138-2.359 4.38-4.99c.983-.984 1.135.093 1.135.093l-3.565 4.674-1.433 2.096-.134.227c-.283.565-.968 2.215-.968 2.215s2.327-2.548 4.223-4.707L15.65 18l1.092-1.077.925.32c.168.058.468-.135.468-.135 0 2.201-.013 4.222 1.763 5.485C21.734 23.9 24 22.84 24 19.824c0-2.436-.92-3.08-2.28-3.791l-1.99-.958c-.375-.187-.803-.434-1.125-.662 1.848.214 3.738.359 5.346.432l3.415.176s.486-.062.885-.316l1.05-.67.928-.62c.304-.216.974-.78.974-.78s-1.19.467-2.883.57c.725-.436 1.636-1.144 2.97-2.135l-.75.092c-2.48.297-4.57.48-7.258.59l3.197-1.026 2.775-.89.284-.112s1.428-.84 1.428-.84-3.535 1.258-5.807 1.74l-2.12.443 4.14-1.681 2.986-1.185.226-.1s1.53-.883 2.196-1.37c-4.004 1.88-5.591 2.492-7.85 3.284l-2.573.99c-.732.338-.15.666-.15.666l4.237-2.072 3.125-1.52.2-.108s1.256-.83 2.13-1.516l-2.733 1.306L20.25 12.35l-1.455.733c-.417.26-.26-.48-.26-.48l4.316-2.535 3.27-1.905.31-.248c.57-.52 2.174-2.184 2.174-2.184s-3.52 2.333-6.427 4.085L18.6 11.99c-.8.497-.528-.403-.528-.403l3.654-2.778 2.854-2.162.257-.238s1.424-1.638 2.016-2.41l-2.65 1.874-5.38 3.874c-1.05.85-.78.02-.78.02l4.22-3.86 2.456-2.392.204-.242s1.77-2.793 1.77-2.793-3.1 3.098-5.734 5.514L16.666 12l-.9-.906-.968-.047S14.288 12.193 14 12.563c-.332.427-.585 1.054-.585 1.94 0 2.228 1.135 2.82 2.766 3.633l1.83.896c.642.31 1.632.744 1.632 1.673 0 1.572-1.127 2.083-2.613 2.083-2.124 0-2.846-.948-2.846-1.554l.013-1.136h-2.15l-.01 1.047c0 1.927 1.56 3.11 4.908 3.11 4.398 0 5.093-1.895 5.093-3.195 0-2.072-1.066-2.62-2.52-3.3l-1.928-.936c-.466-.226-1.517-.678-1.517-1.644 0-1.144.757-1.802 2.204-1.802 1.737 0 2.451.983 2.451 1.48v1.173h2.15v-1.172c0-1.574-1.185-3.033-4.502-3.033Z" },
  { name: "Docker", desc: "Containerization", svgPath: "M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z" },
  { name: "React", desc: "Component UI, hooks, product surfaces", Icon: Atom },
  { name: "Remotion", desc: "Video as React components, programmable edits", Icon: Film },
  { name: "FFmpeg", desc: "Rendering, conversion, media pipelines", Icon: Terminal },
  { name: "SQL", desc: "Analysis, modelling, data questions", Icon: Database },
  { name: "REST APIs", desc: "Design, integration, auth flows", Icon: Plug },
  { name: "AWS", desc: "Compute, storage, security, serverless fundamentals", Icon: Cloud },
  { name: "MCP", desc: "Model Context Protocol, tool use, function calling", Icon: Bot },
  { name: "LLM Evaluation", desc: "Judging output quality, not just generating it", Icon: SearchCheck },
  { name: "PySpark", desc: "Data pipelines at scale", Icon: Sparkles },
  { name: "Snowflake", desc: "Warehouse SQL, data engineering", Icon: Snowflake },
  { name: "Testing and QA", desc: "uTest and test.io, cases, issue reporting", Icon: FlaskConical },
  { name: "Git and GitHub", desc: "Branch discipline, review, shipping", Icon: GitBranch },
];

const PRIMARY_STACK_NAMES = new Set([
  "Next.js",
  "TypeScript",
  "React",
  "Python",
  "PostgreSQL",
  "Supabase",
  "Three.js / R3F",
  "Remotion",
]);

const PRIMARY_STACK = STACK.filter((tech) => PRIMARY_STACK_NAMES.has(tech.name));
const SECONDARY_STACK = STACK.filter((tech) => !PRIMARY_STACK_NAMES.has(tech.name));

export default function Stack() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll(".tech-card");

    gsap.fromTo(
      cards,
      { autoAlpha: 0, y: 40, rotateX: 12, transformPerspective: 1000 },
      {
        autoAlpha: 1,
        y: 0,
        rotateX: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="w-full max-w-[1400px] mx-auto px-[clamp(1.5rem,5vw,4rem)] py-[clamp(6rem,15vh,12rem)]"
      id="stack"
    >
      <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
        <div className="lg:w-[35%] lg:sticky lg:top-[20vh]">
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-bold tracking-tight mb-4 skew-on-scroll">Current Loop</h2>
          <ScrollRevealText className="text-[var(--text-secondary)] text-lg mb-6">The tools I reach for, repeatedly.</ScrollRevealText>
          <ScrollRevealText className="text-[var(--text-tertiary)] text-[1rem] leading-[1.7]">
            My stack is not a list of buzzwords. It is a loop, a recurrent pattern of technologies I have mastered and combined in dozens of configurations. These are the tools I trust when the deadline is tight and the stakes are high.
          </ScrollRevealText>
        </div>

        <div className="lg:w-[65%] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {PRIMARY_STACK.map((tech, index) => (
            <div
              key={index}
              className="tech-card group flex flex-col gap-3 p-6 rounded-[0.75rem] border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)] transition-all duration-300 ease-out hover:-translate-y-[2px] hover:border-[rgba(255,255,255,0.12)]"
            >
              <div className="w-10 h-10 rounded-[0.5rem] bg-[var(--chrome-dark)] flex items-center justify-center mb-2 border border-[rgba(255,255,255,0.04)]">
                {tech.svgPath ? (
                  <svg className="w-5 h-5 text-[var(--text-tertiary)] transition-colors duration-300 group-hover:text-[var(--chrome-light)]" viewBox="0 0 24 24" fill="currentColor">
                    <path d={tech.svgPath} />
                  </svg>
                ) : tech.Icon ? (
                  <tech.Icon className="w-5 h-5 text-[var(--text-tertiary)] transition-colors duration-300 group-hover:text-[var(--chrome-light)]" />
                ) : null}
              </div>
              <h3 className="font-mono text-[var(--text-primary)] tracking-tight text-[clamp(1.25rem,2vw,1.5rem)]">{tech.name}</h3>
              <p className="text-[clamp(0.875rem,1.2vw,1.125rem)] text-[var(--text-tertiary)] leading-[1.6]">{tech.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 border-y border-[rgba(255,255,255,0.08)]">
        <div className="grid lg:grid-cols-[minmax(12rem,0.7fr)_minmax(0,2fr)] lg:divide-x lg:divide-[rgba(255,255,255,0.08)]">
          <div className="flex flex-col justify-between gap-8 py-8 lg:pr-10 lg:py-10">
            <div>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[var(--chrome-mid)]">02 / Also use</p>
              <p className="mt-4 max-w-[17rem] text-[clamp(1.15rem,2vw,1.5rem)] leading-[1.2] text-[var(--text-primary)]">Supporting systems for when the constraint changes.</p>
            </div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-[var(--text-tertiary)]">{SECONDARY_STACK.length} tools in rotation</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 lg:pl-10">
            {SECONDARY_STACK.map((tech, index) => (
              <div
                key={tech.name}
                tabIndex={0}
                className={`group relative border-t border-[rgba(255,255,255,0.08)] py-5 outline-none transition-colors duration-500 sm:px-4 ${index === 0 ? "border-t-0" : ""} ${index < 2 ? "sm:border-t-0" : ""} ${index < 3 ? "xl:border-t-0" : ""}`}
              >
                <span className="absolute left-0 top-0 h-px w-0 bg-[var(--chrome-light)] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-full group-focus:w-full" />
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-[0.65rem] text-[var(--text-tertiary)]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="font-mono text-[0.9rem] tracking-tight text-[var(--text-secondary)] transition-colors duration-500 group-hover:text-[var(--chrome-light)] group-focus:text-[var(--chrome-light)]">{tech.name}</span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="h-px w-4 bg-[var(--chrome-dark)] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:w-8 group-hover:bg-[var(--chrome-mid)] group-focus:w-8 group-focus:bg-[var(--chrome-mid)]" />
                  <span className="text-[0.7rem] leading-5 text-[var(--text-tertiary)]">{tech.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
