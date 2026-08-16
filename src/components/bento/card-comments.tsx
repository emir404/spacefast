"use client";

import Image from "next/image";

import { CardScene } from "@/components/bento/card-scene";
import { MacWindow } from "@/components/bento/mac-window";
import { SceneItem } from "@/components/motion/scene";
import { cn } from "@/lib/utils";

/**
 * Card 4 — "Comments". A published page with a chart, a pin badge landing on
 * it, Maria's comment popping out of the pin — then the chat thread arrives
 * at conversation cadence: question, a beat, reply. Each bubble grows from
 * its tail corner, the way a message feels like it comes from its sender.
 *
 * The browser window is the same 376-at-436 instance (596-wide card); the
 * bubbles float at card level, overlapping the window from outside it.
 */
const BARS = [
  { height: 22 },
  { height: 38 },
  { height: 30 },
  { height: 48, accent: true },
  { height: 34 },
] as const;

export function CardComments({ caption }: { caption: React.ReactNode }) {
  return (
    <CardScene
      caption={caption}
      captionClassName="lg:w-[calc(394*var(--u))]"
      stageAspectClassName="aspect-[596/200]"
      stageShiftClassName="top-[calc(-130*var(--u))]"
    >
      <SceneItem
        delay={0.1}
        drift={{ y: 24 }}
        className="absolute top-[calc(142*var(--u))] left-[calc(183*var(--u))] w-[calc(436*var(--u))]"
      >
        <MacWindow
          chrome="browser"
          title="kyle.spacefast.com/atlas"
          className="[--wk:calc(1.15957*var(--u))] h-[calc(231.915*var(--u))] rounded-[calc(18.553*var(--u))] shadow-[0_0_calc(32.271*var(--u))_rgba(14,14,16,0.15)]"
        >
          <div className="relative flex w-full flex-1 flex-col gap-[calc(9*var(--wk))] bg-white px-[calc(18*var(--wk))] pt-[calc(16*var(--wk))] pb-[calc(22*var(--wk))]">
            <div className="relative flex h-[calc(74*var(--wk))] w-[calc(340*var(--wk))] items-end gap-[calc(7*var(--wk))] rounded-[calc(8*var(--wk))] border border-[rgba(14,14,16,0.06)] bg-[rgba(14,14,16,0.03)] px-[calc(14*var(--wk))] py-[calc(12*var(--wk))]">
              {BARS.map((bar, index) => (
                <SceneItem
                  key={bar.height}
                  delay={0.28 + index * 0.05}
                  drift={{ y: 12 }}
                  className={cn(
                    "w-[calc(20*var(--wk))] rounded-[calc(2*var(--wk))]",
                    "accent" in bar && bar.accent
                      ? "bg-[#dcdcdc]"
                      : "bg-[rgba(14,14,16,0.12)]",
                  )}
                  style={{ height: `calc(${bar.height}*var(--wk))` }}
                />
              ))}

              <SceneItem
                delay={0.55}
                pop
                drift={{ scale: 0.5 }}
                className="absolute top-[calc(-4*var(--wk))] left-[calc(108*var(--wk))]"
              >
                {/* An unread count is the one thing on this card whose whole
                    job is to be noticed, so it keeps the accent while the rest
                    of the mockup goes to Ink. The last shadow layer is the
                    badge's bevel and follows the fill down into olive; the
                    numeral flips to Ink, which is 15.6:1 where white was 1.2. */}
                <span className="relative flex size-[calc(22*var(--wk))] items-center justify-center rounded-[calc(5.25*var(--wk))] bg-marker font-medium text-[calc(11*var(--wk))] text-ink shadow-[0.516px_0.516px_0.729px_rgba(0,0,0,0.26),1.404px_1.404px_1.985px_rgba(0,0,0,0.25),3.082px_3.082px_4.359px_rgba(0,0,0,0.23),6.842px_6.842px_9.677px_rgba(0,0,0,0.19),11.596px_11.596px_24.598px_rgba(0,0,0,0.23),-0.58px_-0.58px_0_rgba(111,124,38,0.53)]">
                  2
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_1.16px_1.16px_1.16px_rgba(255,255,255,0.83),inset_-1.16px_-1.16px_1.16px_rgba(0,0,0,0.23)]"
                  />
                </span>
              </SceneItem>
            </div>

            <div className="h-[calc(9*var(--wk))] w-[calc(104*var(--wk))] rounded-[calc(3*var(--wk))] bg-[rgba(14,14,16,0.12)]" />
            <div className="h-[calc(7*var(--wk))] w-[calc(300*var(--wk))] rounded-[calc(3*var(--wk))] bg-[rgba(14,14,16,0.07)]" />
            <div className="h-[calc(7*var(--wk))] w-[calc(264*var(--wk))] rounded-[calc(3*var(--wk))] bg-[rgba(14,14,16,0.07)]" />

            <SceneItem
              delay={0.65}
              pop
              drift={{ scale: 0.85 }}
              className="absolute top-[calc(56*var(--wk))] left-[calc(81*var(--wk))] origin-top-left"
            >
              <div className="flex w-[calc(214*var(--wk))] flex-col gap-[calc(7*var(--wk))] rounded-[calc(8*var(--wk))] bg-white px-[calc(12*var(--wk))] py-[calc(11*var(--wk))] shadow-[0_calc(10*var(--wk))_calc(13*var(--wk))_rgba(14,14,16,0.18)]">
                <span className="flex items-center gap-[calc(7*var(--wk))]">
                  <Image
                    src="/media/bento-avatar.png"
                    alt=""
                    width={96}
                    height={96}
                    className="size-[calc(18*var(--wk))] rounded-full object-cover"
                  />
                  <span className="flex-1 font-medium text-[#0e0e10] text-[calc(13*var(--wk))] leading-[calc(16*var(--wk))]">
                    Maria
                  </span>
                  <span className="text-[calc(11*var(--wk))] text-[rgba(14,14,16,0.45)] leading-none">
                    2m
                  </span>
                </span>
                {/* Figma reports line-height "none" here, but its render shows
                    SF Pro's natural ~1.25 — trust the render. */}
                <p className="text-[calc(13*var(--wk))] text-[rgba(14,14,16,0.85)] leading-[1.25]">
                  this chart should use Q3 numbers, not Q2
                </p>
              </div>
            </SceneItem>
          </div>
        </MacWindow>
      </SceneItem>

      <SceneItem
        delay={1.0}
        pop
        drift={{ scale: 0.8 }}
        className="absolute top-[calc(180*var(--u))] left-[calc(31*var(--u))] flex w-[calc(216.822*var(--u))] origin-bottom-left flex-col items-start"
      >
        {/* Hard break where Figma's ragged edge falls, and a touch of negative
            tracking: the browser sets this in SF Pro Text, wider than Figma's
            Display, and without both the first line overflows the drawn
            two-line bubble. */}
        <span className="relative z-[1] mb-[calc(-10.31*var(--u))] block w-[calc(210*var(--u))] whitespace-pre-line rounded-[calc(22.911*var(--u))] bg-[#e2e2e3] px-[calc(14.892*var(--u))] py-[calc(10.31*var(--u))] text-[calc(13*var(--u))] text-black leading-[1.2] tracking-[-0.02em] shadow-[0_calc(4*var(--u))_calc(24*var(--u))_rgba(0,0,0,0.07)]">
          {"I can just leave you comments\nin the project itself??"}
        </span>
        <Image
          src="/icons/bento/tail-grey.svg"
          alt=""
          width={27.493}
          height={16.038}
          className="h-[calc(16.038*var(--u))] w-[calc(27.493*var(--u))] max-w-none"
        />
      </SceneItem>

      <SceneItem
        delay={1.45}
        pop
        drift={{ scale: 0.8 }}
        className="absolute top-[calc(261*var(--u))] left-[calc(77*var(--u))] flex w-[calc(171*var(--u))] origin-bottom-right flex-col items-end"
      >
        <span className="relative z-[1] mb-[calc(-8.195*var(--u))] block w-fit whitespace-nowrap rounded-[calc(18.211*var(--u))] bg-[#269dfd] px-[calc(11.837*var(--u))] py-[calc(8.195*var(--u))] text-[calc(13*var(--u))] text-white leading-[1.2] shadow-[0_calc(4*var(--u))_calc(24*var(--u))_rgba(0,0,0,0.07)]">
          lol, for sure you can
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_4px_4px_rgba(255,255,255,0.25),inset_0_-4px_4px_rgba(255,255,255,0.25)]"
          />
        </span>
        <Image
          src="/icons/bento/tail-blue.svg"
          alt=""
          width={21.854}
          height={12.748}
          className="h-[calc(12.748*var(--u))] w-[calc(21.854*var(--u))] max-w-none"
        />
      </SceneItem>
    </CardScene>
  );
}
