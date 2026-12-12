import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { MOTION_EASE, VIEWPORT_ONCE } from '../constants/motion';

const WEEKS = ['w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7', 'w8'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

// Realistic 5x8 internship delivery intensity matrix (0..4)
const HEATMAP_MATRIX = [
  [1, 2, 2, 3, 2, 3, 2, 3],
  [2, 2, 3, 4, 3, 2, 3, 3],
  [1, 3, 4, 3, 4, 3, 4, 2],
  [2, 3, 2, 3, 3, 4, 3, 4],
  [1, 2, 3, 2, 3, 2, 3, 3],
];

// Which weeks (0..7) belong to each phase (0..4)
const PHASE_WEEK_RANGES = [
  [0, 1], // 01 Research (w1-w2)
  [1, 2], // 02 Design (w2-w3)
  [2, 3, 4], // 03 Build (w3-w5)
  [4, 5, 6], // 04 SEO (w5-w7)
  [6, 7], // 05 Growth (w7-w8)
];

const SPRINT_BRACKETS = [
  { label: 'sprint 1/3 · audit', span: 'col-span-2', phaseMatch: [0, 1] },
  { label: 'sprint 2/3 · web build', span: 'col-span-3', phaseMatch: [2] },
  { label: 'sprint 3/3 · seo & growth', span: 'col-span-3', phaseMatch: [3, 4] },
];

/**
 * Experience Section with a premium 8-Week Sprint Delivery Heatmap
 * (Jun 2026 - Aug 2026 @ Inka Growth).
 */
export default function ExperienceMatrix() {
  const shouldReduceMotion = useReducedMotion();
  const { experience } = portfolioData;
  const [activePhase, setActivePhase] = useState(2); // 03 Build default
  const [hoveredCell, setHoveredCell] = useState(null);

  const activeWeeks = PHASE_WEEK_RANGES[activePhase] || [2, 3, 4];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-canvas py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Experience Details */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: MOTION_EASE.snappy }}
            className="lg:col-span-6"
          >
            <h2
              id="experience-heading"
              className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
            >
              {experience.title}
              <br />
              <em className="font-serif text-[1.1em] font-normal italic">
                {experience.titleSub}
              </em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              {experience.subtitle}
            </p>

            {/* Inka Growth Card */}
            <div className="mt-8 rounded-2xl border border-line bg-card p-6 transition-colors hover:border-line-strong">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs font-semibold text-accent">
                    {experience.company}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-ink">
                    {experience.role}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-3 py-1">
                    <Calendar size={12} className="text-accent" />
                    {experience.period}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-3 py-1">
                    <MapPin size={12} className="text-accent" />
                    {experience.location}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm leading-relaxed text-muted">
                {experience.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Premium 8-Week Delivery Heatmap & Sprint Visualizer */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE.snappy }}
            className="rounded-2xl border border-line bg-card p-5 sm:p-6 lg:col-span-6"
          >
            {/* Top Telemetry Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
              <div>
                <p className="font-mono text-[11px] text-muted">
                  JUN — AUG 2026 · DELIVERY CADENCE
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  {experience.phases[activePhase].label}
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3 py-1 font-mono text-[10px] text-ink">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                <span>
                  {hoveredCell
                    ? `${hoveredCell.wk.toUpperCase()} · ${hoveredCell.day} · SHIPPED`
                    : 'INTERNSHIP MATRIX'}
                </span>
              </div>
            </div>

            {/* Sprint Bracket Headers (modeled after reference 00:37-00:38) */}
            <div className="mt-5 grid grid-cols-8 gap-1.5 pl-8">
              {SPRINT_BRACKETS.map((bracket) => {
                const activeBracket = bracket.phaseMatch.includes(activePhase);
                return (
                  <div key={bracket.label} className={`${bracket.span} text-center`}>
                    <p
                      className={`truncate font-mono text-[9px] tracking-wider uppercase transition-colors ${
                        activeBracket ? 'font-semibold text-accent' : 'text-muted'
                      }`}
                    >
                      {bracket.label}
                    </p>
                    <div
                      className={`mt-1 h-1.5 border-x border-t transition-colors ${
                        activeBracket ? 'border-accent/70' : 'border-line-strong'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* 5x8 Precision Micro-Tile Heatmap */}
            <div className="mt-2 space-y-1.5">
              {DAYS.map((day, rIdx) => (
                <div key={day} className="flex items-center gap-2">
                  <span className="w-6 shrink-0 font-mono text-[10px] text-muted">
                    {day}
                  </span>

                  <div className="grid flex-1 grid-cols-8 gap-1.5">
                    {WEEKS.map((wk, cIdx) => {
                      const intensity = HEATMAP_MATRIX[rIdx][cIdx];
                      const inActivePhase = activeWeeks.includes(cIdx);
                      const isFocal = inActivePhase && intensity === 4;
                      const isHovered =
                        hoveredCell?.r === rIdx && hoveredCell?.c === cIdx;

                      let tileClasses =
                        'border-line bg-canvas/70 opacity-60 hover:opacity-100';
                      if (isFocal) {
                        tileClasses =
                          'border-accent bg-accent shadow-[0_0_14px_rgba(255,77,26,0.45)]';
                      } else if (inActivePhase) {
                        tileClasses =
                          intensity >= 3
                            ? 'border-ink/40 bg-ink/80'
                            : intensity === 2
                            ? 'border-line-strong bg-ink/40'
                            : 'border-line bg-ink/15';
                      } else if (intensity >= 3) {
                        tileClasses = 'border-line-strong bg-ink/25 opacity-75';
                      }

                      return (
                        <motion.button
                          key={`${wk}-${day}`}
                          type="button"
                          initial={
                            shouldReduceMotion ? false : { opacity: 0, scale: 0.75 }
                          }
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={VIEWPORT_ONCE}
                          transition={{
                            duration: 0.35,
                            delay: cIdx * 0.035 + rIdx * 0.02,
                            ease: MOTION_EASE.snappy,
                          }}
                          whileHover={
                            shouldReduceMotion ? undefined : { scale: 1.12 }
                          }
                          onMouseEnter={() =>
                            setHoveredCell({ r: rIdx, c: cIdx, wk, day })
                          }
                          onMouseLeave={() => setHoveredCell(null)}
                          onClick={() => {
                            const matchedPhase = PHASE_WEEK_RANGES.findIndex((rng) =>
                              rng.includes(cIdx)
                            );
                            if (matchedPhase !== -1) setActivePhase(matchedPhase);
                          }}
                          aria-label={`${wk} ${day}`}
                          className={`h-7 w-full rounded-md border transition-colors duration-200 sm:h-8 ${tileClasses} ${
                            isHovered ? 'ring-2 ring-accent ring-offset-1 ring-offset-card' : ''
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Week Axis + Heatmap Scale Legend */}
            <div className="mt-2.5 flex items-center justify-between pl-8 font-mono text-[10px] text-muted">
              <div className="grid flex-1 grid-cols-8 gap-1.5 text-center">
                {WEEKS.map((wk, cIdx) => (
                  <span
                    key={wk}
                    className={
                      activeWeeks.includes(cIdx)
                        ? 'font-semibold text-ink'
                        : 'text-muted/70'
                    }
                  >
                    {wk}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              {/* Phase Description */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={activePhase}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="max-w-sm text-xs leading-relaxed text-muted sm:text-sm"
                >
                  {experience.phases[activePhase].note}
                </motion.p>
              </AnimatePresence>

              {/* Scale Legend */}
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted">
                <span>Less</span>
                <span className="h-2.5 w-2.5 rounded-xs border border-line bg-canvas" />
                <span className="h-2.5 w-2.5 rounded-xs border border-line bg-ink/20" />
                <span className="h-2.5 w-2.5 rounded-xs border border-line-strong bg-ink/50" />
                <span className="h-2.5 w-2.5 rounded-xs border border-ink/40 bg-ink/80" />
                <span className="h-2.5 w-2.5 rounded-xs border border-accent bg-accent" />
                <span>More</span>
              </div>
            </div>

            {/* Interactive Phase Selector Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {experience.phases.map((phase, idx) => {
                const active = idx === activePhase;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => setActivePhase(idx)}
                    className={`relative rounded-full px-3 py-1.5 font-mono text-[11px] transition-colors ${
                      active
                        ? 'text-accent-ink'
                        : 'border border-line bg-canvas text-muted hover:text-ink'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="exp-phase-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-accent"
                      />
                    )}
                    <span className="relative z-10 font-medium">{phase.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
