import { spring, SpringConfig, interpolate } from "remotion";

export const SPRING_SNAPPY: SpringConfig = {
  damping: 14,
  mass: 0.6,
  stiffness: 120,
  overshootClamping: false,
};

export const SPRING_SMOOTH: SpringConfig = {
  damping: 20,
  mass: 0.8,
  stiffness: 80,
  overshootClamping: false,
};

export const SPRING_BOUNCY: SpringConfig = {
  damping: 10,
  mass: 0.5,
  stiffness: 100,
  overshootClamping: false,
};

/** A spring that starts at 0 and settles at 1, clamped. */
export function entrance(frame: number, fps: number, delay = 0, config = SPRING_SNAPPY) {
  return spring({
    frame: frame - delay,
    fps,
    config,
    durationInFrames: 40,
  });
}

/** Fade from 0 → 1 over `duration` frames, starting at `delay` */
export function fadeIn(frame: number, delay = 0, duration = 20) {
  return interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** Slide Y from `from` px to 0 */
export function slideY(springVal: number, from = 60) {
  return interpolate(springVal, [0, 1], [from, 0]);
}

/** Slide X from `from` px to 0 */
export function slideX(springVal: number, from = 60) {
  return interpolate(springVal, [0, 1], [from, 0]);
}
