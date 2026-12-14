"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { scrollToId } from "@/utils/scroll";

const MAX_ATTEMPTS = 24;
const RETRY_MS = 50;

/**
 * Scrolls to the URL hash after client-side navigation. The target section can
 * appear a few frames late because the page transition waits for the old page
 * to finish exiting before the new one mounts.
 */
export default function HashScroller() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let attempts = 0;
    let timer = 0;

    const scrollToHash = () => {
      if (cancelled) return;
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      if (document.getElementById(id)) {
        scrollToId(id);
        return;
      }
      if (attempts < MAX_ATTEMPTS) {
        attempts += 1;
        timer = window.setTimeout(scrollToHash, RETRY_MS);
      }
    };

    const onHashChange = () => {
      attempts = 0;
      scrollToHash();
    };

    const initial = window.setTimeout(scrollToHash, 80);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      cancelled = true;
      window.clearTimeout(initial);
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [pathname]);

  return null;
}
