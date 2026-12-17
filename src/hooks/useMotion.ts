import { useEffect, useState, type RefObject } from "react";

/** True when the visitor has asked the OS for reduced motion. */
/** Live result of a CSS media query. */
export const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return matches;
};

export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/**
 * Scroll progress through an element, 0 → 1.
 * - "sticky": 0 when the element's top reaches the viewport top, 1 when its bottom reaches the viewport bottom
 *   (use on a tall wrapper around a `position: sticky` child).
 * - "through": 0 when the element's top enters at the bottom of the viewport, 1 when its bottom leaves at the top.
 */
export const useScrollProgress = (ref: RefObject<HTMLElement | null>, mode: "sticky" | "through" = "sticky") => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw =
        mode === "sticky"
          ? -rect.top / Math.max(1, rect.height - vh)
          : (vh - rect.top) / Math.max(1, rect.height + vh);
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, mode]);

  return progress;
};

/**
 * Writes the pointer position (-1 → 1 on each axis) into CSS variables --mx and --my on the element,
 * so children can parallax with calc() without re-rendering React. Desktop pointers only.
 */
export const usePointerParallax = (ref: RefObject<HTMLElement | null>, enabled: boolean) => {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      x = (e.clientX / window.innerWidth) * 2 - 1;
      y = (e.clientY / window.innerHeight) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [ref, enabled]);
};
