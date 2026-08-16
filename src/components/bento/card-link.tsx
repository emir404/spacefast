"use client";

import Image from "next/image";

import { CardScene } from "@/components/bento/card-scene";
import { Countdown } from "@/components/bento/countdown";
import { MacWindow } from "@/components/bento/mac-window";
import { SceneItem } from "@/components/motion/scene";

/**
 * Card 1 — "The link". Maria's chat window over the desk photo, a
 * spacefast.com card landing in the thread, and the claim pill floating over
 * it all, ticking down its six hours.
 *
 * Geometry is the Figma node verbatim in `--u` card units (594-wide design;
 * the window here is drawn at its native scale, so `--wk` stays `--u`). The
 * beat sheet: caption → window → the two messages, in speaking order → the
 * link card and its URL bar → the claim pill last, settling into its tilt.
 */
export function CardLink({ caption }: { caption: React.ReactNode }) {
  return (
    <CardScene
      caption={caption}
      captionClassName="lg:w-[calc(330*var(--u))]"
      stageAspectClassName="aspect-[594/280]"
      stageShiftClassName="top-[calc(-50*var(--u))]"
    >
      <SceneItem
        delay={0.1}
        drift={{ y: 24 }}
        className="absolute top-[calc(58*var(--u))] left-[calc(328*var(--u))] w-[calc(396*var(--u))]"
      >
        <MacWindow
          title="Maria"
          className="rounded-[calc(16*var(--u))] shadow-[0_0_0_0.5px_rgba(14,14,16,0.16),0_calc(18*var(--u))_calc(40*var(--u))_rgba(14,14,16,0.16),0_calc(2*var(--u))_calc(6*var(--u))_rgba(14,14,16,0.07)]"
        >
          <div className="relative flex h-[calc(257*var(--u))] w-full flex-col items-end gap-[calc(8*var(--u))] p-[calc(14*var(--u))]">
            <SceneItem
              delay={0.3}
              pop
              drift={{ scale: 0.8 }}
              className="origin-top-left self-start"
            >
              <span className="block w-fit rounded-[calc(15*var(--u))] bg-[#e2e2e3] px-[calc(12*var(--u))] py-[calc(7*var(--u))] text-[#0e0e10] text-[calc(13*var(--u))] leading-[calc(17*var(--u))]">
                send me that deck when it's up
              </span>
            </SceneItem>

            {/* Mostly clipped by the card's right edge, exactly as designed —
                the reply reads as arriving from outside the frame. */}
            <SceneItem
              delay={0.38}
              pop
              drift={{ scale: 0.8 }}
              className="origin-top-right"
            >
              <span className="relative block w-fit whitespace-pre rounded-[calc(18.211*var(--u))] bg-[#269dfd] px-[calc(11.837*var(--u))] py-[calc(8.195*var(--u))] text-[calc(13*var(--u))] text-white leading-[calc(17*var(--u))] shadow-[inset_0_4px_4px_rgba(255,255,255,0.25),inset_0_-4px_4px_rgba(255,255,255,0.25)]">
                {"it's up -  here"}
              </span>
            </SceneItem>

            <SceneItem delay={0.46} drift={{ y: 16 }}>
              <div className="relative flex h-[calc(120*var(--u))] w-[calc(250*var(--u))] flex-col overflow-hidden rounded-[calc(15*var(--u))] bg-[#f2f2f2]">
                {/* The published page wearing its own colours. Marker rather
                    than Ink because this is the one thing in the bento that is
                    Spacefast showing off, and a flat accent is what the design
                    put here — only the accent has changed. The wordmark flips
                    to the dark cut with it: the white one is 1.2:1 on lime. */}
                <div className="flex h-[calc(88*var(--u))] w-full shrink-0 items-end bg-marker px-[calc(14*var(--u))] pb-[calc(12*var(--u))]">
                  <Image
                    src="/brand/spacefast-wordmark.svg"
                    alt=""
                    width={114.957}
                    height={13.666}
                    className="-rotate-1 h-[calc(13.666*var(--u))] w-[calc(114.957*var(--u))] max-w-none"
                  />
                </div>
                <SceneItem
                  delay={0.54}
                  drift={{ y: 12 }}
                  className="flex items-center gap-[calc(7*var(--u))] px-[calc(12*var(--u))] py-[calc(8*var(--u))]"
                >
                  <span className="relative block size-[calc(16*var(--u))] shrink-0 rounded-[calc(2*var(--u))] bg-white">
                    <Image
                      src="/brand/spacefast-favicon.png"
                      alt=""
                      width={50}
                      height={50}
                      className="absolute top-[calc(3*var(--u))] left-[calc(2.67*var(--u))] h-[calc(9.701*var(--u))] w-[calc(10.914*var(--u))] object-cover"
                    />
                  </span>
                  <span className="whitespace-nowrap text-[calc(11*var(--u))] text-[rgba(14,14,16,0.65)] leading-[calc(14*var(--u))]">
                    kyle.spacefast.com/atlas
                  </span>
                </SceneItem>
                {/* Hairline ring drawn over the children, as Figma layers it —
                    an inset shadow on the box itself would vanish behind the
                    gradient. */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_0.5px_rgba(14,14,16,0.1)]"
                />
              </div>
            </SceneItem>
          </div>
        </MacWindow>
      </SceneItem>

      {/* The claim pill. The Figma box is the rotated node's bounding box with
          the 6.52° tilt on a wrapper inside it; the SceneItem animates a
          rotate *offset* on top, so the pill settles into its tilt without a
          motion transform ever sharing an element with a static one. */}
      <SceneItem
        delay={0.7}
        drift={{ y: 20, rotate: -6 }}
        className="absolute top-[calc(181*var(--u))] left-[calc(50*var(--u))] flex h-[calc(117.392*var(--u))] w-[calc(383.576*var(--u))] items-center justify-center"
      >
        {/* Figma also puts a 3px backdrop blur on the pill. Behind a fill
            that is 95% opaque it is imperceptible, and a backdrop-filter
            re-samples whatever scrolls beneath it on every frame — real cost
            (worst in Safari) for no visible ink, so it stays off. */}
        <div className="rotate-[6.52deg]">
          <div className="flex w-[calc(377.5*var(--u))] items-start gap-[calc(10*var(--u))] rounded-[calc(20*var(--u))] bg-[rgba(242,242,242,0.95)] p-[calc(15*var(--u))] shadow-[0_calc(5*var(--u))_calc(30*var(--u))_rgba(0,0,0,0.1)]">
            <span className="relative block size-[calc(45*var(--u))] shrink-0 rounded-[calc(6.944*var(--u))] bg-white">
              <Image
                src="/brand/spacefast-favicon.png"
                alt=""
                width={50}
                height={50}
                className="absolute top-[calc(8.44*var(--u))] left-[calc(7.5*var(--u))] h-[calc(27.284*var(--u))] w-[calc(30.695*var(--u))] object-cover"
              />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-[calc(1.25*var(--u))]">
              <span className="whitespace-nowrap font-medium text-[#0e0e10] text-[calc(16.25*var(--u))] leading-[calc(21.25*var(--u))]">
                Claim this space
              </span>
              <span className="whitespace-nowrap text-[calc(15*var(--u))] text-[rgba(14,14,16,0.65)] leading-[calc(20*var(--u))]">
                Keeps the same link forever
              </span>
            </span>
            {/* Ink, not Marker: the palette's accent is a highlighter and
                reads at 1.2:1 as 15px type on a white card. Mono and counting
                down is what makes this urgent, not its colour. */}
            <Countdown
              from="5:58:41"
              className="w-[calc(64.912*var(--u))] whitespace-nowrap font-medium font-mono text-ink text-[calc(15*var(--u))] leading-[calc(20*var(--u))]"
            />
          </div>
        </div>
      </SceneItem>
    </CardScene>
  );
}
