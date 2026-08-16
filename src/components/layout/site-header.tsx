import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/logo";
import { SketchButton } from "@/components/ui/sketch-button";

/**
 * The design gives the header exactly two things — the wordmark, and a pair of
 * sketches pushed to the right edge. No rule, no nav links, no background.
 *
 * That last one is also why it doesn't stick: a bar with no fill of its own,
 * pinned over the page, would drag the wordmark across the headline. It scrolls
 * away instead.
 *
 * 18/22 around a 64px row is the design's own asymmetric padding, and adds up
 * to the 104px the header is drawn at.
 */
export function SiteHeader() {
  return (
    <header>
      <Container className="flex items-center gap-2.5 pt-[18px] pb-[22px]">
        <Logo />

        {/* Neither route exists yet; the links point where the pages will live,
            the same way the footer's /privacy and /terms do. The 12px gap is
            between the paper the sketches are drawn on — their caption pills
            are wider than that and are meant to sit close enough to touch. */}
        <div className="ml-auto flex items-center gap-3">
          <SketchButton
            asChild
            sketch="docs"
            caption="docs"
            label="Read the docs"
          >
            <Link href="/docs" />
          </SketchButton>

          <SketchButton
            asChild
            sketch="dashboard"
            caption="dashboard"
            label="Open the dashboard"
          >
            <Link href="/dashboard" />
          </SketchButton>
        </div>
      </Container>
    </header>
  );
}
