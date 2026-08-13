import Image from "next/image";

import { cn } from "@/lib/utils";

export type AvatarStackItem = {
  /** These are recognisable marks, so the group announces them by name. */
  name: string;
  src: string;
};

type AvatarStackProps = Omit<React.ComponentProps<"div">, "children"> & {
  items: AvatarStackItem[];
  /** Renders a trailing "+N" tile. Omit it and none is drawn. */
  overflow?: number;
};

/**
 * The tile is white in both themes on purpose: these are app icons, several of
 * them dark marks with no background of their own. Figma draws the shadow as a
 * `drop-shadow`, but the tile is a real box with a real edge, so a `shadow`
 * traces the same circle for less work — the same call the sketch button's
 * caption pill already makes.
 */
const TILE =
  "-ml-2 flex size-6 items-center justify-center rounded-full bg-white shadow-[0_0_3.5px_rgb(0_0_0/0.04)] first:ml-0";

/**
 * A row of small logo tiles, each overlapping the last by a third.
 *
 * Announced as a single image rather than as six, because six separate names
 * read as a list of unrelated things where the row means one thing.
 */
export function AvatarStack({
  className,
  items,
  overflow,
  ...props
}: AvatarStackProps) {
  const names = items.map((item) => item.name).join(", ");

  return (
    <div
      // One image rather than a list: six names read as six unrelated things,
      // where the row means one thing.
      role="img"
      aria-label={
        typeof overflow === "number" ? `${names}, and ${overflow} more` : names
      }
      className={cn("flex items-center", className)}
      {...props}
    >
      {items.map((item) => (
        <span key={item.src} className={TILE}>
          <Image
            src={item.src}
            alt=""
            width={12}
            height={12}
            className="size-3"
          />
        </span>
      ))}

      {typeof overflow === "number" ? (
        <span className={cn(TILE, "text-[#6b6b70] text-[9.12px]")}>
          +{overflow}
        </span>
      ) : null}
    </div>
  );
}
