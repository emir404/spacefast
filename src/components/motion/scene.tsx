"use client";

import { type HTMLMotionProps, motion } from "motion/react";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion";
import {
  type Drift,
  driftVariants,
  TRAVEL,
  transitions,
  VIEWPORT,
} from "@/lib/motion";

/**
 * Choreography primitives for illustration scenes.
 *
 * `Reveal` and `Stagger` cover flowed page content, where everything travels
 * up the same axis on one cadence. An illustration is different: its parts
 * arrive from different directions at hand-set moments, like furniture being
 * placed. `Scene` owns the viewport trigger — one observer per illustration —
 * and `SceneItem`s inherit its `hidden`/`visible` through variant propagation,
 * so a scene fires as one unit while each part owns its entrance.
 *
 * Under reduced motion both render plain divs in the final state, matching
 * `Reveal`.
 */
export function Scene({ children, ...props }: HTMLMotionProps<"div">) {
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
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type SceneItemProps = HTMLMotionProps<"div"> & {
  /** Where the part starts. Defaults to the house 16px rise. */
  drift?: Drift;
  /** Seconds after the scene enters view — absolute, not relative to siblings. */
  delay?: number;
  /**
   * Overshoot the landing. Applies `EASE_POP` to the transforms only — filter
   * and opacity keep `EASE_OUT`, because the overshoot would compute a
   * negative blur, which is invalid CSS and drops the declaration for a frame.
   */
  pop?: boolean;
};

export function SceneItem({
  children,
  drift = { y: TRAVEL },
  delay = 0,
  pop = false,
  ...props
}: SceneItemProps) {
  const shouldReduceMotion = useReducedMotionSafe();

  if (shouldReduceMotion) {
    return (
      <div {...(props as React.ComponentProps<"div">)}>
        {children as React.ReactNode}
      </div>
    );
  }

  // The delay is restated inside each per-value config on purpose: a
  // root-level `delay` does not cascade into them, so without the repetition
  // a pop's blur would resolve while its transform still waited.
  const transition = pop
    ? {
        ...transitions.pop,
        delay,
        opacity: { ...transitions.base, delay },
        filter: { ...transitions.base, delay },
      }
    : { ...transitions.reveal, delay };

  return (
    <motion.div
      custom={drift}
      variants={driftVariants}
      transition={transition}
      {...props}
    >
      {children}
    </motion.div>
  );
}
