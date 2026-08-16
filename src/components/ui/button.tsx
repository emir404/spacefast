import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type * as React from "react";

import { cn } from "@/lib/utils";

// The transition names the six properties a button here actually changes —
// colour and fill on hover, `filter` for the two classic pills' brightness,
// `opacity` when disabled, `box-shadow` for the focus ring. It was
// `transition-all`, which covered them by covering everything: the ring faded
// in over 150ms rather than appearing, and any layout property a variant
// touched would animate as a side effect of being set.
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,opacity,box-shadow,filter] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // The two "classic" pill buttons. They carry their own horizontal
        // padding because the design gives the primary a tighter right edge
        // (10px vs 12px) to sit closer to its trailing icon — `size="pill"`
        // deliberately sets no `px-*` so these win without a twMerge fight.
        //
        // The design specifies no hover state. Both get one here, and they move
        // in opposite directions on purpose: dimming a near-black pill does
        // nothing a visitor can see, so the primary lifts towards its lighter
        // stop while the secondary settles the way a pale fill should.
        classic:
          "bg-linear-to-b from-ink-soft to-ink pl-3 pr-2.5 text-white hover:brightness-150 active:brightness-125",
        "classic-secondary":
          "bg-raised px-3 text-raised-foreground hover:brightness-[0.97] active:brightness-95",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        // Height comes from the content so the label can wrap without clipping.
        pill: "h-auto gap-2 rounded-full py-2 text-sm leading-[1.1] tracking-[-0.02em] [&_img]:shrink-0 [&_svg:not([class*='size-'])]:size-[18px]",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
