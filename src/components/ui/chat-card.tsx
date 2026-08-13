import Image from "next/image";

import {
  ChatBubble,
  type ChatBubbleTone,
  type ChatReaction,
} from "@/components/ui/chat-bubble";
import { cn } from "@/lib/utils";

export type ChatMessage = {
  id: string;
  /** Which side of the thread. `me` is the blue one. */
  tone: ChatBubbleTone;
  name: string;
  text: string;
  reaction?: ChatReaction;
  /**
   * Where the bubble's top-left sits in the 757×320 composition, in the
   * design's own pixels. Ignored while the card is narrower than that.
   */
  at: { left: number; top: number };
};

/**
 * A photograph with a conversation composited over it.
 *
 * The design places every bubble at a fixed coordinate inside a 757×320 card,
 * which only works while the card is actually 757 wide. The switch is a
 * container query on the card itself rather than a viewport breakpoint,
 * because the card's width is `min(757, whatever contains it)` — a viewport
 * breakpoint would have to guess at the page's gutters and would fire at a
 * width where the absolute bubbles overflow. Since the card can never exceed
 * 757, the query is a clean binary: either the composition is exact, or the
 * conversation stacks into the thread it actually is.
 *
 * No markup is duplicated between the two. Only the list's own layout changes —
 * every ornament is anchored to its bubble, and the messages are in
 * conversational order, which is also their reading order and their top-to-
 * bottom order in the design.
 *
 * 757 is written out in both places on purpose: Tailwind scans for literals, so
 * it cannot come from the constant below.
 */
const DESIGN_WIDTH = 757;

type ChatCardProps = Omit<React.ComponentProps<"figure">, "children"> & {
  messages: ChatMessage[];
  /** The background photograph. */
  image: string;
  /** A screen-reader-only gist of what the picture shows. */
  caption: string;
  /** Set this on the page's LCP image. */
  preload?: boolean;
};

export function ChatCard({
  className,
  messages,
  image,
  caption,
  preload,
  ...props
}: ChatCardProps) {
  return (
    // The container and the card are two elements on purpose: a container query
    // can only style its container's *descendants*, so a card that declared
    // itself the container could never react to its own width.
    <figure
      data-slot="chat-card"
      className={cn("@container/chat w-full max-w-[757px]", className)}
      {...props}
    >
      <div className="relative overflow-clip rounded-[32px] @min-[757px]/chat:h-[320px]">
        <Image
          src={image}
          alt=""
          fill
          sizes={`(min-width: 805px) ${DESIGN_WIDTH}px, 100vw`}
          preload={preload}
          className="object-cover"
        />

        {/* The design's scrim: flat 20% black, measured off the render rather
            than inferred. Without it the bubbles lose their edges over the lamp. */}
        <div aria-hidden className="absolute inset-0 bg-black/20" />

        {/* `absolute inset-0` rather than `display: contents` at the wide size,
            so the list keeps a box — and its semantics — in both layouts. */}
        {/* Preflight sets `list-style: none`, which is enough to cost Safari the
            list role — so it is put back explicitly. Redundant to the spec, not
            to VoiceOver. */}
        {/* biome-ignore lint/a11y/useSemanticElements: this is the semantic element */}
        <ol
          // biome-ignore lint/a11y/noRedundantRoles: redundant to the spec, not to VoiceOver
          role="list"
          className="relative flex flex-col gap-7 p-5 pt-10 @min-[757px]/chat:absolute @min-[757px]/chat:inset-0 @min-[757px]/chat:block @min-[757px]/chat:p-0"
        >
          {messages.map((message) => (
            <li
              key={message.id}
              // Inert while the item is static, which is exactly the narrow case.
              style={{ left: message.at.left, top: message.at.top }}
              className={cn(
                "max-w-[85%] @min-[757px]/chat:absolute @min-[757px]/chat:max-w-none",
                message.tone === "me" && "self-end",
              )}
            >
              <ChatBubble
                tone={message.tone}
                name={message.name}
                reaction={message.reaction}
                className="@min-[757px]/chat:whitespace-nowrap"
              >
                {message.text}
              </ChatBubble>
            </li>
          ))}
        </ol>
      </div>

      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}
