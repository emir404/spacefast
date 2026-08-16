"use client";

import { CardScene } from "@/components/bento/card-scene";
import { MacWindow } from "@/components/bento/mac-window";
import { SceneItem } from "@/components/motion/scene";
import { cn } from "@/lib/utils";

/**
 * Card 2 — "History". A Version History window whose rows slide in like a log
 * being replayed, newest first; the highlighted rollback row is one of them,
 * and its Restore button pops once the list has settled — the emphasis beat.
 *
 * The window instance is Figma's 376-wide design placed at 436, so the chrome
 * and rows run in `--wk` window units at that ratio (502-wide card).
 */
type Version = {
  time: string;
  label: string;
  action: string;
  /** `restore` is the orange row; only its action renders as a button. */
  tone: "live" | "restore" | "past";
};

const VERSIONS: readonly Version[] = [
  { time: "14:22", label: "Live now", action: "Current", tone: "live" },
  {
    time: "11:04",
    label: "Before Maria's edits",
    action: "Restore",
    tone: "restore",
  },
  { time: "09:41", label: "Chart swapped", action: "Restore", tone: "past" },
  { time: "08:12", label: "First publish", action: "Restore", tone: "past" },
];

export function CardHistory({ caption }: { caption: React.ReactNode }) {
  return (
    <CardScene
      caption={caption}
      captionClassName="lg:w-[calc(436*var(--u))]"
      stageAspectClassName="aspect-[502/210]"
      stageShiftClassName="top-[calc(-120*var(--u))]"
    >
      <SceneItem
        delay={0.1}
        drift={{ y: 24 }}
        className="absolute top-[calc(134*var(--u))] left-[calc(32*var(--u))] w-[calc(436*var(--u))]"
      >
        <MacWindow
          title="Version History"
          className="[--wk:calc(1.15957*var(--u))] h-[calc(215.681*var(--u))] rounded-[calc(16*var(--u))] shadow-[0_0_calc(27.83*var(--u))_rgba(14,14,16,0.15)]"
        >
          <div className="flex w-full flex-1 flex-col bg-white py-[calc(4*var(--wk))]">
            {VERSIONS.map((version, index) => (
              <SceneItem
                key={version.time}
                delay={0.3 + index * 0.08}
                drift={{ x: -16 }}
                className="flex px-[calc(4*var(--wk))]"
              >
                <div
                  className={cn(
                    "flex h-[calc(30*var(--wk))] w-[calc(364*var(--wk))] items-center gap-[calc(8*var(--wk))] rounded-[calc(6*var(--wk))] px-[calc(8*var(--wk))]",
                    version.tone === "restore" && "bg-ink",
                  )}
                >
                  <span
                    className={cn(
                      "size-[calc(7*var(--wk))] shrink-0 rounded-full",
                      // Not Marker, tempting as a green accent is on a dot that
                      // used to be the system green: at 1.3:1 on white it is
                      // the one place the accent would have to be a mark
                      // rather than a ground. Solid Ink against the 15% Ink of
                      // the rows below it says "current" far more plainly.
                      version.tone === "live" && "bg-ink",
                      version.tone === "restore" && "bg-white",
                      version.tone === "past" && "bg-[rgba(14,14,16,0.15)]",
                    )}
                  />
                  <span
                    className={cn(
                      "w-[calc(62*var(--wk))] shrink-0 font-mono text-[calc(11*var(--wk))] leading-[calc(14*var(--wk))]",
                      version.tone === "restore"
                        ? "text-white/80"
                        : "text-[rgba(14,14,16,0.5)]",
                    )}
                  >
                    {version.time}
                  </span>
                  <span
                    className={cn(
                      "flex-1 whitespace-nowrap text-[calc(13*var(--wk))] leading-[calc(16*var(--wk))]",
                      version.tone === "live" && "text-[#0e0e10]",
                      version.tone === "restore" && "text-white",
                      version.tone === "past" && "text-[rgba(14,14,16,0.85)]",
                    )}
                  >
                    {version.label}
                  </span>
                  {version.tone === "restore" ? (
                    <span className="flex w-[calc(58*var(--wk))] shrink-0 justify-end">
                      <SceneItem delay={0.68} pop drift={{ scale: 0.7 }}>
                        <span className="block rounded-[calc(5*var(--wk))] bg-white/20 px-[calc(8*var(--wk))] py-[calc(2*var(--wk))] font-medium text-[calc(11*var(--wk))] text-white leading-[calc(14*var(--wk))]">
                          {version.action}
                        </span>
                      </SceneItem>
                    </span>
                  ) : (
                    <span className="w-[calc(58*var(--wk))] shrink-0 text-right text-[calc(11*var(--wk))] text-[rgba(14,14,16,0.45)] leading-[calc(14*var(--wk))]">
                      {version.action}
                    </span>
                  )}
                </div>
              </SceneItem>
            ))}
          </div>
        </MacWindow>
      </SceneItem>
    </CardScene>
  );
}
