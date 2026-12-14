"use client";

import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Reliable reduced-motion hook for App Router client components.
 *
 * framer-motion's `useReducedMotion` captures the value during the first render.
 * During SSR that value is `null`, and the hook can stay `false` after hydration.
 * This version starts at `false` (a hydration-safe default), then reads the real
 * media query in an effect and keeps it in sync.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}
