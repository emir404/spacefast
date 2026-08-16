import Image from "next/image";

import { CardAccess } from "@/components/bento/card-access";
import { CardComments } from "@/components/bento/card-comments";
import { CardHistory } from "@/components/bento/card-history";
import { CardLink } from "@/components/bento/card-link";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/**
 * "One link does the whole job" — the features bento. Four cards, each a
 * caption over an illustrated mockup rebuilt 1:1 from Figma as real DOM
 * rather than exported flats, so every window, bubble and toggle can carry
 * its own entrance.
 *
 * Each card is a container-query scope: `--u` is one Figma pixel of that
 * card's design width (594 / 502 / 500 / 596), so a scene scales linearly
 * like an image while staying crisp, animatable markup. Colours inside the
 * cards are literal rather than themed: they are screenshots of a product,
 * not surfaces of this page, and they answer to that product's palette.
 *
 * Keeps `id="features"`: the header nav links `#features`.
 */

const CARDS = {
  link: {
    icon: "/icons/bento/link.svg",
    label: "The link",
    caption:
      "One message hands you a live link — publish first, sign up later. Claim it within 6 hours and it's yours, same link forever.",
    scene:
      "A chat window where Maria's message hands over a live spacefast.com link, with a claim card counting down its six hours.",
  },
  history: {
    icon: "/icons/bento/pin.svg",
    label: "History",
    caption:
      "Nothing gets lost. Every change is a kept version — roll back in one step, or take the whole thing to your own domain.",
    scene:
      "A Version History window listing kept versions — Live now, Before Maria's edits with a Restore button, Chart swapped, First publish.",
  },
  access: {
    icon: "/icons/bento/access.svg",
    label: "Access",
    caption:
      "You decide who gets in. Private by default — invite people, hand out visitor links, or make it public when you choose.",
    scene:
      "A Sharing panel where Private is switched on, four people are invited, and public link access is off.",
  },
  // The Figma frame repeats the History label and caption on this card by
  // accident — its illustration is the comment thread. This copy replaces the
  // duplicate in the same voice.
  comments: {
    icon: "/icons/bento/pin.svg",
    label: "Comments",
    caption:
      "Feedback lives on the page itself. Comments pin to the exact spot — reply, resolve, and the thread never loses its context.",
    scene:
      "A published page where a comment from Maria is pinned to the exact bar of a chart, beside a chat thread confirming you can leave comments in the project itself.",
  },
} as const;

type CardCopy = (typeof CARDS)[keyof typeof CARDS];

function CardCaption({
  icon,
  label,
  caption,
  captionClassName,
}: Pick<CardCopy, "icon" | "label" | "caption"> & {
  captionClassName?: string;
}) {
  return (
    <div className="flex flex-col gap-2 lg:gap-[calc(8*var(--u))]">
      <div className="flex items-center gap-[7px] lg:gap-[calc(7*var(--u))]">
        <Image
          src={icon}
          alt=""
          width={18}
          height={18}
          className="size-[18px] lg:size-[calc(18*var(--u))]"
        />
        {/* A real heading, not a styled span: these four are the card titles a
            sighted reader navigates the section by, and they sit under the
            section's own `h2`. `font-sans` is load-bearing the same way it is on
            the accordion's trigger — the base layer sets every `h1`–`h6` in
            Recoleta, and the design sets these in the sans face. */}
        <h3 className="font-sans font-medium text-[17px] text-[rgba(14,14,16,0.85)] leading-none lg:text-[calc(18*var(--u))]">
          {label}
        </h3>
      </div>
      <p
        className={cn(
          "text-[15px] text-[rgba(14,14,16,0.75)] leading-[1.4] lg:text-[calc(16*var(--u))]",
          captionClassName,
        )}
      >
        {caption}
      </p>
    </div>
  );
}

/**
 * The card shell: the container-query scope that defines `--u`, the cream
 * surface, and the `overflow-hidden` that gives every scene its designed edge
 * clipping. The visible caption is real text inside the scene; the
 * illustration itself is `aria-hidden`, so the sr-only line is what a screen
 * reader gets in its place.
 */
function BentoCard({
  unitClassName,
  aspectClassName,
  description,
  children,
}: {
  unitClassName: string;
  aspectClassName: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className={cn(
        "@container relative overflow-hidden rounded-2xl bg-paper shadow-card",
        unitClassName,
        aspectClassName,
      )}
    >
      {children}
      <p className="sr-only">{description}</p>
    </article>
  );
}

export function Bento() {
  return (
    <Section
      id="features"
      aria-labelledby="bento-heading"
      // The frame draws 80px of breathing room top and bottom — `py-20`
      // exactly — so the sm step up to 112px is undone rather than inherited.
      className="sm:py-20"
    >
      <Reveal>
        <h2
          id="bento-heading"
          className="text-balance text-center text-section-title"
        >
          One link does the whole job
        </h2>
      </Reveal>

      {/* Two row-grids rather than one four-cell grid: the wide/narrow split
          alternates between rows (594/502, then 500/596), and `fr` values
          straight from Figma keep the proportions at any container width. */}
      <div className="mt-12 grid gap-6 lg:mt-16">
        <div className="grid gap-6 lg:grid-cols-[594fr_502fr]">
          <div className="relative">
            <BentoCard
              unitClassName="[--u:calc(100cqw/594)]"
              aspectClassName="lg:aspect-[594/330]"
              description={CARDS.link.scene}
            >
              <CardLink
                caption={
                  <CardCaption
                    {...CARDS.link}
                    captionClassName="lg:w-[calc(240*var(--u))]"
                  />
                }
              />
            </BentoCard>
            {/* Section-level doodle straddling the card's corner, outside the
                clip. The SVG is larger than the drawn art — Figma bakes the
                shadow filter's margins into the export — so the offsets place
                the art, not the file box, on its Figma spot. Fixed pixels: a
                marginal sketch shouldn't grow with the card it annotates. */}
            <Reveal
              distance={0}
              delay={0.4}
              className="pointer-events-none absolute bottom-[-48px] left-[-81px] z-10 hidden lg:block"
            >
              <Image
                src="/scene/bento-people.svg"
                alt=""
                width={165}
                height={146}
                className="h-[146px] w-[165px] max-w-none"
              />
            </Reveal>
          </div>

          <BentoCard
            unitClassName="[--u:calc(100cqw/502)]"
            aspectClassName="lg:aspect-[502/330]"
            description={CARDS.history.scene}
          >
            <CardHistory caption={<CardCaption {...CARDS.history} />} />
          </BentoCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-[500fr_596fr]">
          <BentoCard
            unitClassName="[--u:calc(100cqw/500)]"
            aspectClassName="lg:aspect-[500/330]"
            description={CARDS.access.scene}
          >
            <CardAccess caption={<CardCaption {...CARDS.access} />} />
          </BentoCard>

          <div className="relative">
            <BentoCard
              unitClassName="[--u:calc(100cqw/596)]"
              aspectClassName="lg:aspect-[596/330]"
              description={CARDS.comments.scene}
            >
              <CardComments caption={<CardCaption {...CARDS.comments} />} />
            </BentoCard>
            <Reveal
              distance={0}
              delay={0.4}
              className="pointer-events-none absolute top-[-37px] right-[-71px] z-10 hidden lg:block"
            >
              <Image
                src="/scene/bento-branch.svg"
                alt=""
                width={141}
                height={147}
                className="h-[147px] w-[141px] max-w-none"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
