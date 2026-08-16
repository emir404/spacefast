"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  type Variants,
} from "motion/react";
import Image from "next/image";
import { type RefObject, useCallback, useRef, useState } from "react";

import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion";
import { Sketch, type SketchName } from "@/components/ui/sketch-button";
import { DRAG_SETTLE, springs, staggerVariants, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * The scene has its own coordinate space: the 784×276 box the design scatters
 * its ten objects across, starting 336px into the footer's content column.
 * Everything below is a percentage of that box, so the whole composition scales
 * as one thing and a piece can never drift out of the arrangement when the
 * viewport changes.
 *
 * `x`/`y` are the *centre* of each piece rather than its top-left corner, so a
 * piece is described by where it sits rather than by where its bounding box
 * starts. `w`/`h` come from Figma's axis-aligned bounds — every asset is
 * exported with its rotation already baked in, so nothing here is rotated at
 * rest and `spin` is free to describe the entrance alone.
 *
 * Everything the scene draws is sized against the scene, including the shadows
 * and the caption pills. That is what lets the whole thing shrink to a phone as
 * one drawing: the design's arrangement is tight to its own edges — the
 * "dashboard" pill clears the right-hand boundary by 1.4px — so anything given
 * a fixed pixel size instead would start pushing out of frame on the way down.
 */
type PieceBox = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Degrees the piece is spun through on its way in. */
  spin: number;
};

type Piece =
  | (PieceBox & {
      src: string;
      /** Draw the design's wide ambient shadow beneath this one. */
      glow?: boolean;
      /** Draw the tight contact shadow a solid object casts. */
      lift?: boolean;
    })
  | (PieceBox & { sketch: SketchName });

/**
 * Ordered left to right, each folder followed by the hand reaching for it, so
 * the entrance sweeps out of the headline rather than arriving all at once.
 */
const PIECES: readonly Piece[] = [
  {
    id: "pin",
    src: "/scene/pin.svg",
    glow: true,
    x: 7.612,
    y: 38.114,
    w: 14.247,
    h: 38.231,
    spin: -24,
  },
  {
    id: "hand-pink",
    src: "/scene/hand-pink.svg",
    x: 18.814,
    y: 76.263,
    w: 8.546,
    h: 24.275,
    spin: -30,
  },
  {
    id: "folder-pink",
    src: "/scene/folder-pink.png",
    lift: true,
    x: 24.668,
    y: 68.983,
    w: 11.837,
    h: 33.625,
    spin: 18,
  },
  {
    id: "people",
    src: "/scene/people.svg",
    glow: true,
    x: 32.675,
    y: 19.815,
    w: 15.349,
    h: 37.467,
    spin: 22,
  },
  {
    id: "globe",
    src: "/scene/globe.svg",
    glow: true,
    x: 46.817,
    y: 69.109,
    w: 12.257,
    h: 34.605,
    spin: -16,
  },
  {
    id: "branch",
    src: "/scene/branch.svg",
    glow: true,
    x: 55.934,
    y: 26.736,
    w: 11.356,
    h: 33.19,
    spin: 28,
  },
  {
    id: "folder-blue",
    src: "/scene/folder-blue.png",
    lift: true,
    x: 67.258,
    y: 75.83,
    w: 11.301,
    h: 32.102,
    spin: -20,
  },
  {
    id: "hand-blue",
    src: "/scene/hand.svg",
    x: 73.533,
    y: 86.046,
    w: 8.546,
    h: 24.275,
    spin: 32,
  },
  {
    id: "docs",
    sketch: "docs",
    x: 80.931,
    y: 28.62,
    w: 9.311,
    h: 23.188,
    spin: -14,
  },
  {
    id: "dashboard",
    sketch: "dashboard",
    x: 93.491,
    y: 30.793,
    w: 9.686,
    h: 23.188,
    spin: 16,
  },
];

/**
 * The entrance: each piece is tossed in, spinning, and lands with the overshoot
 * its spring gives it. Opacity is pulled out onto a short tween of its own —
 * a spring bouncy enough to sell the landing overshoots past 1 on the way, and
 * a piece that flashes brighter than it ends up looks like a rendering bug.
 */
const pieceVariants: Variants = {
  hidden: (spin: number) => ({ opacity: 0, scale: 0.3, rotate: spin }),
  visible: { opacity: 1, scale: 1, rotate: 0 },
};

/** Picked up: the piece swells under the cursor and follows it. */
const PICKED_UP = { scale: 1.12, transition: springs.grab };

/**
 * The design draws the line-art objects over a very wide, very faint shadow —
 * black at 12% under ~44px of blur, where the scene is 784px across. Applied
 * here rather than exported into the asset so it tracks the piece as it is
 * scaled and thrown around.
 *
 * In `cqw` rather than px, and that is not a detail: held at a fixed 44px while
 * the scene shrinks, ten of these overlap into a single grey rectangle behind
 * the whole arrangement instead of ten separate lifts.
 */
const AMBIENT = "drop-shadow-[0_0.25cqw_5.6cqw_rgb(0_0_0/0.12)]";

/**
 * The folders' own shadow — tight where the ambient one is wide, because a
 * solid object sitting on a surface casts a contact shadow rather than a haze.
 * Measured off the asset it replaces: black reaching 0.4 at the edge and gone
 * within 8px of a 279px-wide drawing, which is the 0.13/0.34cqw below.
 *
 * It is here rather than in the PNG for the reason the whole scene works this
 * way — a baked shadow needs an opaque background to sit on, and that white box
 * was visible against the page. Drawn in CSS it scales with the piece and the
 * asset gets to keep its transparency.
 */
const LIFT = "drop-shadow-[0_0.13cqw_0.34cqw_rgb(0_0_0/0.4)]";

/**
 * The footer's field of draggable objects.
 *
 * Ten props from the design, each of which can be picked up, thrown, and left
 * wherever it lands. They carry no meaning at all — which is what licenses the
 * `aria-hidden` below: announcing ten drawings, or putting ten tab stops in
 * front of the footer's real links, would cost a keyboard or screen-reader
 * visitor much more than a toy is worth to them. Nothing here is a control and
 * nothing here is information, so nothing is lost by skipping it.
 */
export function FooterScene({ className }: { className?: string }) {
  const scene = useRef<HTMLDivElement>(null);
  const [layers, setLayers] = useState<Record<string, number>>({});
  const nextLayer = useRef(PIECES.length);
  const shouldReduceMotion = useReducedMotionSafe();

  /** Whatever was touched last comes to the front, and stays there. */
  const lift = useCallback((id: string) => {
    nextLayer.current += 1;
    const layer = nextLayer.current;
    setLayers((current) => ({ ...current, [id]: layer }));
  }, []);

  return (
    <motion.div
      ref={scene}
      aria-hidden="true"
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT}
      variants={staggerVariants(0.055)}
      className={cn(
        "relative aspect-[784/276] w-full select-none @container",
        // The caption pills are drawn at 14px where the scene is 784px wide.
        // Tied to the container so they stay in proportion to the paper they
        // sit on, and capped there so they never grow past their drawn size.
        "[--sketch-caption:min(1.79cqw,14px)]",
        className,
      )}
    >
      {PIECES.map((piece, index) => (
        <ScenePiece
          key={piece.id}
          piece={piece}
          index={index}
          layer={layers[piece.id] ?? index}
          walls={scene}
          onGrab={lift}
          shouldReduceMotion={shouldReduceMotion}
        />
      ))}
    </motion.div>
  );
}

type ScenePieceProps = {
  piece: Piece;
  index: number;
  layer: number;
  walls: RefObject<HTMLDivElement | null>;
  onGrab: (id: string) => void;
  shouldReduceMotion: boolean;
};

/**
 * One object: where it sits, how it arrives, and how it behaves once picked up.
 *
 * Three nested elements because three things want the transform and none of
 * them can share it — the wrapper holds the piece's place in the arrangement,
 * the middle one is dragged, and the inner one bobs and banks. Collapsing any
 * two of them means the drag fighting the landing, or the bob fighting the
 * drag.
 */
function ScenePiece({
  piece,
  index,
  layer,
  walls,
  onGrab,
  shouldReduceMotion,
}: ScenePieceProps) {
  // Motion writes the drag offset into these, which is what makes the throw
  // legible below.
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  /**
   * The piece banks into the direction it is thrown, and comes level again as
   * it slows — the detail that separates a picture being repositioned from an
   * object being flung. Read off the horizontal speed only: adding the vertical
   * axis reads as a wobble rather than as momentum.
   */
  const bank = useTransform(useVelocity(x), [-1600, 1600], [-13, 13]);
  const tilt = useSpring(bank, { stiffness: 240, damping: 22, mass: 0.4 });

  return (
    <div
      className="absolute"
      style={{
        left: `${piece.x}%`,
        top: `${piece.y}%`,
        width: `${piece.w}%`,
        height: `${piece.h}%`,
        // The centring transform sits here rather than on the piece, whose own
        // transform belongs to the drag and nothing else.
        transform: "translate(-50%, -50%)",
        zIndex: layer,
      }}
    >
      <motion.div
        drag
        dragConstraints={walls}
        // Enough give to feel elastic at the walls without letting a piece
        // escape the arrangement.
        dragElastic={0.12}
        dragMomentum={!shouldReduceMotion}
        dragTransition={DRAG_SETTLE}
        onPointerDown={() => onGrab(piece.id)}
        style={{ x, y }}
        custom={piece.spin}
        variants={pieceVariants}
        transition={{ ...springs.toss, opacity: { duration: 0.25 } }}
        whileHover={{ scale: 1.06, transition: springs.grab }}
        whileTap={PICKED_UP}
        whileDrag={PICKED_UP}
        className="size-full cursor-grab active:cursor-grabbing"
      >
        {/* A slow bob, and the bank above. Period and travel come from the
            index so the ten of them never fall into step — and never disagree
            between the server render and the client, which a random would. */}
        <motion.div
          className="relative size-full"
          style={shouldReduceMotion ? undefined : { rotate: tilt }}
          animate={
            shouldReduceMotion ? undefined : { y: [0, -(3 + (index % 3)), 0] }
          }
          transition={{
            duration: 3.4 + (index % 4) * 0.6,
            delay: 0.7 + index * 0.13,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          {"sketch" in piece ? (
            <Sketch
              sketch={piece.sketch}
              caption={piece.sketch}
              className="size-full"
            />
          ) : (
            <Image
              src={piece.src}
              alt=""
              fill
              sizes="192px"
              // Otherwise the browser's native image drag hijacks the gesture
              // the moment you try to move a piece.
              draggable={false}
              className={cn(
                "object-contain",
                piece.glow && AMBIENT,
                piece.lift && LIFT,
              )}
            />
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
