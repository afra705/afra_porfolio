"use client";

import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";

import { scrollToId } from "@/utils/scroll";

/**
 * Home-section navigation that works from any route.
 * On "/" it smooth-scrolls; elsewhere it navigates to "/#section".
 */
export function useSectionNav() {
  const pathname = usePathname();
  const router = useRouter();

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    if (pathname === "/") {
      scrollToId(id);
      return;
    }
    router.push(id === "home" ? "/" : `/#${id}`);
  };

  return { pathname, go };
}
