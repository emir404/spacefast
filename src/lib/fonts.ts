import localFont from "next/font/local";

/**
 * Recoleta — heading typeface.
 *
 * Licensed Fontspring webfont build (Latinotype / Jorge Cisterna), converted
 * from the original TTFs to woff2. Exposed as `--font-recoleta`, which
 * `globals.css` maps onto the `font-heading` utility and the default `h1`–`h6`.
 *
 * `preload: false` is deliberate: five weights is ~165KB, and preloading all of
 * them would block on fonts the page may never render. Each weight is its own
 * `@font-face`, so the browser fetches only the ones actually used. Once the
 * design settles and the above-the-fold heading weight is known, split that one
 * weight into its own `localFont({ preload: true })` call to kill the swap flash.
 */
export const fontHeading = localFont({
  src: [
    {
      path: "../fonts/recoleta/Recoleta-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/recoleta/Recoleta-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/recoleta/Recoleta-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/recoleta/Recoleta-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/recoleta/Recoleta-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-recoleta",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

/**
 * SF Pro — body typeface.
 *
 * Intentionally *not* a `next/font` loader. Apple's license does not cover
 * self-hosting SF Pro as a webfont, and it does not need to be: `-apple-system`
 * and `BlinkMacSystemFont` resolve to the real SF Pro on every Apple device at
 * zero bytes, with a graceful stack elsewhere. The stack itself lives in
 * `globals.css` as `--font-sans`; this constant is the single source of truth
 * for anywhere it is needed in TS (OG image generation, email templates, etc).
 */
export const FONT_SANS_STACK =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", system-ui, Roboto, "Helvetica Neue", Arial, sans-serif';

/** Applied to `<html>` so the font CSS variables are in scope everywhere. */
export const fontVariables = fontHeading.variable;
