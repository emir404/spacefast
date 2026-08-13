"use client";

import { type HTMLMotionProps, motion } from "motion/react";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion";
import { revealVariants, TRAVEL, transitions, VIEWPORT } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Seconds to wait before animating. Use to hand-sequence a few siblings. */
  delay?: number;
  /** Travel distance in px. Pass 0 for a pure fade. */
  distance?: number;
  /** Animate on mount instead of on scroll — for above-the-fold content. */
  immediate?: boolean;
};

/**
 * Fades, unblurs and lifts its children into view, all on one transition.
 *
 * Scroll-triggered by default and fires once. When the visitor prefers reduced
 * motion the content renders in its final state with no animation at all —
 * checked in JS rather than relying only on the CSS override, so no transform
 * is ever applied.
 */
export function Reveal({
  children,
  delay = 0,
  distance = TRAVEL,
  immediate = false,
  ...props
}: RevealProps) {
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
      custom={distance}
      variants={revealVariants}
      transition={{ ...transitions.reveal, delay }}
      {...animateProps}
      {...props}
    >
      {children}
    </motion.div>
  );
}
