"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const isPopState = useRef(false);
  const prevPathname = useRef(pathname);
  const pathnameRef = useRef(pathname);

  // Root cause of lost scroll: positions were never saved, and Lenis plus
  // GSAP entrance animations clamp the browser's native restoration while
  // the returning page is still laying out. Save per route, restore on pop.
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const onPopState = () => {
      isPopState.current = true;
    };
    const save = () => {
      try {
        sessionStorage.setItem(
          `scroll:${pathnameRef.current}`,
          String(window.scrollY)
        );
      } catch {}
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("scroll", save, { passive: true });
    window.addEventListener("pagehide", save);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("scroll", save);
      window.removeEventListener("pagehide", save);
    };
  }, []);

  useEffect(() => {
    pathnameRef.current = pathname;
    const previous = prevPathname.current;
    prevPathname.current = pathname;
    if (previous === pathname) return;

    const hash = window.location.hash.slice(1);
    const target = hash
      ? document.getElementById(decodeURIComponent(hash))
      : null;
    let saved: number | null = null;
    if (isPopState.current && !target) {
      try {
        const raw = sessionStorage.getItem(`scroll:${pathname}`);
        saved = raw === null ? null : Number(raw);
      } catch {}
    }
    const wasPop = isPopState.current;
    isPopState.current = false;

    let frame = 0;
    let raf = 0;
    const apply = () => {
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, {
            offset: -96,
            duration: 0.8,
            force: true,
          });
        } else {
          target.scrollIntoView();
        }
        return;
      }
      const y = wasPop && saved !== null && Number.isFinite(saved) ? saved : 0;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(y, { immediate: true, force: true });
      } else {
        window.scrollTo(0, y);
      }
      // Layout (images, GSAP) can grow after first paint and clamp the
      // restore, so re-apply for a few frames on back/forward only.
      if (wasPop && y > 0 && frame < 12) {
        frame += 1;
        raf = window.requestAnimationFrame(apply);
      }
    };
    raf = window.requestAnimationFrame(apply);
    const refresh = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      window.cancelAnimationFrame(raf);
      window.cancelAnimationFrame(refresh);
    };
  }, [pathname]);

  useGSAP(() => {
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.08, // Heavier, more deliberate feel
      smoothWheel: true,
      anchors: true,
      stopInertiaOnNavigate: true,
    });
    lenisRef.current = lenis;

    // Cache skew targets to avoid layout thrashing on every scroll frame
    const skewTargets = containerRef.current
      ? containerRef.current.querySelectorAll(".skew-on-scroll")
      : [];

    // Velocity-based skew effect on elements with .skew-on-scroll class
    lenis.on("scroll", (e) => {
      ScrollTrigger.update();
      
      // Calculate skew based on velocity
      // Max skew is 2 degrees
      const velocity = e.velocity;
      const skew = Math.max(-2, Math.min(2, velocity * 0.05));

      if (skewTargets.length) {
        gsap.to(skewTargets, {
          skewY: skew,
          duration: 0.1,
          overwrite: "auto",
          ease: "power1.out",
        });
      }
    });

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, { scope: containerRef });

  return <div ref={containerRef}>{children}</div>;
}
