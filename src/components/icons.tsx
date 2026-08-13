import Image from "next/image";

import { cn } from "@/lib/utils";

type IconProps = {
  className?: string;
};

/**
 * Icons that ship as exported assets rather than as `lucide-react` components,
 * because no glyph in the project's icon set actually matches the design's.
 *
 * Next serves `.svg` sources unoptimized automatically, so these render exactly
 * the bytes the designer exported.
 */

/**
 * Phosphor's CopySimple, as used on the primary classic button. Lucide's `Copy`
 * is close but draws the back sheet as a full rectangle where this draws only
 * its top-right corner, so it is not a substitute.
 *
 * The stroke is baked in as white: this icon only ever sits on the brand
 * gradient, which is the one place white is correct.
 */
export function CopySimpleIcon({ className }: IconProps) {
  return (
    <Image
      src="/icons/copy-simple.svg"
      alt=""
      width={18}
      height={18}
      className={cn("size-[18px]", className)}
    />
  );
}

/** The Claude mark, as used on the secondary classic button. */
export function ClaudeIcon({ className }: IconProps) {
  return (
    <Image
      src="/icons/claude-logo.svg"
      alt=""
      width={17}
      height={17}
      className={cn("size-[17px]", className)}
    />
  );
}

/**
 * The accordion's closed and open markers.
 *
 * SF Symbols' `plus` and `xmark` — solid filled paths with rounded terminals,
 * where lucide's `Plus`/`X` are 2px open strokes, so neither lucide glyph is a
 * substitute. They are not the same glyph as each other either: the xmark's
 * arms are noticeably longer than a plus turned 45°, which is why the accordion
 * swaps the two rather than rotating one into the other.
 *
 * Both export black, so `dark:invert` is what carries them onto a dark page —
 * the same treatment `TumblrWordmark` gets, and the reason the accordion sets
 * no colour of its own on them.
 */
export function PlusIcon({ className }: IconProps) {
  return (
    <Image
      src="/icons/plus.svg"
      alt=""
      width={24}
      height={24}
      className={cn("size-6 dark:invert", className)}
    />
  );
}

/** @see {@link PlusIcon} — its counterpart, shown while a block is open. */
export function XmarkIcon({ className }: IconProps) {
  return (
    <Image
      src="/icons/xmark.svg"
      alt=""
      width={24}
      height={24}
      className={cn("size-6 dark:invert", className)}
    />
  );
}

/**
 * The three marks in the footer's link row.
 *
 * Each is drawn at 12px in the design and exports as solid `#111` on
 * transparent, so — like `PlusIcon` and the tumblr wordmark — `dark:invert` is
 * what carries them onto a dark page, and the link they sit in sets no colour
 * of its own on them.
 *
 * Reddit's is the odd one: 12×10 rather than square, because the design uses
 * the snoo head alone rather than the badged circle lucide draws.
 */
export function XIcon({ className }: IconProps) {
  return (
    <Image
      src="/icons/social/x.svg"
      alt=""
      width={12}
      height={12}
      className={cn("size-3 dark:invert", className)}
    />
  );
}

/** @see {@link XIcon} */
export function GitHubIcon({ className }: IconProps) {
  return (
    <Image
      src="/icons/social/github.svg"
      alt=""
      width={12}
      height={12}
      className={cn("size-3 dark:invert", className)}
    />
  );
}

/** @see {@link XIcon} */
export function RedditIcon({ className }: IconProps) {
  return (
    <Image
      src="/icons/social/reddit.svg"
      alt=""
      width={12}
      height={10}
      className={cn("h-2.5 w-3 dark:invert", className)}
    />
  );
}

/**
 * The tumblr wordmark that finishes the hero badge's sentence, so it carries a
 * real `alt` rather than an empty one.
 *
 * Figma exports it as a 3840×2160 frame with the wordmark in a thin band of ink
 * and the rest transparent. This is cropped to that ink, which makes
 * `object-contain` inside the design's 24px-tall box pixel-identical to the
 * `object-cover` Figma applies to the uncropped frame. The 24px box is
 * load-bearing — the wordmark itself is only ~9px tall, and it is that box, not
 * the art, that gives the badge its 40px height.
 */
export function TumblrWordmark({ className }: IconProps) {
  return (
    <Image
      src="/brand/tumblr-wordmark.png"
      alt="Tumblr"
      width={172}
      height={35}
      // The mark is solid black on transparent, so it disappears against a dark
      // pill. Inverting it is exactly the white wordmark tumblr uses there.
      className={cn("h-6 w-[43px] object-contain dark:invert", className)}
    />
  );
}
