"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";

/**
 * Client-side context that wraps the whole app.
 *
 * `MotionConfig reducedMotion="user"` is the global backstop: any raw `motion.*`
 * element skips transform animations when the OS asks for reduced motion, so a
 * component that forgets to check still behaves. The `motion/` primitives check
 * independently and bypass animation entirely.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}
