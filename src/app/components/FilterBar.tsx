"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

// Future chip (Medium) slots in here plus a data mapping on /thoughts.
export type Platform = "All" | "AWS Builder Center" | "Instagram" | "X";
export type XAccountFilter = "joshwilson_will" | "gadflyrebel";

interface FilterBarProps {
  activeFilter: Platform;
  onFilterChange: (platform: Platform) => void;
  xAccount?: XAccountFilter;
  onXAccountChange?: (account: XAccountFilter) => void;
}

const PLATFORMS: Platform[] = ["All", "AWS Builder Center", "Instagram", "X"];

const X_PROFILES: {
  account: XAccountFilter;
  name: string;
  handle: string;
  descriptor: string;
  initials: string;
}[] = [
  {
    account: "joshwilson_will",
    name: "Joshua Wilson",
    handle: "@joshwilson_will",
    descriptor: "Main account",
    initials: "JW",
  },
  {
    account: "gadflyrebel",
    name: "Gadfly Rebel",
    handle: "@gadflyrebel",
    descriptor: "Second account",
    initials: "GR",
  },
];

export default function FilterBar({
  activeFilter,
  onFilterChange,
  xAccount = "joshwilson_will",
  onXAccountChange,
}: FilterBarProps) {
  const [xOpen, setXOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const xWrapRef = useRef<HTMLDivElement>(null);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setXOpen(false), 180);
  };

  useEffect(() => {
    if (!xOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setXOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!xWrapRef.current?.contains(event.target as Node)) setXOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [xOpen]);

  useEffect(() => cancelClose, []);

  const chipClass = (isActive: boolean) =>
    `relative px-5 py-2 rounded-full text-[0.875rem] font-medium transition-all duration-300 ${
      isActive
        ? "text-[var(--text-primary)]"
        : "text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] border border-[rgba(255,255,255,0.08)] bg-transparent"
    }`;

  const activeGlow = (
    <span className="absolute inset-0 rounded-full border border-[var(--chrome-mid)] bg-[rgba(255,255,255,0.05)] shadow-[0_0_15px_rgba(255,255,255,0.05)] z-[-1] animate-in zoom-in-95 duration-200" />
  );

  return (
    <div className="flex flex-wrap items-center gap-3 mb-12">
      {PLATFORMS.map((platform) => {
        const isActive = activeFilter === platform;
        if (platform !== "X" || !onXAccountChange) {
          return (
            <button
              key={platform}
              onClick={() => onFilterChange(platform)}
              className={chipClass(isActive)}
            >
              {isActive && activeGlow}
              {platform}
            </button>
          );
        }
        return (
          <div
            key={platform}
            ref={xWrapRef}
            className="relative"
            onMouseEnter={() => {
              cancelClose();
              setXOpen(true);
            }}
            onMouseLeave={scheduleClose}
          >
            <button
              aria-haspopup="menu"
              aria-expanded={xOpen}
              onClick={() => {
                onFilterChange("X");
                setXOpen((open) => !open);
              }}
              className={`${chipClass(isActive)} inline-flex items-center gap-1.5`}
            >
              {isActive && activeGlow}
              X
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${xOpen ? "rotate-180" : ""}`}
              />
            </button>
            {xOpen && (
              <div
                role="menu"
                aria-label="Choose an X account"
                className="absolute left-0 top-full z-50 mt-2 w-80 max-w-[calc(100vw-3rem)] rounded-2xl border border-[rgba(255,255,255,0.12)] bg-[rgba(13,13,18,0.92)] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl animate-in fade-in slide-in-from-top-1 duration-200"
              >
                {X_PROFILES.map((profile) => {
                  const selected = xAccount === profile.account;
                  return (
                    <button
                      key={profile.account}
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        onXAccountChange(profile.account);
                        onFilterChange("X");
                        setXOpen(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-200 hover:bg-[rgba(255,255,255,0.07)] focus-visible:bg-[rgba(255,255,255,0.07)] focus-visible:outline-none"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(255,255,255,0.16)] bg-gradient-to-br from-[#2a2a33] to-[#101016] text-[0.72rem] font-semibold tracking-wide text-[var(--text-primary)]">
                        {profile.initials}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.9rem] font-medium text-[var(--text-primary)]">
                          {profile.name}
                        </span>
                        <span className="block truncate text-[0.78rem] text-[var(--text-tertiary)]">
                          {profile.handle} · {profile.descriptor}
                        </span>
                      </span>
                      {selected && (
                        <Check
                          size={16}
                          className="shrink-0 text-[var(--text-primary)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
