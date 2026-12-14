"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { TargetAndTransition } from "framer-motion";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Preset = {
  initial: TargetAndTransition;
  show: TargetAndTransition;
};

const presets = {
  up: (y: number): Preset => ({ initial: { opacity: 0, y }, show: { opacity: 1, y: 0 } }),
  down: (y: number): Preset => ({
    initial: { opacity: 0, y: -y },
    show: { opacity: 1, y: 0 },
  }),
  left: (y: number): Preset => ({
    initial: { opacity: 0, x: -y * 1.4 },
    show: { opacity: 1, x: 0 },
  }),
  right: (y: number): Preset => ({
    initial: { opacity: 0, x: y * 1.4 },
    show: { opacity: 1, x: 0 },
  }),
  scale: (): Preset => ({ initial: { opacity: 0, scale: 0.94 }, show: { opacity: 1, scale: 1 } }),
  blur: (y: number): Preset => ({
    initial: { opacity: 0, y, filter: "blur(12px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)" },
  }),
};

export type RevealVariant = keyof typeof presets;

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  variant?: RevealVariant;
  duration?: number;
  once?: boolean;
};

export default function Reveal({
  children,
  delay = 0,
  y = 26,
  className = "",
  variant = "up",
  duration = 0.7,
  once = true,
}: RevealProps) {
  const reduce = usePrefersReducedMotion();
  const preset = (presets[variant] ?? presets.up)(y);
  const classes = `reveal ${className}`.trim();

  if (reduce) {
    return <div className={classes}>{children}</div>;
  }

  return (
    <motion.div
      className={classes}
      initial={preset.initial}
      whileInView={preset.show}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
