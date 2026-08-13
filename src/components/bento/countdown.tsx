"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * The claim pill's ticking clock. The server renders the literal start value
 * so hydration matches, and the interval only starts once the pill has
 * scrolled into view — the visitor actually sees 5:58:41 become 5:58:40.
 *
 * It keeps ticking under reduced motion on purpose: a once-a-second text swap
 * with no transition is content, not motion — the countdown is the card's
 * six-hour claim made literal. It sits inside the `aria-hidden` scene, so
 * screen readers never hear it change.
 */

const parse = (value: string) => {
  const [h = 0, m = 0, s = 0] = value.split(":").map(Number);
  return h * 3600 + m * 60 + s;
};

const format = (total: number) => {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

export function Countdown({
  from,
  className,
}: {
  /** Start value as `H:MM:SS`. */
  from: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [remaining, setRemaining] = useState(() => parse(from));

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(
      () => setRemaining((seconds) => Math.max(0, seconds - 1)),
      1000,
    );
    return () => clearInterval(id);
  }, [inView]);

  return (
    <span ref={ref} className={className}>
      {format(remaining)}
    </span>
  );
}
