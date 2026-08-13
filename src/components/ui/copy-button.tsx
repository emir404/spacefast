"use client";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

type CopyButtonProps = React.ComponentProps<typeof Button> & {
  /** The text written to the clipboard. */
  value: string;
  /** Toast shown once it lands. */
  message?: string;
};

/**
 * A button that copies a string and says so.
 *
 * The clipboard is the only thing on the hero that needs a browser, so this is
 * where the client boundary is drawn — nothing else in the section crosses it.
 * The label and icon come in as children from the server parent, so they never
 * enter the client bundle as code.
 */
export function CopyButton({
  value,
  message = "Copied.",
  children,
  ...props
}: CopyButtonProps) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(message);
    } catch {
      // The clipboard is undefined outside a secure context and can be denied
      // outright. Say so rather than appearing to have worked.
      toast.error("Couldn't copy. Select the text and copy it manually.");
    }
  }

  return (
    <Button type="button" onClick={copy} {...props}>
      {children}
    </Button>
  );
}
