import type { Transition, Variants } from "motion/react";

/**
 * Shared motion tokens.
 *
 * Animation should feel like one system, not per-component improvisation, so
 * durations and easings live here and components compose them. Plain data — no
 * "use client" needed, importable from server components.
 */

/** Decelerating curve. The default for anything entering the viewport. */
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Symmetric curve, for state changes that both open and close. */
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

/**
 * Overshooting curve for playful pops — lands ~6% past rest, then settles.
 * Deterministic where a spring is not, so hand-set delays keep their meaning.
 * Transforms only: fed to `filter` the overshoot would compute a negative
 * blur, which is invalid CSS, so pop transitions pair this with `EASE_OUT`
 * on filter and opacity (see `SceneItem`).
 */
export const EASE_POP: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

export const DURATION = {
  fast: 0.2,
  base: 0.4,
  /**
   * Entrances. Longer than `base` because they carry a blur, and a blur that
   * resolves in 0.4s reads as a snap rather than as focus arriving.
   */
  reveal: 0.6,
  slow: 0.7,
} as const;

export const transitions = {
  fast: { duration: DURATION.fast, ease: EASE_OUT },
  base: { duration: DURATION.base, ease: EASE_OUT },
  reveal: { duration: DURATION.reveal, ease: EASE_OUT },
  slow: { duration: DURATION.slow, ease: EASE_OUT },
  pop: { duration: DURATION.base, ease: EASE_POP },
} satisfies Record<string, Transition>;

/** How far elements travel on entrance, in px. */
export const TRAVEL = 16;

/**
 * What a scale-only pop borrows its blur from: it travels nowhere, but landing
 * pin-sharp next to blurred reveals would read as a different system.
 */
export const POP_TRAVEL = 8;

/**
 * Entrance blur, derived from the travel rather than set alongside it.
 *
 * Tying the two together is what makes the entrance read as one movement: the
 * further something travels the softer it starts, and an element asking for a
 * pure fade (`distance={0}`) gets no blur to resolve either, which would
 * otherwise be the one part of the animation still visibly running after
 * everything else had settled.
 */
export const blurFor = (distance: number) =>
  `blur(${Math.min(distance / 2, 10)}px)`;

/**
 * Entrance variants used by `<Reveal>` and `<Stagger>`. Distance is a custom
 * param so a caller can pass 0 for a pure fade.
 *
 * These describe the two states and nothing else. The timing deliberately lives
 * on the components: a `transition` declared inside a variant beats the one
 * passed as a prop, which silently swallowed every `delay` a caller hand-set.
 * Opacity, position and blur then share one transition and land together rather
 * than finishing in sequence.
 */
export const revealVariants: Variants = {
  hidden: (distance: number = TRAVEL) => ({
    opacity: 0,
    y: distance,
    filter: blurFor(distance),
  }),
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    // Dropped once the entrance lands. A leftover `blur(0px)` renders
    // identically but is still a filter: it pins a stacking context and its
    // own compositor surface, and dozens of settled reveals were dragging one
    // each through every scroll frame after the animation was long over.
    transitionEnd: { filter: "none" },
  },
};

/** Where an illustration part starts relative to its rest position. */
export type Drift = {
  x?: number;
  y?: number;
  /** Degrees. An offset on top of any static tilt the part's wrapper holds. */
  rotate?: number;
  scale?: number;
};

/**
 * Direction-aware sibling of `revealVariants`, for illustration scenes whose
 * parts arrive from different sides, tilt as they land, or pop in place.
 * `revealVariants` keeps its numeric `custom` contract untouched — `Reveal`
 * and `Stagger` callers pass a plain distance and should go on doing so.
 *
 * The blur still derives from the real travel — the straight-line distance —
 * so a part drifting in diagonally softens exactly as far as it moves, and a
 * travelling-nowhere pop borrows `POP_TRAVEL` instead of landing pin-sharp.
 */
export const driftVariants: Variants = {
  hidden: ({ x = 0, y = 0, rotate = 0, scale = 1 }: Drift = {}) => ({
    opacity: 0,
    x,
    y,
    rotate,
    scale,
    filter: blurFor(Math.hypot(x, y) || (scale !== 1 ? POP_TRAVEL : 0)),
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    filter: "blur(0px)",
    // Same cleanup as `revealVariants`: see the note there.
    transitionEnd: { filter: "none" },
  },
};

/** Container variants — children inherit `hidden`/`visible` and fire in sequence. */
export const staggerVariants = (
  stagger = 0.08,
  delayChildren = 0,
): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Shared `whileInView` viewport config: fire once, slightly before fully visible. */
export const VIEWPORT = {
  once: true,
  amount: 0.3,
  margin: "0px 0px -10% 0px",
} as const;

/**
 * Physics for the footer's draggable objects.
 *
 * Springs rather than the curves above, and bouncier than anything else on the
 * page, because these are the one thing on the site you can pick up: a piece
 * that eases into place without overshooting reads as a picture that happened
 * to move, where one that overshoots and settles reads as an object with
 * weight. `toss` is the entrance, `grab` is the pick-up and put-down — snappier,
 * because it has to feel attached to the cursor rather than chased by it.
 */
export const springs = {
  toss: { type: "spring", stiffness: 300, damping: 15, mass: 0.9 },
  grab: { type: "spring", stiffness: 520, damping: 30, mass: 0.5 },
} satisfies Record<string, Transition>;

/**
 * How a flung piece settles: it keeps gliding after release and bounces off the
 * wall of the scene rather than stopping dead against it.
 *
 * `power` is well below motion's default — the play area is only a few hundred
 * pixels across, and a full-power fling crosses it faster than the eye follows,
 * so the throw reads as a teleport rather than as a throw.
 */
export const DRAG_SETTLE = {
  power: 0.3,
  timeConstant: 190,
  bounceStiffness: 380,
  bounceDamping: 26,
} as const;
