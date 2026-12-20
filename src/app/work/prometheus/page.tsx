import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import BackLink from "../../components/BackLink";

export default function PrometheusCaseStudy() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] w-full overflow-x-hidden pt-32 pb-24">
      <div className="w-full max-w-[1200px] mx-auto px-[clamp(1.5rem,5vw,4rem)] flex flex-col gap-24">
        
        {/* Navigation & Breadcrumbs */}
        <div className="flex items-center gap-4 text-[0.875rem] font-mono tracking-widest uppercase text-[var(--text-tertiary)]">
          <BackLink href="/work" className="hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-2">
            <ArrowLeft size={16} /> Work
          </BackLink>
          <span>/</span>
          <span className="text-[var(--text-secondary)]">Prometheus Studio</span>
        </div>

        {/* SECTION 1: Case Study Hero */}
        <section className="flex flex-col gap-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <div className="flex flex-col gap-4">
              <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,5rem)] leading-[1] tracking-tight">
                Prometheus Studio
              </h1>
              <p className="text-[clamp(1.25rem,2.5vw,1.5rem)] text-[var(--text-secondary)] font-medium max-w-[40ch] leading-[1.4]">
                AI video editing platform. You record. We edit. We publish.
              </p>
            </div>

            <div className="flex flex-col gap-6 w-full md:w-auto shrink-0 border-l border-[rgba(255,255,255,0.1)] pl-6">
              <div>
                <p className="text-[0.75rem] font-mono uppercase tracking-[0.2em] text-[var(--text-tertiary)] mb-1">Role</p>
                <p className="font-medium text-[1rem]">Co-founder and Software Engineer</p>
              </div>
              <div>
                <p className="text-[0.75rem] font-mono uppercase tracking-[0.2em] text-[var(--text-tertiary)] mb-1">Year</p>
                <p className="font-medium text-[1rem]">2026–Present</p>
              </div>
              <div>
                <p className="text-[0.75rem] font-mono uppercase tracking-[0.2em] text-[var(--text-tertiary)] mb-1">Live</p>
                <a href="https://prometheusstudio.tech" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-[1rem] hover:text-[var(--chrome-light)] transition-colors group">
                  prometheusstudio.tech
                  <ExternalLink size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>

          <div className="w-full aspect-video relative rounded-[1rem] overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
            <Image 
              src="/images/prometheus-landing.png"
              alt="Prometheus Studio"
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
              priority
            />
          </div>
        </section>

        {/* SECTION 2: The Problem */}
        <section className="flex flex-col gap-6 max-w-[80ch]">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight text-[var(--text-primary)] border-b border-[rgba(255,255,255,0.1)] pb-4">
            The Problem
          </h2>
          <p className="text-[1.125rem] text-[var(--text-secondary)] leading-[1.8]">
            Recording takes an hour. Editing can take four more: cuts, caption timing, styling, and export. Prometheus is being built to close that gap, so a creator can record once and publish without the manual editing burden in between.
          </p>
        </section>

        {/* SECTION 3: What I Built */}
        <section className="flex flex-col gap-10">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight text-[var(--text-primary)] border-b border-[rgba(255,255,255,0.1)] pb-4">
            What I Built
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-[1.25rem]">Transcription and Captions</h3>
              <p className="text-[0.9375rem] text-[var(--text-secondary)] leading-[1.6]">Turning speech into timed captions is the first step from raw footage to an edit a viewer can follow with the sound off.</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-[0.75rem] font-mono text-[var(--text-tertiary)]">TypeScript · Captions</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-[1.25rem]">Edit Planning</h3>
              <p className="text-[0.9375rem] text-[var(--text-secondary)] leading-[1.6]">Finding the important moments and cutting dead space, so the published cut keeps the point and drops the waiting.</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-[0.75rem] font-mono text-[var(--text-tertiary)]">Next.js · TypeScript</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-[1.25rem]">Kinetic Typography</h3>
              <p className="text-[0.9375rem] text-[var(--text-secondary)] leading-[1.6]">Caption styling and motion graphics built as code, so a style can be repeated across videos instead of rebuilt by hand.</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-[0.75rem] font-mono text-[var(--text-tertiary)]">Remotion · React</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-[1.25rem]">Rendering</h3>
              <p className="text-[0.9375rem] text-[var(--text-secondary)] leading-[1.6]">Assembling the final video file from the edit plan, captions, and motion graphics.</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-[0.75rem] font-mono text-[var(--text-tertiary)]">FFmpeg · Remotion</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-[1.25rem]">Publishing Workflow</h3>
              <p className="text-[0.9375rem] text-[var(--text-secondary)] leading-[1.6]">The product promise is one path: record once, get a publishable cut, and publish it without spending hours in an editor.</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-[0.75rem] font-mono text-[var(--text-tertiary)]">Next.js · Supabase</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-[1.25rem]">Validation</h3>
              <p className="text-[0.9375rem] text-[var(--text-secondary)] leading-[1.6]">Prometheus is still building and validating. The workflow is being tested against real creator footage before any scale claims are made.</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="px-3 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-[0.75rem] font-mono text-[var(--text-tertiary)]">In development</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: The Stack */}
        <section className="flex flex-col gap-6">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight text-[var(--text-primary)] border-b border-[rgba(255,255,255,0.1)] pb-4">
            The Stack
          </h2>
          <div className="flex flex-col gap-4 text-[0.9375rem]">
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
              <span className="font-mono text-[var(--text-tertiary)] uppercase tracking-widest w-[140px] shrink-0">Frontend</span>
              <span className="text-[var(--text-secondary)]">Next.js, TypeScript, Tailwind CSS, Framer Motion, GSAP</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
              <span className="font-mono text-[var(--text-tertiary)] uppercase tracking-widest w-[140px] shrink-0">Backend</span>
              <span className="text-[var(--text-secondary)]">TypeScript, PostgreSQL, Supabase</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
              <span className="font-mono text-[var(--text-tertiary)] uppercase tracking-widest w-[140px] shrink-0">Video</span>
              <span className="text-[var(--text-secondary)]">FFmpeg, Remotion</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
              <span className="font-mono text-[var(--text-tertiary)] uppercase tracking-widest w-[140px] shrink-0">Infrastructure</span>
              <span className="text-[var(--text-secondary)]">Docker, CI/CD</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
              <span className="font-mono text-[var(--text-tertiary)] uppercase tracking-widest w-[140px] shrink-0">Status</span>
              <span className="text-[var(--text-secondary)]">In development, still building and validating</span>
            </div>
          </div>
        </section>

        {/* SECTION 5: Current Status */}
        <section className="flex flex-col gap-6">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight text-[var(--text-primary)] border-b border-[rgba(255,255,255,0.1)] pb-4">
            Current Status
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-[1rem] p-6 flex flex-col justify-center">
              <p className="text-[2rem] font-bold font-display text-[var(--chrome-light)] mb-2">Record</p>
              <p className="text-[0.875rem] text-[var(--text-secondary)] leading-[1.5]">Start with raw footage from a real recording session.</p>
            </div>
            <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-[1rem] p-6 flex flex-col justify-center">
              <p className="text-[2rem] font-bold font-display text-[var(--chrome-light)] mb-2">Edit</p>
              <p className="text-[0.875rem] text-[var(--text-secondary)] leading-[1.5]">Captions, cuts, and motion graphics assembled into a publishable cut.</p>
            </div>
            <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-[1rem] p-6 flex flex-col justify-center">
              <p className="text-[2rem] font-bold font-display text-[var(--chrome-light)] mb-2">Publish</p>
              <p className="text-[0.875rem] text-[var(--text-secondary)] leading-[1.5]">The end of the workflow is a video ready to post, not a project file.</p>
            </div>
            <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-[1rem] p-6 flex flex-col justify-center">
              <p className="text-[2rem] font-bold font-display text-[var(--chrome-light)] mb-2">Building</p>
              <p className="text-[0.875rem] text-[var(--text-secondary)] leading-[1.5]">Still validating the workflow. No production scale is claimed here.</p>
            </div>
          </div>
        </section>

        {/* SECTION 7: Working Principles */}
        <section className="flex flex-col gap-6 max-w-[80ch]">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-tight text-[var(--text-primary)] border-b border-[rgba(255,255,255,0.1)] pb-4">
            Working Principles
          </h2>
          <ul className="list-disc pl-5 flex flex-col gap-4 text-[1.125rem] text-[var(--text-secondary)] leading-[1.6]">
            <li><strong className="text-[var(--text-primary)] font-medium">Validate before automating.</strong> A workflow that has not survived real footage should not be automated yet.</li>
            <li><strong className="text-[var(--text-primary)] font-medium">Captions carry the video.</strong> Timing and readability decide whether a viewer stays.</li>
            <li><strong className="text-[var(--text-primary)] font-medium">Cut the dead space.</strong> The edit should keep the point and drop the waiting.</li>
            <li><strong className="text-[var(--text-primary)] font-medium">Say what is true.</strong> Still building and validating is the honest status, and it stays on the page until that changes.</li>
          </ul>
        </section>

        {/* SECTION 8: CTA */}
        <section className="flex flex-col sm:flex-row gap-6 items-center justify-center md:justify-start pt-12 border-t border-[rgba(255,255,255,0.1)]">
          <a 
            href="https://prometheusstudio.tech" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-2 bg-[var(--text-primary)] text-black px-6 py-3 rounded-full font-medium hover:bg-[var(--chrome-light)] transition-colors"
          >
            View Live Site 
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <BackLink 
            href="/work" 
            className="group flex items-center gap-2 px-6 py-3 rounded-full font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            Back to All Work
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </BackLink>
        </section>
        
      </div>
    </main>
  );
}
