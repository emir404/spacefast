import Image from "next/image";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

/**
 * The hand-drawn objects in the design are each a single exported PNG, drawn
 * uncropped at the size given in `frame`.
 *
 * Figma reports the docs node as 92×94, but that is its *visual* bounds — the
 * drop shadow reaches 20px past the art. Measured against the node's own
 * render, the paper itself is 73×64, which is also what the other two are
 * drawn at. Sizing the frame to 92×94 would scale the art up by ~1.5x.
 *
 * `caption` positions the pill over the art. Read those offsets off the
 * *render*, not off Figma's node box: for a rotated node Figma reports the
 * position of the rotated top-left corner alongside the axis-aligned bounding
 * size, so treating x/y as the bounding box's origin puts the pill 9px too low.
 * They are in `em` rather than px so that a sketch scaled down — as the footer
 * scene scales all of these — keeps its pill in the same place proportionally.
 */
const sketches = {
  docs: {
    src: "/icons/sketch-docs.png",
    art: "object-contain drop-shadow-sketch",
    frame: "h-16 w-[73px]",
    // 6px left of the paper's centre — the design deliberately does not centre
    // it — and tucked 3px inside the bottom edge.
    caption: "-ml-[0.43em] bottom-[0.21em]",
  },
  dashboard: {
    src: "/icons/sketch-dashboard.png",
    art: "object-contain drop-shadow-sketch",
    frame: "h-16 w-[73px]",
    // Centred on the paper, unlike the docs pill beside it, and dropped far
    // enough to sit on the house's bottom edge rather than inside it.
    caption: "ml-0 bottom-[0.06em]",
  },
  chat: {
    src: "/icons/sketch-chat.png",
    art: "object-contain",
    frame: "h-16 w-[73px]",
    caption: "-ml-[0.43em] bottom-[0.21em]",
  },
} as const;

export type SketchName = keyof typeof sketches;

/**
 * The caption: a small white capsule, tilted, sitting over the bottom of the
 * art. White and near-black are literal rather than themed, because the pill
 * sits on printed art that doesn't invert either.
 *
 * Its size comes from `--sketch-caption` so a caller can tie it to something
 * other than 14px — the footer scene ties it to the scene's own width — while
 * the padding is in `em` and follows along on its own.
 */
const SKETCH_CAPTION =
  "absolute left-1/2 -translate-x-1/2 -rotate-[8.39deg] whitespace-nowrap rounded-full border-[0.5px] border-[#d7d7d7] bg-white px-[1.14em] py-[0.29em] text-black/80 leading-[1.1] tracking-[-0.05em] shadow-pill [font-size:var(--sketch-caption,0.875rem)]";

type SketchProps = Omit<React.ComponentProps<"span">, "children"> & {
  sketch: SketchName;
  /** Optional visible label, drawn as a pill over the bottom of the art. */
  caption?: string;
};

/**
 * One piece of sketch art at its drawn size, with its optional caption pill.
 *
 * Purely presentational — `<SketchButton>` wraps it to make it a control, and
 * the footer scene drops it in as one of its draggable props. Pass `size-full`
 * to let it fill a frame of the caller's own instead.
 */
export function Sketch({ className, sketch, caption, ...props }: SketchProps) {
  const { src, art, frame, caption: place } = sketches[sketch];

  return (
    <span className={cn("relative block", frame, className)} {...props}>
      <Image
        src={src}
        alt=""
        fill
        // Both frames are well under 100px, so the smallest candidate Next
        // generates is already enough — even on a 2x display.
        sizes="128px"
        // Without this the browser's own image drag hijacks any attempt to
        // drag the piece around the footer scene.
        draggable={false}
        className={art}
      />
      {caption ? (
        <span className={cn(SKETCH_CAPTION, place)}>{caption}</span>
      ) : null}
    </span>
  );
}

type SketchButtonProps = React.ComponentProps<"button"> & {
  sketch: SketchName;
  /**
   * The accessible name. Required because the art carries no text of its own —
   * without this the button announces as nothing at all. When there is also a
   * `caption`, keep the caption's wording inside it ("Read the docs" contains
   * "docs") so voice control can still reach the button by what it reads.
   */
  label: string;
  /** Optional visible label, drawn as a pill over the bottom of the art. */
  caption?: string;
  /** Render as the passed child instead of a `<button>` — e.g. a `<Link>`. */
  asChild?: boolean;
};

export function SketchButton({
  className,
  sketch,
  label,
  caption,
  asChild = false,
  children,
  ...props
}: SketchButtonProps) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      // An anchor has no `type`, so only a real button gets one. Spread before
      // the caller's props so an explicit `type` still wins.
      {...(asChild ? {} : { type: "button" as const })}
      data-slot="sketch-button"
      data-sketch={sketch}
      aria-label={label}
      className={cn(
        "relative block shrink-0 rounded-sm outline-none transition-transform focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
        // The design specifies no interaction states. A small lift is the
        // restrained option, and suits art that is already slightly off-square.
        "hover:-translate-y-0.5 active:translate-y-0",
        sketches[sketch].frame,
        className,
      )}
      {...props}
    >
      {/* Marks where the slotted child goes, so the art below ends up *inside*
          it rather than replacing it. */}
      <Slot.Slottable>{children}</Slot.Slottable>
      <Sketch sketch={sketch} caption={caption} className="size-full" />
    </Comp>
  );
}
