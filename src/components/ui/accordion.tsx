"use client";

import { Accordion as AccordionPrimitive } from "radix-ui";
import type * as React from "react";

import { PlusIcon, XmarkIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * The design's accordion: hairline-ruled blocks with no card, no radius and no
 * fill, so the rules and the type carry the whole thing.
 *
 * Every block draws its own rule on top and the list closes itself with one
 * along the bottom, which is what gives the run of blocks a rule between each
 * pair and a rule at both ends.
 */
function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("w-full border-rule border-b", className)}
      {...props}
    />
  );
}

/**
 * The 2px/3px is not arbitrary padding: Figma draws each rule inside a 3px band
 * that sits outside the block's own 16px, and that band is the difference
 * between 57px rows and the design's 62px ones.
 */
function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-rule border-t pt-[2px] pb-[3px]", className)}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          // `font-sans` is load-bearing: Radix renders the header as an `h3`,
          // which the base layer sets in Recoleta. The design sets these
          // questions in the sans face, so the heading default has to be undone
          // rather than inherited.
          //
          // The design specifies no hover state; the dim is ours, and it is on
          // the row rather than the label so the marker answers the pointer too.
          "group flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left font-sans font-semibold text-[18px] text-ink leading-[1.2] outline-none transition-opacity hover:opacity-70 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {/* Figma boxes the 21.6px label in a 24px row so it centres against the
            24px marker. `min-h-6` reproduces that without imposing 24px leading
            on a question long enough to wrap, where 1.2 is the right figure. */}
        <span className="flex min-h-6 flex-1 items-center">{children}</span>

        {/* Both markers are stacked and cross-faded rather than one being
            rotated, because the design's xmark is its own glyph — see
            `PlusIcon`. Decorative: the trigger's `aria-expanded` is what
            actually reports the state. */}
        <span aria-hidden className="relative block size-6 shrink-0">
          <PlusIcon className="absolute inset-0 transition-opacity duration-200 group-data-[state=open]:opacity-0" />
          <XmarkIcon className="absolute inset-0 opacity-0 transition-opacity duration-200 group-data-[state=open]:opacity-100" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-base data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      {/* The rule belongs to this inner element, not to the Content: the
          closing animation drives Content's height to 0, and a border on a
          border-box element does not collapse with it — it would be left
          hanging as a 1px line under a closed block. It also has to run the
          full width, which is why the answer's own measure is a level down. */}
      <div className="border-rule border-t px-6 py-4">
        <div
          className={cn(
            // 949px is the width Figma gives the answer inside a 1072px block —
            // an indent on the right to answer the 24px one on the left.
            "max-w-[949px] text-ink/70 leading-[1.4]",
            className,
          )}
        >
          {children}
        </div>
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
