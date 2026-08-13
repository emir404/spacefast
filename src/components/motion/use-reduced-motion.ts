"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * `prefers-reduced-motion`, answered in a way that survives hydration.
 *
 * `motion`'s own hook reads `matchMedia` during the first client render, which
 * the server has no way to match. A component that branches on it renders a
 * different element on the client than the server sent, and React does not
 * patch up a mismatched inline `style` — so the entrance animation's
 * `opacity: 0` sticks and the content is invisible for exactly the people the
 * check exists to help. Holding the answer back until after mount makes the
 * first client render identical to the server's.
 */
export function useReducedMotionSafe() {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return mounted && prefersReducedMotion === true;
}
