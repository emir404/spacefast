import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

type SectionProps = React.ComponentProps<"section"> & {
  /** Anchor target for in-page navigation. */
  id?: string;
  /** Set false to manage the inner container yourself (full-bleed backgrounds). */
  contained?: boolean;
};

/**
 * A page section with consistent vertical rhythm. Keeping the spacing here
 * rather than on each section means the page's cadence is changed in one place.
 */
export function Section({
  className,
  children,
  contained = true,
  ...props
}: SectionProps) {
  return (
    <section className={cn("py-20 sm:py-28", className)} {...props}>
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
