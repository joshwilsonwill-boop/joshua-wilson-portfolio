"use client";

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

export default function FilterBar({
  activeFilter,
  onFilterChange,
  xAccount = "joshwilson_will",
  onXAccountChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-12">
      {PLATFORMS.map((platform) => {
        const isActive = activeFilter === platform;
        return (
          <button
            key={platform}
            onClick={() => onFilterChange(platform)}
            className={`relative px-5 py-2 rounded-full text-[0.875rem] font-medium transition-all duration-300 ${
              isActive
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] border border-[rgba(255,255,255,0.08)] bg-transparent"
            }`}
          >
            {isActive && (
              <span className="absolute inset-0 rounded-full border border-[var(--chrome-mid)] bg-[rgba(255,255,255,0.05)] shadow-[0_0_15px_rgba(255,255,255,0.05)] z-[-1] animate-in zoom-in-95 duration-200" />
            )}
            {platform}
          </button>
        );
      })}
      {activeFilter === "X" && onXAccountChange && (
        <select
          aria-label="X account"
          value={xAccount}
          onChange={(event) =>
            onXAccountChange(event.target.value as XAccountFilter)
          }
          className="px-4 py-2 rounded-full text-[0.875rem] font-medium text-[var(--text-primary)] bg-[rgba(255,255,255,0.05)] border border-[var(--chrome-mid)] outline-none cursor-pointer"
        >
          <option value="joshwilson_will">@joshwilson_will</option>
          <option value="gadflyrebel">@gadflyrebel</option>
        </select>
      )}
    </div>
  );
}
