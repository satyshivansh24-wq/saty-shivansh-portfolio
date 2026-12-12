import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

// Symmetrical 5-petal asterisk SVG aligned to exact center (50, 50)
// so it spins cleanly in place like a tire without baseline wobble.
function AsteriskStar({ delay = 0, reverse = false }) {
  const petalAngles = [0, 72, 144, 216, 288];

  return (
    <motion.span
      aria-hidden="true"
      initial={{ scale: 0.4, opacity: 0, color: '#8E8E98' }}
      animate={{
        scale: 1,
        opacity: 1,
        rotate: reverse ? -360 : 360,
        color: ['#8E8E98', '#FF4D1A', '#FF6A3D', '#FF4D1A'],
      }}
      transition={{
        scale: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: 0.4, delay },
        rotate: {
          duration: 2.2,
          repeat: Infinity,
          ease: 'linear',
        },
        color: {
          duration: 2.8,
          delay: 0.25 + delay,
          times: [0, 0.45, 0.75, 1],
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        },
      }}
      className="mx-[0.04em] inline-flex h-[0.68em] w-[0.68em] shrink-0 items-center justify-center align-middle will-change-transform"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full fill-current overflow-visible">
        <circle cx="50" cy="50" r="9.5" />
        {petalAngles.map((deg) => (
          <path
            key={deg}
            d="M44.5 47 L38.5 11 Q50 7.5 61.5 11 L55.5 47 Z"
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
      </svg>
    </motion.span>
  );
}

const PRELOADER_ROOT_VARIANTS = {
  visible: { opacity: 1 },
  exit: {
    opacity: 1,
    transition: {
      duration: 0.86,
    },
  },
};

const CONTENT_EXIT_VARIANTS = {
  visible: { opacity: 1, scale: 1, y: 0 },
  exit: {
    opacity: 0,
    scale: 0.94,
    y: -12,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  },
};

const TOP_CURTAIN_VARIANTS = {
  visible: { y: '0%' },
  exit: {
    y: '-100%',
    transition: { duration: 0.74, delay: 0.12, ease: [0.76, 0, 0.24, 1] },
  },
};

const BOTTOM_CURTAIN_VARIANTS = {
  visible: { y: '0%' },
  exit: {
    y: '100%',
    transition: { duration: 0.74, delay: 0.12, ease: [0.76, 0, 0.24, 1] },
  },
};

const SEAM_VARIANTS = {
  visible: { scaleX: 0, opacity: 0 },
  exit: {
    scaleX: [0, 1, 1],
    opacity: [0, 1, 0],
    transition: { duration: 0.55, times: [0, 0.35, 1], ease: [0.22, 1, 0.36, 1] },
  },
};

// Full-Screen Typographic Preloader with spinning orange 5-petal stars,
// longer readable duration (~3.65s), and a split-curtain reveal closing animation.
export default function Preloader({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const { brand } = portfolioData;
  const targetName = brand.codeName; // "saty"

  const [progress, setProgress] = useState(0);
  const [typedCount, setTypedCount] = useState(0);
  const [istTime, setIstTime] = useState('16:09 GMT+5:30');

  useEffect(() => {
    try {
      const now = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
      setIstTime(`${now} GMT+5:30`);
    } catch {
      setIstTime('GMT+5:30');
    }
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      onComplete?.();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 3200; // Stay visible longer so spinning stars & typing land smoothly
    let rafId = 0;
    let doneTimer = 0;

    const tick = (now) => {
      const raw = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - raw, 1.75);
      const pct = Math.min(100, Math.round(eased * 100));

      setProgress(pct);

      const typeRatio = Math.max(0, Math.min(1, (raw - 0.16) / 0.62));
      setTypedCount(Math.round(typeRatio * targetName.length));

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        doneTimer = window.setTimeout(() => {
          onComplete?.();
        }, 450);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [shouldReduceMotion, targetName.length, onComplete]);

  const typedPart = targetName.slice(0, typedCount);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${progress}%`}
      variants={PRELOADER_ROOT_VARIANTS}
      initial="visible"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[190] overflow-hidden text-ink"
    >
      {/* Split Curtain Backdrop Panels */}
      <motion.div
        aria-hidden="true"
        variants={TOP_CURTAIN_VARIANTS}
        className="pointer-events-none absolute top-0 right-0 left-0 h-1/2 bg-canvas"
      />
      <motion.div
        aria-hidden="true"
        variants={BOTTOM_CURTAIN_VARIANTS}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-1/2 bg-canvas"
      />

      {/* Orange Accent Seam Line Firing Across Center Before Curtain Split */}
      <motion.div
        aria-hidden="true"
        variants={SEAM_VARIANTS}
        className="pointer-events-none absolute top-1/2 right-0 left-0 z-20 h-[2px] -translate-y-1/2 origin-center bg-accent"
      />

      {/* Foreground Content Layer */}
      <motion.div
        variants={CONTENT_EXIT_VARIANTS}
        className="relative z-10 flex h-full w-full flex-col justify-between px-6 py-8 sm:px-12 sm:py-10"
      >
        {/* Top Spacer to keep wordmark centered */}
        <div aria-hidden="true" className="h-4" />

        {/* Center Wordmark with 2 Rotating Orange 5-Petal Stars */}
        <div className="mx-auto flex w-full max-w-6xl items-center justify-center select-none">
          <div className="inline-flex items-center font-mono text-[clamp(2rem,9.5vw,6.75rem)] leading-none font-medium tracking-tight">
            <span className="text-muted/75">/</span>
            <AsteriskStar delay={0} />
            <span className="text-muted/75">s</span>
            <AsteriskStar delay={0.14} reverse />
            <span className="text-muted/75">/</span>
            <span className="text-ink">{typedPart}</span>
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-[0.95em] w-[3px] animate-pulse bg-ink sm:w-[4px]"
            />
          </div>
        </div>

        {/* Bottom Progress Readout & Full-Width Track */}
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] sm:text-xs">
            <span className="text-muted">
              // loading <span className="text-ink">{progress}%</span>
            </span>
            <span className="text-muted">
              {brand.location} {istTime}
            </span>
          </div>

          <div className="h-[2px] w-full overflow-hidden bg-line">
            <div
              className="h-full origin-left bg-ink will-change-transform"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
