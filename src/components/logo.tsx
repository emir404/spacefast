import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type LogoProps = Omit<
  React.ComponentProps<typeof Link>,
  "href" | "children"
> & {
  /** Defaults to the homepage — the only place the mark links in the design. */
  href?: React.ComponentProps<typeof Link>["href"];
};

/**
 * The Spacefast wordmark.
 *
 * The -1° tilt is part of the mark, not a decoration on top of it: the design
 * rotates the wordmark inside an upright frame, so the rotation lives on the
 * link and the surrounding layout stays square. Width is on the link and the
 * image fills it, which makes `<Logo className="w-32" />` do the obvious thing.
 *
 * Next serves `.svg` sources unoptimized automatically, so no image config is
 * needed for this to render byte-for-byte what the designer exported.
 */
export function Logo({ className, href = "/", ...props }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex w-38 -rotate-1 items-start transition-opacity hover:opacity-80",
        className,
      )}
      {...props}
    >
      <Image
        src="/brand/spacefast-wordmark.svg"
        alt="Spacefast"
        width={152}
        height={29}
        priority
        className="h-auto w-full"
      />
    </Link>
  );
}
