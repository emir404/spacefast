import { cn } from "@/lib/utils";

/**
 * Horizontal page gutter and max width. Every section's content sits inside one
 * of these so left edges line up down the whole page.
 *
 * The gutter is the design's 24px, stepping to 32px at `lg`, floored at whatever
 * the device reserves for a notch or a rounded corner. That floor only ever
 * matters in landscape on a phone — where the inset is 0, `max()` returns the
 * design's own value, which is every other case. Logical properties rather than
 * `px`, because the inset is per-edge and the two edges are not the same number.
 */
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-6xl",
        "ps-[max(1.5rem,env(safe-area-inset-left))] pe-[max(1.5rem,env(safe-area-inset-right))]",
        "lg:ps-[max(2rem,env(safe-area-inset-left))] lg:pe-[max(2rem,env(safe-area-inset-right))]",
        className,
      )}
      {...props}
    />
  );
}
