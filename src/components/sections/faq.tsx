import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/**
 * Placeholder content — the design sets this section in lorem, so the wording
 * is ours. Every answer only restates a promise the page already makes, so
 * replacing it with the real copy should not need the questions to move.
 */
const FAQS = [
  {
    id: "publishing",
    question: "How do I publish a page?",
    answer:
      "Tell your agent to publish it with Spacefast. It hands back a link you can send to anyone, so the whole thing happens in the conversation you were already having — there is no dashboard to open first and nothing to configure.",
  },
  {
    id: "account",
    question: "Do I need an account?",
    answer:
      "No. The first publish sets up everything it needs, so you can go from a conversation to a live link without signing up for anything.",
  },
  {
    id: "tools",
    question: "Which AI tools does it work with?",
    answer:
      "Any of them. Claude, Claude Code, ChatGPT, Cursor and VS Code are the ones people reach for most, but nothing about Spacefast is specific to a single tool.",
  },
  {
    id: "install",
    question: "Is there anything to install?",
    answer:
      "No. Your agent talks to Spacefast directly, so there is no CLI to add, no extension to approve and no local setup to keep working.",
  },
  {
    id: "audience",
    question: "Who can see what I publish?",
    answer:
      "Only the people you send the link to. Pages are not listed anywhere and are not indexed by search engines.",
  },
  {
    id: "updates",
    question: "Can I update a page after publishing it?",
    answer:
      "Yes. Ask your agent to publish again and the same link picks up the change, so a URL you have already shared keeps working.",
  },
  {
    id: "removing",
    question: "How do I take a page down?",
    answer:
      "Ask your agent to unpublish it and the link stops working straight away.",
  },
] as const;

/**
 * The design draws this section as the list alone — no title above it — so the
 * heading here is for screen readers and the section's own label, and has no
 * visual footprint.
 *
 * The first block opens on load because that is the state the design is drawn
 * in, and it is the one thing that shows a visitor the rest of the list opens
 * too.
 */
export function Faq() {
  return (
    <Section id="faq" aria-labelledby="faq-heading">
      <Reveal>
        <h2 id="faq-heading" className="sr-only">
          Frequently asked questions
        </h2>

        <Accordion type="single" collapsible defaultValue={FAQS[0].id}>
          {FAQS.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
