import { cn } from "@/lib/utils";

/**
 * Horizontal page gutter and max width. Every section's content sits inside one
 * of these so left edges line up down the whole page.
 */
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-6 lg:px-8", className)}
      {...props}
    />
  );
}
