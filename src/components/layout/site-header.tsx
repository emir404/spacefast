import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/logo";
import { SketchButton } from "@/components/ui/sketch-button";

/**
 * The design gives the header exactly two things — the wordmark, and the docs
 * sketch pushed to the right edge. No rule, no nav links, no background.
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

        {/* There is no /docs route yet; the link points where the page will
            live, the same way the footer's /privacy and /terms do. */}
        <SketchButton
          asChild
          sketch="docs"
          caption="docs"
          label="Read the docs"
          className="ml-auto"
        >
          <Link href="/docs" />
        </SketchButton>
      </Container>
    </header>
  );
}
