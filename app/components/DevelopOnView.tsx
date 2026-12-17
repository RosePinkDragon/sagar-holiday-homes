"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The page's one dealt moment (taste-skill "picture-develops"): a large photo
 * comes up out of a faint grey print once, 1.6s, the first time it scrolls into
 * view. Nothing else on the page moves with scroll.
 *
 * Safe by construction: the photo is only greyed once this effect has run and
 * only if it starts below the fold, so with JS off, under reduced motion, or
 * above the fold it is simply the finished photo.
 */
export default function DevelopOnView({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window) ||
      el.getBoundingClientRect().top < window.innerHeight
    ) {
      return;
    }
    el.setAttribute("data-develop", "pending");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.setAttribute("data-develop", "done");
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="develop">
      {children}
    </div>
  );
}
