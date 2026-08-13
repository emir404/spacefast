"use client";

import { type HTMLMotionProps, motion } from "motion/react";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion";
import {
  revealVariants,
  staggerVariants,
  TRAVEL,
  transitions,
  VIEWPORT,
} from "@/lib/motion";

type StaggerProps = HTMLMotionProps<"div"> & {
  /** Seconds between each child. */
  stagger?: number;
  /** Seconds to wait before the first child. */
  delayChildren?: number;
  /** Animate on mount instead of on scroll. */
  immediate?: boolean;
};

/**
 * Sequences its `<StaggerItem>` children into view one after another.
 *
 * Pair with `<StaggerItem>` — the container owns the timing, the items own the
 * movement, so nothing needs a hand-computed delay.
 */
export function Stagger({
  children,
  stagger = 0.08,
  delayChildren = 0,
  immediate = false,
  ...props
}: StaggerProps) {
  const shouldReduceMotion = useReducedMotionSafe();

  if (shouldReduceMotion) {
    return (
      <div {...(props as React.ComponentProps<"div">)}>
        {children as React.ReactNode}
      </div>
    );
  }

  const animateProps = immediate
    ? { animate: "visible" as const }
    : { whileInView: "visible" as const, viewport: VIEWPORT };

  return (
    <motion.div
      initial="hidden"
      variants={staggerVariants(stagger, delayChildren)}
      {...animateProps}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type StaggerItemProps = HTMLMotionProps<"div"> & {
  /** Travel distance in px. Pass 0 for a pure fade. */
  distance?: number;
};

/**
 * A single child of `<Stagger>`. Inherits the container's sequencing — the
 * transition here sets only how long its own entrance runs, leaving the delay
 * the container hands it intact.
 */
export function StaggerItem({
  children,
  distance = TRAVEL,
  ...props
}: StaggerItemProps) {
  const shouldReduceMotion = useReducedMotionSafe();

  if (shouldReduceMotion) {
    return (
      <div {...(props as React.ComponentProps<"div">)}>
        {children as React.ReactNode}
      </div>
    );
  }

  return (
    <motion.div
      custom={distance}
      variants={revealVariants}
      transition={transitions.reveal}
      {...props}
    >
      {children}
    </motion.div>
  );
}
