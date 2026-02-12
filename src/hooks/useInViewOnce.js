import { useEffect, useState } from "react";

export function useInViewOnce(ref, options = {}, disabled = false) {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref?.current;
    if (disabled) {
      setSeen(true);
      return;
    }
    if (!el || seen) return;

    const { root = null, rootMargin = "0px", threshold = 0.35 } = options;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          setSeen(true);
          obs.disconnect();
        }
      },
      { root, rootMargin, threshold: [threshold] }
    );

    obs.observe(el);
    return () => {
      try { obs.disconnect(); } catch (_) {}
    };
  }, [ref, options, disabled, seen]);

  return seen;
}
