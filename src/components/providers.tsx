"use client";

import { MotionConfig } from "motion/react";

/**
 * Client-side context that wraps the whole app.
 *
 * `MotionConfig reducedMotion="user"` is the global backstop: any raw `motion.*`
 * element skips transform animations when the OS asks for reduced motion, so a
 * component that forgets to check still behaves. The `motion/` primitives check
 * independently and bypass animation entirely.
 *
 * There is no theme provider: the page is light in every case, which the
 * stylesheet states once via `color-scheme` rather than resolving at runtime.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
