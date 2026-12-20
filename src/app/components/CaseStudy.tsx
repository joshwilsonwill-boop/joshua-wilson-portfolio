import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import BackLink from "./BackLink";

export type CaseStudyData = {
  name: string;
  tagline: string;
  role: string;
  year: string;
  liveLabel?: string;
  liveUrl?: string;
  image: string;
  problem: string;
  built: { title: string; desc: string; tag: string }[];
  stack: { label: string; value: string }[];
  status: { title: string; desc: string }[];
  principles: { title: string; desc: string }[];
  links: { label: string; url: string; primary?: boolean }[];
};

export default function CaseStudy({ data }: { data: CaseStudyData }) {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] w-full overflow-x-hidden pt-32 pb-24">
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(1.5rem,5vw,4rem)] flex flex-col gap-24">
        <div className="flex items-center gap-4 text-[0.875rem] font-mono tracking-widest uppercase text-[var(--text-tertiary)]">
          <BackLink href="/work" className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-2">
            <ArrowLeft size={16} /> Work
          </BackLink>
          <span>/</span>
          <span className="text-[var(--text-secondary)]">{data.name}</span>
        </div>

        <section className="flex flex-col gap-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <div className="flex flex-col gap-4">
              <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-[1] tracking-tight">{data.name}</h1>
              <p className="text-[clamp(1.25rem,2.5vw,1.5rem)] text-[var(--text-secondary)] font-medium max-w-[40ch] leading-[1.4]">{data.tagline}</p>
            </div>
            <div className="flex flex-col gap-6 w-full md:w-auto shrink-0 border-l border-[rgba(255,255,255,0.1)] pl-6">
              <div>
                <p className="text-[0.75rem] font-mono uppercase tracking-[0.2em] text-[var(--text-tertiary)] mb-1">Role</p>
                <p className="font-medium text-[1rem]">{data.role}</p>
              </div>
              <div>
                <p className="text-[0.75rem] font-mono uppercase tracking-[0.2em] text-[var(--text-tertiary)] mb-1">Year</p>
                <p className="font-medium text-[1rem]">{data.year}</p>
              </div>
              {data.liveUrl && (
                <div>
                  <p className="text-[0.75rem] font-mono uppercase tracking-[0.2em] text-[var(--text-tertiary)] mb-1">Live</p>
                  <a href={data.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-[1rem] hover:text-[var(--chrome-light)] transition-colors group">
                    {data.liveLabel}
                    <ExternalLink size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </a>
                </div>
              )}
            </div>
          </div>
          <div className="group w-full aspect-video relative rounded-[1rem] overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
            <Image src={data.image} alt={data.name} fill sizes="(max-width: 1200px) 100vw, 1200px" className="object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:scale-105" priority />
          </div>
        </section>

        <section className="flex flex-col gap-6 max-w-[80ch]">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight border-b border-[rgba(255,255,255,0.1)] pb-4">The Problem</h2>
          <p className="text-[1.125rem] text-[var(--text-secondary)] leading-[1.8]">{data.problem}</p>
        </section>

        <section className="flex flex-col gap-10">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight border-b border-[rgba(255,255,255,0.1)] pb-4">What I Built</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {data.built.map((item) => (
              <div key={item.title} className="flex flex-col gap-3">
                <h3 className="font-bold text-[1.25rem]">{item.title}</h3>
                <p className="text-[0.9375rem] text-[var(--text-secondary)] leading-[1.6]">{item.desc}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-[0.75rem] font-mono text-[var(--text-tertiary)]">{item.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight border-b border-[rgba(255,255,255,0.1)] pb-4">The Stack</h2>
          <div className="flex flex-col gap-4 text-[0.9375rem]">
            {data.stack.map((row) => (
              <div key={row.label} className="flex flex-col sm:flex-row gap-2 sm:gap-6">
                <span className="font-mono text-[var(--text-tertiary)] uppercase tracking-widest w-[140px] shrink-0">{row.label}</span>
                <span className="text-[var(--text-secondary)]">{row.value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight border-b border-[rgba(255,255,255,0.1)] pb-4">Current Status</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.status.map((item) => (
              <div key={item.title} className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-[1rem] p-6 flex flex-col justify-center">
                <p className="text-[2rem] font-bold font-display text-[var(--chrome-light)] mb-2">{item.title}</p>
                <p className="text-[0.875rem] text-[var(--text-secondary)] leading-[1.5]">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6 max-w-[80ch]">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight border-b border-[rgba(255,255,255,0.1)] pb-4">Working Principles</h2>
          <ul className="list-disc pl-5 flex flex-col gap-4 text-[1.125rem] text-[var(--text-secondary)] leading-[1.6]">
            {data.principles.map((item) => (
              <li key={item.title}><strong className="text-[var(--text-primary)] font-medium">{item.title}</strong> {item.desc}</li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col sm:flex-row flex-wrap gap-4 items-start sm:items-center pt-12 border-t border-[rgba(255,255,255,0.1)]">
          {data.links.map((link) =>
            link.primary ? (
              <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 bg-[var(--text-primary)] text-black px-6 py-3 rounded-full font-medium hover:bg-[var(--chrome-light)] transition-colors">
                {link.label}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            ) : (
              <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 px-6 py-3 rounded-full font-medium border border-[rgba(255,255,255,0.15)] text-[var(--text-primary)] hover:border-[rgba(255,255,255,0.35)] transition-colors">
                {link.label}
                <ExternalLink size={16} />
              </a>
            )
          )}
          <BackLink href="/work" className="group flex items-center gap-2 px-6 py-3 rounded-full font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
            Back to All Work
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </BackLink>
        </section>
      </div>
    </main>
  );
}
