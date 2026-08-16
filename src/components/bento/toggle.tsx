"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * The iOS switch from the Sharing panel, drawn in `--wk` window units
 * (38×22, 18px knob, 12px of travel — Figma's values at the window's native
 * scale). Purely decorative — it sits inside an `aria-hidden` scene, so it is
 * a styled span, not a real switch control.
 *
 * With `flipOnAfter` set it renders off and flips itself on that many
 * milliseconds after entering the viewport — the one moving part of the
 * Access card's story. The flip is a state change, not an entrance, so it
 * runs on the `EASE_IN_OUT`/`fast` pair rather than the reveal curve. Under
 * reduced motion it skips the wait and renders on (the global CSS override
 * already removes the transition).
 */

type ToggleProps = React.ComponentProps<"span"> & {
  on?: boolean;
  /** Milliseconds after entering the viewport, once. */
  flipOnAfter?: number;
};

export function Toggle({ on = false, flipOnAfter, className }: ToggleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = useReducedMotionSafe();
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (!inView || flipOnAfter === undefined) return;
    if (shouldReduceMotion) {
      setFlipped(true);
      return;
    }
    const id = setTimeout(() => setFlipped(true), flipOnAfter);
    return () => clearTimeout(id);
  }, [inView, flipOnAfter, shouldReduceMotion]);

  const isOn = flipOnAfter === undefined ? on : flipped;

  return (
    <span
      ref={ref}
      className={cn(
        "flex h-[calc(22*var(--wk))] w-[calc(38*var(--wk))] shrink-0 items-center rounded-full p-[calc(4*var(--wk))] transition-colors duration-200 ease-[cubic-bezier(0.65,0,0.35,1)]",
        // Ink, not Marker: the knob is white, and a white knob on the
        // highlighter is a 1.2:1 disc that disappears at this size — the one
        // thing a toggle has to show is which end the knob is at.
        isOn ? "bg-ink" : "bg-[rgba(12,12,12,0.14)]",
        className,
      )}
    >
      <span
        className={cn(
          "block size-[calc(18*var(--wk))] rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.22)] transition-transform duration-200 ease-[cubic-bezier(0.65,0,0.35,1)]",
          isOn && "translate-x-[calc(12*var(--wk))]",
        )}
      />
    </span>
  );
}
