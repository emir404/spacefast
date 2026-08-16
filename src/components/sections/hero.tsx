import Link from "next/link";

import { ClaudeIcon, CopySimpleIcon, TumblrWordmark } from "@/components/icons";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import {
  AvatarStack,
  type AvatarStackItem,
} from "@/components/ui/avatar-stack";
import { Button } from "@/components/ui/button";
import { ChatCard, type ChatMessage } from "@/components/ui/chat-card";
import { CopyButton } from "@/components/ui/copy-button";
import { SketchButton } from "@/components/ui/sketch-button";
import { COPY_PROMPT } from "@/lib/prompt";

/** The exchange drawn over the photograph, in the order it happened. */
const CONVERSATION: ChatMessage[] = [
  {
    id: "made-this",
    tone: "them",
    name: "Sam",
    text: "wait, you made this??",
    reaction: { emoji: "🩷", label: "Loved" },
    at: { left: 117, top: 81 },
  },
  {
    id: "told-chatgpt",
    tone: "me",
    name: "You",
    text: "yeah, told chatgpt to publish it",
    at: { left: 370, top: 125 },
  },
  {
    id: "with-claude",
    tone: "them",
    name: "Maria",
    text: "does that work with claude?",
    at: { left: 117, top: 181 },
  },
  {
    id: "anything",
    tone: "me",
    name: "You",
    text: "works with anything",
    reaction: { emoji: "🤯", label: "Mind blown" },
    at: { left: 454, top: 211 },
  },
];

/** The five marks the design shows; everything else is folded into the "+8". */
const AI_TOOLS: AvatarStackItem[] = [
  { name: "Claude", src: "/icons/tools/claude.svg" },
  { name: "Cursor", src: "/icons/tools/cursor.svg" },
  { name: "Claude Code", src: "/icons/tools/claude-code.svg" },
  { name: "ChatGPT", src: "/icons/tools/openai.svg" },
  { name: "Visual Studio Code", src: "/icons/tools/vscode.svg" },
];

/**
 * The hero and the header together come to exactly one screen — `--hero-height`
 * is the viewport less the header, capped so it stops growing on a tall display
 * — and the content sits centred in whatever that leaves.
 *
 * It is a `min-height`, so nothing is ever clipped: on a phone, where the
 * headline wraps and the card reflows into a full thread, the content is taller
 * than a screen and simply pushes the section open. The `py-10` is the gutter
 * for that case, and the reason it is symmetric rather than the design's flush
 * top edge — once the content is centred, an asymmetric gutter only shows up as
 * an off-centre hero.
 *
 * `contained={false}` is load-bearing rather than stylistic: the height, the
 * centring and the floating sketch all need to hang off the gutter element, and
 * `Section` renders its own `Container` without a class of ours on it.
 */
export function Hero() {
  return (
    // `sm:py-0` as well as `py-0`: `Section`'s own `sm:py-28` is a responsive
    // variant, so it sorts after an unprefixed `py-0` and would otherwise win
    // the padding back at every width that matters.
    <Section contained={false} className="py-0 sm:py-0">
      <Container className="relative flex min-h-[var(--hero-height)] flex-col items-center justify-center gap-10 py-10">
        <Stagger immediate className="flex flex-col items-center gap-4">
          <StaggerItem>
            {/* One sentence that happens to end in a logo, so it is one
                paragraph rather than a label beside an image. */}
            <p className="flex items-center gap-1.5 rounded-full bg-rule px-4 py-2 text-center font-medium text-ink/70 text-sm leading-[1.1] tracking-[-0.04em]">
              Brought to you by the makers of
              <TumblrWordmark />
            </p>
          </StaggerItem>

          <StaggerItem>
            <h1 className="max-w-3xl text-balance text-center text-display">
              Show it to your people,
              {/* The design's break, and it holds at every width rather than
                  only from `sm`: the stroke below overshoots its first word by
                  0.4em, and an inline background paints over whatever text
                  precedes it, so on a phone the natural wrap put the swipe
                  straight through this comma. Starting the phrase on its own
                  line is both what the design draws and the only version with
                  nothing to its left to paint over. */}
              <br />
              {/* The page's one saturated colour, spent on the half of the
                  sentence that carries the argument. `marker-swipe` is a
                  background rather than a box, so the stroke follows the words
                  and redraws itself on each line when the phrase wraps. */}
              <span className="marker-swipe">not the whole internet</span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            {/* Regular, not Light. The design sets this in SF Pro Light, which
                is a display weight — at the 16px it is actually rendered at, a
                300 loses its stems on a warm ground and reads as greyed-out
                rather than as quiet. The colour is what makes it secondary
                here; the weight was doing the same job twice. */}
            <p className="max-w-2xl text-pretty text-center text-base text-ink/60 leading-[1.3]">
              One message to your agent and it&apos;s live. No account, nothing
              to install.
            </p>
          </StaggerItem>
        </Stagger>

        <div className="flex w-full max-w-[757px] flex-col items-center gap-8">
          {/* More travel than the text: a 757×320 object moving 16px reads as a
              twitch rather than as an arrival. */}
          <Reveal immediate delay={0.2} distance={24} className="w-full">
            <ChatCard
              messages={CONVERSATION}
              image="/media/hero-desk.webp"
              caption="A group chat: friends reacting to a page that was published straight from a conversation with an AI agent."
              preload
            />
          </Reveal>

          <Stagger
            immediate
            delayChildren={0.32}
            className="flex flex-col items-center gap-3"
          >
            <StaggerItem className="flex flex-wrap items-center justify-center gap-2">
              <CopyButton
                value={COPY_PROMPT}
                message="Prompt copied. Paste it into your AI."
                variant="classic"
                size="pill"
              >
                Copy prompt
                <CopySimpleIcon />
              </CopyButton>

              {/* There is no /docs route yet; the link points where the page
                  will live, the same way the header's sketch does. */}
              <Button asChild variant="classic-secondary" size="pill">
                <Link href="/docs">
                  Connect to your AI
                  <ClaudeIcon />
                </Link>
              </Button>
            </StaggerItem>

            <StaggerItem className="flex items-center gap-2">
              <p className="text-ink/60 text-xs leading-[1.3] tracking-[-0.03em]">
                Works with any AI tool
              </p>
              <AvatarStack items={AI_TOOLS} overflow={8} />
            </StaggerItem>
          </Stagger>
        </div>

        {/* Pinned to the container's gutter rather than the viewport's, so it
            lines up with the docs sketch in the header, and 24px off the bottom
            of the screen as the design draws it. A pure fade — a decoration
            shouldn't appear to fall into place, and `distance={0}` drops its
            blur along with its travel. Hidden below `lg`, where it would start
            crowding the buttons. */}
        <Reveal
          immediate
          delay={0.5}
          distance={0}
          className="absolute right-6 bottom-6 hidden lg:right-8 lg:block"
        >
          <SketchButton
            asChild
            sketch="chat"
            caption="chat"
            label="Chat with us"
          >
            <Link href="/contact" />
          </SketchButton>
        </Reveal>
      </Container>
    </Section>
  );
}
