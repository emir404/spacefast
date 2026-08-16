import Link from "next/link";

import {
  ClaudeIcon,
  CopySimpleIcon,
  GitHubIcon,
  RedditIcon,
  TumblrWordmark,
  XIcon,
} from "@/components/icons";
import { Container } from "@/components/layout/container";
import { FooterScene } from "@/components/layout/footer-scene";
import { Logo } from "@/components/logo";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { navigation } from "@/lib/navigation";
import { COPY_PROMPT } from "@/lib/prompt";
import { siteConfig } from "@/lib/site";

/** `navigation.social` names its mark; this is where the name becomes one. */
const SOCIAL_MARKS = {
  x: XIcon,
  github: GitHubIcon,
  reddit: RedditIcon,
} as const;

/**
 * The row's links are set at 14px, so their own box is 17px tall — under the
 * 24px a target owes, and on a phone this row is the only thing in the footer
 * anyone taps. `py-1` takes each one to 25px; `-my-1` hands the space straight
 * back, so the row is laid out exactly where it was drawn. The row gap is 12px,
 * so two stacked links still clear each other by 4px and no two targets touch.
 */
const LINK =
  "-my-1 py-1 font-medium text-ink text-sm leading-[1.2] transition-opacity hover:opacity-70";

/**
 * The footer closes the page the way the hero opened it — the same badge, the
 * same headline treatment, the same two buttons — with the design's field of
 * objects scattered across the space to the right of it.
 *
 * The two columns are drawn to end on the same line: the link row is pinned to
 * the bottom of the right column so it lands level with the buttons, which is
 * the alignment the eye actually checks. The scene then takes whatever height
 * is left above it.
 *
 * `overflow-x-clip` is load-bearing rather than tidiness. A thrown piece is
 * allowed to overshoot the edge of the scene elastically, and without this that
 * overshoot would widen the page and hand the visitor a horizontal scrollbar.
 */
export function SiteFooter() {
  return (
    <footer className="mt-auto overflow-x-clip pb-16">
      <Container>
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-0">
          <div className="flex flex-col lg:w-88 lg:shrink-0 lg:pt-14">
            {/* Pulled left by the wordmark's own bearing, so its ink lines up
                with the headline and copyright rather than its bounding box
                doing. The header has no left edge to answer to, so it doesn't
                do this and shouldn't. */}
            <Logo className="-ml-[9px]" />

            {/* The design's 58px, which is a lot of empty column to look at
                once the layout stacks and the objects are no longer beside it. */}
            <Stagger className="mt-10 flex flex-col gap-4 lg:mt-14">
              <StaggerItem>
                {/* One sentence that happens to end in a logo, so it is one
                    paragraph rather than a label beside an image. */}
                <p className="flex w-fit items-center gap-1.5 rounded-full bg-rule px-4 py-2 text-center font-medium text-ink/70 text-sm leading-[1.1] tracking-[-0.04em]">
                  Brought to you by the makers of
                  <TumblrWordmark />
                </p>
              </StaggerItem>

              <StaggerItem>
                <h2 className="text-balance font-heading text-[clamp(1.75rem,1.5rem+1.25vw,2.25rem)] leading-none tracking-[-0.02em]">
                  Show it to your people,{" "}
                  {/* The design breaks the line here, which is exactly what
                      the column is drawn to fit. Below `lg` the column is
                      narrower than that and the natural wrap reads better. */}
                  <br className="hidden lg:inline" />
                  not the whole internet
                </h2>
              </StaggerItem>

              {/* 16px of gap plus 12px here is the design's 28px, without the
                  heading and the buttons having to share one entrance. */}
              <StaggerItem className="mt-3 flex flex-wrap items-center gap-2">
                <CopyButton
                  value={COPY_PROMPT}
                  message="Prompt copied. Paste it into your AI."
                  variant="classic"
                  size="pill"
                >
                  Copy prompt
                  <CopySimpleIcon />
                </CopyButton>

                {/* There is no /docs route yet; the link points where the page
                    will live, the same way the header's sketch does. */}
                <Button asChild variant="classic-secondary" size="pill">
                  <Link href="/docs">
                    Connect to your AI
                    <ClaudeIcon />
                  </Link>
                </Button>
              </StaggerItem>
            </Stagger>
          </div>

          <div className="flex min-w-0 flex-col gap-11 lg:flex-1 lg:justify-between lg:gap-0">
            {/* Most of the way into the gutter on a phone: the arrangement is
                784px wide and every pixel it can borrow back is one the objects
                don't have to shrink by, but it stops short of the screen edge
                so the caption pills — which are wider than the paper they sit
                on — have somewhere to overhang. `w-auto` is what lets the
                negative margin actually widen it; a percentage width would just
                shift it left and hang the pin off the screen. Above `sm` it is
                capped at its drawn size rather than blown up past it. */}
            <FooterScene className="-mx-4 w-auto sm:mx-auto sm:w-full sm:max-w-[784px] lg:max-w-none" />

            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-x-4 gap-y-3 lg:justify-end"
            >
              {navigation.social.map((item) => {
                const Mark = SOCIAL_MARKS[item.icon];

                return (
                  <a key={item.href} href={item.href} className={LINK}>
                    <span className="flex items-center gap-1.5">
                      <Mark />
                      {item.label}
                    </span>
                  </a>
                );
              })}

              {navigation.footer.map((item) => (
                <Link key={item.href} href={item.href} className={LINK}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 text-ink/75 text-sm leading-[1.2] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.name} {new Date().getFullYear()}, an Automattic
            execution.
          </p>
          <p>Passionate about making the web a better place.</p>
        </div>
      </Container>
    </footer>
  );
}
