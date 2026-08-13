"use client";

import Image from "next/image";

import { CardScene } from "@/components/bento/card-scene";
import { MacWindow } from "@/components/bento/mac-window";
import { Toggle } from "@/components/bento/toggle";
import { SceneItem } from "@/components/motion/scene";

/**
 * Card 3 — "Access". The Sharing panel: rows slide in with their switches
 * still off, then Private flips itself on a beat after the list settles —
 * private by default, made literal. The third row's toggle sits half out of
 * frame, clipped by the card edge exactly as drawn.
 *
 * Same 376-at-436 window instance as the History card (500-wide card).
 */
export function CardAccess({ caption }: { caption: React.ReactNode }) {
  return (
    <CardScene
      caption={caption}
      captionClassName="lg:w-[calc(436*var(--u))]"
      stageAspectClassName="aspect-[500/210]"
      stageShiftClassName="top-[calc(-120*var(--u))]"
    >
      <SceneItem
        delay={0.1}
        drift={{ y: 24 }}
        className="absolute top-[calc(134*var(--u))] left-[calc(32*var(--u))] w-[calc(436*var(--u))]"
      >
        <MacWindow
          title="Sharing"
          className="[--wk:calc(1.15957*var(--u))] h-[calc(231.915*var(--u))] rounded-[calc(16*var(--u))] shadow-[0_0_calc(27.83*var(--u))_rgba(14,14,16,0.15)]"
        >
          <div className="flex w-full flex-1 flex-col gap-[calc(7*var(--wk))] bg-white p-[calc(14*var(--wk))]">
            <SceneItem delay={0.26} drift={{ y: 8 }}>
              <p className="pl-[calc(4*var(--wk))] text-[calc(11*var(--wk))] text-[rgba(14,14,16,0.5)] leading-[calc(14*var(--wk))]">
                Who can open this space
              </p>
            </SceneItem>

            <div className="w-[calc(348*var(--wk))] overflow-hidden rounded-[calc(8*var(--wk))] border border-[rgba(14,14,16,0.08)] bg-white">
              <SceneItem
                delay={0.34}
                drift={{ x: -16 }}
                className="flex h-[calc(36*var(--wk))] items-center gap-[calc(10*var(--wk))] px-[calc(12*var(--wk))]"
              >
                <span className="flex-1 text-[#0e0e10] text-[calc(13*var(--wk))] leading-[calc(16*var(--wk))]">
                  Private
                </span>
                <Toggle flipOnAfter={1000} />
              </SceneItem>
              <div className="h-px w-full bg-[rgba(14,14,16,0.07)]" />
              <SceneItem
                delay={0.42}
                drift={{ x: -16 }}
                className="flex h-[calc(36*var(--wk))] items-center gap-[calc(10*var(--wk))] px-[calc(12*var(--wk))]"
              >
                <span className="flex-1 text-[#0e0e10] text-[calc(13*var(--wk))] leading-[calc(16*var(--wk))]">
                  Invited people
                </span>
                <span className="flex items-center gap-[calc(6*var(--wk))]">
                  <span className="text-[calc(13*var(--wk))] text-[rgba(14,14,16,0.5)] leading-[calc(16*var(--wk))]">
                    4
                  </span>
                  <Image
                    src="/icons/bento/chevron.svg"
                    alt=""
                    width={10.436}
                    height={10.436}
                    className="size-[calc(9*var(--wk))]"
                  />
                </span>
              </SceneItem>
              <div className="h-px w-full bg-[rgba(14,14,16,0.07)]" />
              <SceneItem
                delay={0.5}
                drift={{ x: -16 }}
                className="flex h-[calc(36*var(--wk))] items-center gap-[calc(10*var(--wk))] px-[calc(12*var(--wk))]"
              >
                <span className="flex-1 whitespace-nowrap text-[#0e0e10] text-[calc(13*var(--wk))] leading-[calc(16*var(--wk))]">
                  Anyone with the link
                </span>
                <Toggle />
              </SceneItem>
            </div>
          </div>
        </MacWindow>
      </SceneItem>
    </CardScene>
  );
}
