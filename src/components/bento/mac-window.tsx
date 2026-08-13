import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * The window every bento illustration lives in: a photograph behind a
 * translucent title bar with traffic lights, clipped to rounded corners. The
 * caller's card scene decides where the window sits and how big it is (in
 * `--u` card units); the chrome inside sizes itself in `--wk` window units so
 * Figma's scaled window instances (drawn at 376px, placed at 436px) keep their
 * proportions — a card that uses one sets `[--wk:calc(1.15957*var(--u))]` and
 * every dot, bar and title follows.
 *
 * Colours are literal rather than themed: the windows are printed matter on a
 * card that never inverts, the same reasoning as the chat bubbles'.
 */

type MacWindowProps = React.ComponentProps<"div"> & {
  /** `mac` centers a window title; `browser` centers a URL capsule. */
  chrome?: "mac" | "browser";
  title: string;
  /** The photograph behind the chrome. All four windows share the desk. */
  photo?: string;
  photoSizes?: string;
};

export function MacWindow({
  chrome = "mac",
  title,
  photo = "/media/hero-desk.webp",
  photoSizes = "(min-width: 1024px) 400px, 100vw",
  className,
  children,
  ...props
}: MacWindowProps) {
  return (
    <div
      className={cn(
        "[--wk:var(--u)] relative isolate flex flex-col overflow-hidden",
        className,
      )}
      {...props}
    >
      {/* The photo fills the whole window — a white body simply paints over
          it, which is what leaves the bar looking like frosted glass over the
          scene. `isolate` + `-z-10` keep the photo under the in-flow body:
          a positioned sibling would otherwise paint above the body's static
          background. */}
      <div aria-hidden className="-z-10 pointer-events-none absolute inset-0">
        <Image
          src={photo}
          alt=""
          fill
          sizes={photoSizes}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="relative flex h-[calc(34*var(--wk))] w-full shrink-0 items-center justify-center border-[rgba(14,14,16,0.08)] border-b bg-[rgba(160,160,160,0.5)]">
        <div
          aria-hidden
          className="absolute top-[calc(11*var(--wk))] left-[calc(10*var(--wk))] flex gap-[calc(8*var(--wk))]"
        >
          <span className="size-[calc(12*var(--wk))] rounded-full bg-[#ff5f57]" />
          <span className="size-[calc(12*var(--wk))] rounded-full bg-[#febc2e]" />
          <span className="size-[calc(12*var(--wk))] rounded-full bg-[#28c840]" />
        </div>
        {chrome === "mac" ? (
          <span className="font-medium text-[calc(13*var(--wk))] text-white/85 leading-none">
            {title}
          </span>
        ) : (
          <span className="flex h-[calc(22*var(--wk))] w-[calc(168*var(--wk))] items-center justify-center rounded-[calc(6*var(--wk))] bg-[#eaeaea] text-[calc(11*var(--wk))] text-[rgba(14,14,16,0.65)] leading-none">
            {title}
          </span>
        )}
      </div>

      {children}
    </div>
  );
}
