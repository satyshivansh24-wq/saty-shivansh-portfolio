/**
 * Shared Motion Constants
 * Animate strictly transform, opacity, and filter.
 */

export const MOTION_EASE = {
  snappy: [0.22, 1, 0.36, 1],
  curtain: [0.77, 0, 0.175, 1],
  smooth: [0.4, 0, 0.2, 1],
};

export const MOTION_DURATION = {
  fast: 0.18,
  normal: 0.45,
  slow: 0.72,
  marquee: 26,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
};

export const REVEAL_UP = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.normal,
      delay,
      ease: MOTION_EASE.snappy,
    },
  }),
};
