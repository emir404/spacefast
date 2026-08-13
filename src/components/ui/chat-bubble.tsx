import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * One message in a chat thread, drawn the way iMessage draws it: a rounded
 * capsule, a tail on the sender's side, the sender's name floated above it, and
 * an optional tapback hanging off the outer corner.
 *
 * Every ornament is anchored to the edge it belongs to — the tail to the
 * bottom, the name and tapback to the top — rather than to a fixed height. That
 * is what lets the same component sit in a pixel-exact composition and in a
 * flowed column where the text wraps to two lines and the bubble grows. Figma
 * gives the tail a `top` offset; copying that would drop it into the middle of
 * a wrapped bubble.
 *
 * The colours are literal rather than themed: this is drawn over a photograph
 * that doesn't invert, and the tail and tapback ship as exported SVGs with the
 * same hexes baked in, so a token could only drift from them.
 *
 * No letter-spacing, deliberately. Figma reports +0.04em because it sets the
 * bubbles in SF Pro *Display*, which is the narrower optical size; a browser
 * picks SF Pro *Text* below 20px, so carrying the compensation across would
 * widen the same string twice over.
 */

/**
 * Figma draws the tapback inside a 30.408px box that its 32px blob overflows to
 * the right, so the drawn art is 34.62 wide and the exported file is that full
 * art. Anchoring it by the edge it hangs off — rather than by a left offset —
 * is what makes the mirror on incoming bubbles land where Figma puts it.
 */
const REACTION = "absolute h-[34.602px] w-[34.621px]";

const tones = {
  them: {
    body: "bg-[#e2e2e3] text-black",
    name: "left-3",
    tail: "/icons/bubble-tail-grey.svg",
    tailPosition: "-bottom-[6.748px] left-[14px]",
    // A tapback on a grey bubble is blue: it takes the colour of whoever
    // reacted, not of whoever is being reacted to.
    reaction: "/icons/reaction-blue.svg",
    reactionPosition: "-top-[23px] -right-[12.4px] -scale-x-100",
  },
  me: {
    // The design's inset highlight, top and bottom. It is the one thing keeping
    // the blue from reading as flat fill against the photograph.
    body: "bg-[#269dfd] text-white shadow-[inset_0_4px_4px_rgb(255_255_255/0.25),inset_0_-4px_4px_rgb(255_255_255/0.25)]",
    name: "right-3",
    tail: "/icons/bubble-tail-blue.svg",
    tailPosition: "-bottom-[5.748px] right-[7px] -scale-x-100",
    reaction: "/icons/reaction-grey.svg",
    reactionPosition: "-top-[20px] -left-[13px]",
  },
} as const;

export type ChatBubbleTone = keyof typeof tones;

export type ChatReaction = {
  emoji: string;
  /** What the tapback means, e.g. "Loved". The emoji alone announces poorly. */
  label: string;
};

type ChatBubbleProps = React.ComponentProps<"div"> & {
  /** Which side of the thread this message is on. `me` is the blue one. */
  tone: ChatBubbleTone;
  /** The sender label, set small and white just above the bubble. */
  name: string;
  reaction?: ChatReaction;
};

export function ChatBubble({
  className,
  tone,
  name,
  reaction,
  children,
  ...props
}: ChatBubbleProps) {
  const style = tones[tone];

  return (
    <div
      data-slot="chat-bubble"
      data-tone={tone}
      className={cn(
        "relative w-fit max-w-full rounded-3xl px-3 py-2 text-[18px] leading-[1.2]",
        style.body,
        className,
      )}
      {...props}
    >
      {/* Kept as real text and read before the message, which is the structure a
          screen reader needs to tell the two speakers apart. */}
      <span
        className={cn(
          "absolute -top-[18px] text-[12px] text-white leading-none",
          style.name,
        )}
      >
        {name}
      </span>

      {children}

      {/* Both tails are the same exported shape — the outgoing one is mirrored,
          which is why there is no separate left/right artwork. */}
      <Image
        src={style.tail}
        alt=""
        // The exported artwork's own sub-pixel size. Rounding these to integers
        // makes Next think the CSS below changed one axis and not the other.
        width={16.39}
        height={12.748}
        aria-hidden
        className={cn(
          "absolute h-[12.748px] w-[16.39px] max-w-none",
          style.tailPosition,
        )}
      />

      {reaction ? (
        <span
          role="img"
          aria-label={reaction.label}
          className={cn(REACTION, style.reactionPosition)}
        >
          <Image
            src={style.reaction}
            alt=""
            width={34.62117}
            height={34.602}
            className="absolute inset-0 h-full w-full max-w-none"
          />
          {/* The incoming tapback is mirrored as a whole so its little tail
              points back at the bubble. Left alone that would mirror the emoji
              along with it. */}
          <span
            className={cn(
              "absolute top-[8.3px] left-[10px] flex size-[17px] items-center justify-center text-[16.777px] leading-none",
              tone === "them" && "-scale-x-100",
            )}
          >
            {reaction.emoji}
          </span>
        </span>
      ) : null}
    </div>
  );
}
