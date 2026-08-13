import { Scene, SceneItem } from "@/components/motion/scene";
import { cn } from "@/lib/utils";

/**
 * The frame every bento card's content hangs in: one `Scene` (one viewport
 * observer per card), the caption as its first beat, and the illustration
 * stage behind it.
 *
 * The stage is the card's coordinate plane. At `lg` it fills the card
 * (`inset-0`) and every part sits at its literal Figma position in `--u` card
 * units, with the card's own `overflow-hidden` producing the designed edge
 * bleed. Below `lg` the caption flows at fixed readable sizes instead of
 * scaling toward nothing, and the same stage — authored once — renders in a
 * cropped window under it: an aspect box showing the illustration region of
 * the card, shifted up by the region's top edge.
 */
type CardSceneProps = {
  caption: React.ReactNode;
  /** Caption width at `lg`, in `--u` units — differs per card. */
  captionClassName: string;
  /** The mobile crop's aspect ratio, `cardWidth / (330 - cropTop)`. */
  stageAspectClassName: string;
  /** The mobile crop's upward shift, `top-[calc(-cropTop*var(--u))]`. */
  stageShiftClassName: string;
  children: React.ReactNode;
};

export function CardScene({
  caption,
  captionClassName,
  stageAspectClassName,
  stageShiftClassName,
  children,
}: CardSceneProps) {
  return (
    <Scene className="relative lg:absolute lg:inset-0">
      <SceneItem
        className={cn(
          "relative p-6 lg:absolute lg:top-[calc(32*var(--u))] lg:left-[calc(32*var(--u))] lg:p-0",
          captionClassName,
        )}
      >
        {caption}
      </SceneItem>

      <div
        aria-hidden
        className={cn(
          "pointer-events-none relative overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto lg:overflow-visible",
          stageAspectClassName,
        )}
      >
        <div
          className={cn(
            "absolute inset-x-0 h-[calc(330*var(--u))] lg:top-0",
            stageShiftClassName,
          )}
        >
          {children}
        </div>
      </div>
    </Scene>
  );
}
