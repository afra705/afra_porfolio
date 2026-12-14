"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Global client providers.
 * MotionConfig keeps every animation inside the OS "reduce motion" setting,
 * matching the original Vite app (src/main.jsx).
 */
export default function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
