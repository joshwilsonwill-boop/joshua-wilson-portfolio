"use client";

import { useRouter } from "next/navigation";

// Back control that returns to the exact page and scroll position the
// visitor came from (router.back + SmoothScroll restore), falling back
// to href on direct entry. SmoothScroll sets the internal-nav flag on
// internal link clicks.
export default function BackLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        let internal = false;
        try {
          internal = sessionStorage.getItem("nav:internal") === "1";
          if (internal) sessionStorage.removeItem("nav:internal");
        } catch {}
        if (internal) {
          e.preventDefault();
          router.back();
        }
      }}
    >
      {children}
    </a>
  );
}
