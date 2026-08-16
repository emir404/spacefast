import Image from "next/image";
import Link from "next/link";

import { ClaudeIcon, CopySimpleIcon } from "@/components/icons";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { COPY_PROMPT } from "@/lib/prompt";

/**
 * The page's focus ring is Ink at 50%, which is the right answer on every
 * surface that is paper and the wrong one here. These are the only two controls
 * on the site drawn over a photograph, and over its dark laptop the ring
 * measures ~1.5:1 — rendered, and invisible.
 *
 * So the ring is given two tones instead of one: Ink immediately outside the
 * pill, white outside that. Whatever the picture is doing underneath, one of the
 * two clears 3:1 against it, and the pair reads as a single indicator rather
 * than as two. `ring-offset` is what draws the inner band — it paints over the
 * ring rather than under it, so the offset colour is the inner ring here.
 */
const RING_ON_PHOTO =
  "focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

/**
 * The closing banner: the same two buttons the hero ends on, over a photograph.
 *
 * It deliberately repeats the hero's call to action rather than introducing a
 * new one — a visitor who scrolled the whole page shouldn't have to scroll back
 * up to act, and a second, different ask would only split the decision.
 *
 * One `Reveal` rather than a stagger: the card is a single object, and animating
 * its contents separately from the box they are printed on reads as two events.
 */
export function Cta() {
  return (
    <Section id="cta" aria-labelledby="cta-heading">
      <Reveal>
        {/* The design draws a fixed 536px-tall card. That holds from `lg`, where
            the container is wide enough for the banner proportion; below it the
            card steps down so it doesn't turn into a portrait letterbox, and
            `min-h` rather than `h` lets a wrapped heading push it open instead
            of overflowing. */}
        <div className="relative flex min-h-[400px] items-center justify-center overflow-clip rounded-[24px] px-6 py-16 lg:min-h-[536px]">
          {/* Figma frames this photo bottom-anchored inside a box larger than
              the card, which crops it well in from every edge. The file in
              `public/` is pre-cropped to exactly the region that survives, so
              plain `object-cover` reproduces the design's framing at the design
              width and degrades sensibly on either side of it. */}
          <Image
            src="/media/cta-picnic.webp"
            alt=""
            fill
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="object-cover"
          />

          {/* The design's scrim, in the new palette's terms. Two stops this
              close together are all but flat, but they are what keeps the white
              type off the bright grass at the top right without flattening the
              blanket at the bottom.
              The design draws it as two warm reds at 50%; there is no red in
              this palette, so it is Ink at the alpha that lands on the same
              darkness. 30%/35% was set against the photograph's *average*
              brightness, which is the wrong figure to hold a scrim to: the
              heading's top line crosses the sneakers and the lit grass, and
              measured at the glyphs themselves the brightest 5% of the pixels
              under it came out at 2.88:1 — under the 3:1 large text owes, on the
              one line the whole section is asking to be read. Taking the stops
              to 45%/50%, which is where the design had them, puts that worst
              case at 3.9:1 and the median at 8.2:1. Tinting the photograph was
              never what the scrim was for, but it does have to cover the bright
              end of it. */}
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-b from-ink/45 to-ink/50"
          />

          <div className="relative flex w-full max-w-[486px] flex-col items-center gap-6">
            {/* No `text-balance`: at 486px the natural wrap is already the
                design's, and balancing would move the break. */}
            <h2
              id="cta-heading"
              className="text-center text-section-title text-white"
            >
              Try it on something you already made, today.
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <CopyButton
                value={COPY_PROMPT}
                message="Prompt copied. Paste it into your AI."
                variant="classic"
                size="pill"
                className={RING_ON_PHOTO}
              >
                Copy prompt
                <CopySimpleIcon />
              </CopyButton>

              {/* Same destination as the hero's pair — /docs doesn't exist yet. */}
              <Button
                asChild
                variant="classic-secondary"
                size="pill"
                className={RING_ON_PHOTO}
              >
                <Link href="/docs">
                  Connect to your AI
                  <ClaudeIcon />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
