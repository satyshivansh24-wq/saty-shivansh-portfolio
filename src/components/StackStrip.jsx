import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { MOTION_DURATION } from '../constants/motion';

/**
 * Code-editor styled tech stack strip modeled after reference `clients.ts` (00:05-00:08).
 */
export default function StackStrip() {
  const shouldReduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const { stackStrip } = portfolioData;

  return (
    <section aria-label="Core technology stack" className="bg-canvas py-6">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-xl border border-line bg-card">
          {/* File Tab Header */}
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-xs">
            <div className="flex items-center gap-2 text-ink">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>{stackStrip.fileName}</span>
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="text-muted transition-colors hover:text-ink"
            >
              {paused ? 'play' : 'pause'}
            </button>
          </div>

          {/* Code Strip Body */}
          <div className="space-y-3 px-4 py-5 font-mono text-xs sm:px-6">
            <p className="text-muted">
              <span className="mr-4 text-muted/60 select-none">01</span>
              {stackStrip.comment}
            </p>

            <div className="flex items-center gap-2.5 overflow-hidden sm:gap-4">
              <div className="shrink-0 whitespace-nowrap text-[11px] text-muted sm:text-xs">
                <span className="mr-2 text-muted/60 select-none sm:mr-4">02</span>
                <span className="text-accent">const</span>{' '}
                <span className="text-ink">stack</span> = [
              </div>

              <div className="relative flex-1 overflow-hidden">
                <motion.div
                  className="flex w-max items-center gap-8"
                  animate={
                    shouldReduceMotion || paused
                      ? undefined
                      : { x: ['0%', '-50%'] }
                  }
                  transition={{
                    duration: MOTION_DURATION.marquee,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  {[...stackStrip.items, ...stackStrip.items].map((tech, idx) => (
                    <span
                      key={`${tech}-${idx}`}
                      className="text-sm font-semibold tracking-tight text-ink/90 whitespace-nowrap"
                    >
                      {tech}
                    </span>
                  ))}
                </motion.div>
              </div>

              <div className="shrink-0 text-muted">];</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
