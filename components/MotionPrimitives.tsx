"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  duration?: number;
  className?: string;
}

function getInitialOffset(direction: RevealProps["direction"]) {
  switch (direction) {
    case "left":
      return { opacity: 0, x: -16 };
    case "right":
      return { opacity: 0, x: 16 };
    case "up":
    default:
      return { opacity: 0, y: 16 };
  }
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.55,
  className,
}: RevealProps) {
  return (
    <motion.div
      initial={getInitialOffset(direction)}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealArticle({
  children,
  direction = "up",
  delay = 0,
  duration = 0.45,
  className,
}: RevealProps) {
  return (
    <motion.article
      initial={getInitialOffset(direction)}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.article>
  );
}

export function RevealListItem({
  children,
  direction = "up",
  delay = 0,
  duration = 0.45,
  className,
}: RevealProps) {
  return (
    <motion.li
      initial={getInitialOffset(direction)}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.li>
  );
}
