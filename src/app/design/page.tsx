import type { Metadata } from "next";

import { Countdown } from "@/components/bento/countdown";
import { MacWindow } from "@/components/bento/mac-window";
import { Toggle } from "@/components/bento/toggle";
import { ClaudeIcon, CopySimpleIcon } from "@/components/icons";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/logo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AvatarStack } from "@/components/ui/avatar-stack";
import { Button } from "@/components/ui/button";
import { ChatBubble } from "@/components/ui/chat-bubble";
import { ChatCard, type ChatMessage } from "@/components/ui/chat-card";
import { CopyButton } from "@/components/ui/copy-button";
import { SketchButton } from "@/components/ui/sketch-button";

/**
 * A specimen sheet for the pieces that came out of Figma, so a change to a
 * token or a variant can be eyeballed against the design without hunting for a
 * page that happens to use it. Internal — deliberately kept out of the index
 * and out of `sitemap.ts`.
 */
export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

/** Deliberately not the hero's own data — a specimen proves the component is
 *  driven by its props, not by the page it happens to sit on. */
const SPECIMEN_CONVERSATION: ChatMessage[] = [
  {
    id: "a",
    tone: "them",
    name: "Sam",
    text: "wait, you made this??",
    reaction: { emoji: "🩷", label: "Loved" },
    at: { left: 117, top: 81 },
  },
  {
    id: "b",
    tone: "me",
    name: "You",
    text: "yeah, told chatgpt to publish it",
    at: { left: 370, top: 125 },
  },
  {
    id: "c",
    tone: "them",
    name: "Maria",
    text: "does that work with claude?",
    at: { left: 117, top: 181 },
  },
  {
    id: "d",
    tone: "me",
    name: "You",
    text: "works with anything",
    reaction: { emoji: "🤯", label: "Mind blown" },
    at: { left: 454, top: 211 },
  },
];

const SPECIMEN_TOOLS = [
  { name: "Claude", src: "/icons/tools/claude.svg" },
  { name: "Cursor", src: "/icons/tools/cursor.svg" },
  { name: "Claude Code", src: "/icons/tools/claude-code.svg" },
  { name: "ChatGPT", src: "/icons/tools/openai.svg" },
  { name: "Visual Studio Code", src: "/icons/tools/vscode.svg" },
];

/**
 * The palette board, in the design's own order and with the design's own
 * names. Each swatch paints itself from the same string it prints, so a swatch
 * can never disagree with its own caption — which is the only thing a palette
 * board is for.
 *
 * The hexes are literals rather than `var(--paper)` on purpose: this sheet's
 * job is to show what the tokens resolve to, and a swatch that reads the token
 * it is documenting would agree with itself no matter how wrong it got.
 */
const PALETTE = [
  { name: "Paper", hex: "#FCFCFA", on: "#0C0C0C" },
  { name: "Rule", hex: "#F0EDE4", on: "#0C0C0C" },
  { name: "Marker", hex: "#D8F24B", on: "#0C0C0C" },
  { name: "Muted", hex: "#6E6A5E", on: "#F7F5EF" },
  { name: "Ink", hex: "#0C0C0C", on: "#F7F5EF" },
];

function Specimen({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-border border-t py-10">
      <h2 className="mb-6 font-mono text-muted-foreground text-xs uppercase tracking-widest">
        {name}
      </h2>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <main className="flex-1 py-16">
      <Container className="max-w-4xl">
        <h1 className="text-section-title">Design system</h1>

        {/* Three across and then two, which is the board Figma draws — five
            colours never divide evenly and the leftover row is the point. */}
        <Specimen name="Palette">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {PALETTE.map((colour) => (
              <div
                key={colour.name}
                style={{ background: colour.hex, color: colour.on }}
                className="flex h-[200px] flex-col justify-between p-6 font-semibold text-base leading-[1.3] tracking-[-0.02em]"
              >
                <span>{colour.name}</span>
                <span>{colour.hex.slice(1)}</span>
              </div>
            ))}
          </div>
        </Specimen>

        <Specimen name="Highlighter">
          <p className="text-display">
            <span className="marker-swipe">not the whole internet</span>
          </p>
        </Specimen>

        <Specimen name="Logo">
          <Logo />
        </Specimen>

        <Specimen name="Classic button — primary / secondary">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="classic" size="pill">
              Copy prompt
              <CopySimpleIcon />
            </Button>
            <Button variant="classic-secondary" size="pill">
              Connect to your AI
              <ClaudeIcon />
            </Button>
          </div>
        </Specimen>

        <Specimen name="Sketch buttons — docs / dashboard / chat">
          <div className="flex flex-wrap items-end gap-8">
            <SketchButton sketch="docs" label="Read the docs" caption="docs" />
            <SketchButton sketch="docs" label="Read the docs" />
            <SketchButton
              sketch="dashboard"
              label="Open the dashboard"
              caption="dashboard"
            />
            <SketchButton sketch="chat" label="Chat with us" caption="chat" />
          </div>
        </Specimen>

        <Specimen name="Copy button">
          <CopyButton
            value="Specimen value."
            message="Copied the specimen value."
            variant="classic"
            size="pill"
          >
            Copy prompt
            <CopySimpleIcon />
          </CopyButton>
        </Specimen>

        <Specimen name="Avatar stack">
          <AvatarStack items={SPECIMEN_TOOLS} overflow={8} />
        </Specimen>

        {/* The sender captions are white, so the bubbles only read on a dark
            ground — which is the only place they are ever drawn. */}
        <Specimen name="Chat bubble — incoming / outgoing">
          <div className="flex flex-col items-start gap-8 rounded-xl bg-neutral-700 p-8">
            <ChatBubble tone="them" name="Sam">
              wait, you made this??
            </ChatBubble>
            <ChatBubble
              tone="them"
              name="Maria"
              reaction={{ emoji: "🩷", label: "Loved" }}
            >
              does that work with claude?
            </ChatBubble>
            <ChatBubble tone="me" name="You">
              works with anything
            </ChatBubble>
            <ChatBubble
              tone="me"
              name="You"
              reaction={{ emoji: "🤯", label: "Mind blown" }}
            >
              yeah, told chatgpt to publish it
            </ChatBubble>
          </div>
        </Specimen>

        {/* Both layouts at once: the card switches on its own width, so the
            narrow one reflows without touching the window. */}
        <Specimen name="Chat card — 757px composition / narrow thread">
          <div className="flex flex-col items-start gap-8">
            <ChatCard
              messages={SPECIMEN_CONVERSATION}
              image="/media/hero-desk.webp"
              caption="Specimen conversation."
            />
            <ChatCard
              messages={SPECIMEN_CONVERSATION}
              image="/media/hero-desk.webp"
              caption="Specimen conversation, narrow."
              className="w-[360px]"
            />
          </div>
        </Specimen>

        {/* Chrome only — the bodies belong to the bento scenes. The bento
            cards size these in `--u`/`--wk` design-pixel units; pinning the
            unit to 1px renders the chrome at design scale. A window with no
            children shows the photo the bar frosts over; one with a white
            body shows how a scene paints over it. */}
        <Specimen name="Mac window — title bar / browser bar">
          <div className="flex flex-col items-start gap-8 [--u:1px]">
            <MacWindow
              title="Alex"
              className="h-[150px] w-[400px] rounded-[16px] shadow-[0_0_24px_rgba(14,14,16,0.15)]"
            />
            <MacWindow
              chrome="browser"
              title="demo.spacefast.com/plans"
              className="h-[150px] w-[400px] rounded-[16px] shadow-[0_0_24px_rgba(14,14,16,0.15)]"
            >
              <div className="w-full flex-1 bg-white" />
            </MacWindow>
          </div>
        </Specimen>

        <Specimen name="Toggle — off / on / flips itself on">
          <div className="flex items-center gap-6 [--wk:1px]">
            <Toggle />
            <Toggle on />
            <Toggle flipOnAfter={800} />
          </div>
        </Specimen>

        <Specimen name="Countdown">
          <Countdown
            from="0:09:59"
            className="font-medium font-mono text-ink text-[15px]"
          />
        </Specimen>

        {/* Two blocks is enough to prove the rules: one above each, one closing
            the list, and none doubled where two blocks meet. */}
        <Specimen name="Accordion">
          <Accordion type="single" collapsible defaultValue="a">
            <AccordionItem value="a">
              <AccordionTrigger>Where can I watch?</AccordionTrigger>
              <AccordionContent>
                An answer long enough to wrap, which is the only way to see that
                the measure is capped and that the 24px indent holds down the
                left edge of every line rather than just the first.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>
                A question with nothing behind it
              </AccordionTrigger>
              <AccordionContent>Specimen answer.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Specimen>

        <Specimen name="Heading — 64px">
          <p className="text-display text-balance text-ink">
            Show it to your people, not the whole internet
          </p>
        </Specimen>

        <Specimen name="Section title — 48px">
          <p className="text-section-title text-balance text-ink">
            One link does the whole job
          </p>
        </Specimen>
      </Container>
    </main>
  );
}
