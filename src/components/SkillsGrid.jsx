import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { MOTION_EASE, VIEWPORT_ONCE } from '../constants/motion';

function BlueprintCell({ card, index, total, theme, shouldReduceMotion }) {
  const cellRef = useRef(null);
  const [pointer, setPointer] = useState(null);

  const onMouseMove = (e) => {
    if (!cellRef.current) return;
    const rect = cellRef.current.getBoundingClientRect();
    setPointer({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  return (
    <motion.article
      ref={cellRef}
      layout={!shouldReduceMotion}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.55,
        delay: index * 0.07,
        ease: MOTION_EASE.snappy,
      }}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setPointer(null)}
      className="group relative flex flex-col justify-between overflow-hidden bg-card p-6 transition-colors duration-300 hover:bg-panel/45"
    >
      {/* Live Architectural Crosshair Lines on Hover */}
      {pointer && !shouldReduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          <div
            className="absolute inset-y-0 w-px bg-line-strong/70"
            style={{ left: `${pointer.x}px` }}
          />
          <div
            className="absolute inset-x-0 h-px bg-line-strong/70"
            style={{ top: `${pointer.y}px` }}
          />
          <div
            className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent"
            style={{ left: `${pointer.x}px`, top: `${pointer.y}px` }}
          />
        </div>
      )}

      {/* Top Hover Telemetry Row */}
      <div className="relative z-20 flex h-5 items-center justify-between font-mono text-[11px] text-muted">
        <span
          className={`transition-opacity duration-200 ${
            pointer ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {card.hoverNote}
        </span>
        <span
          className={`transition-opacity duration-200 ${
            pointer ? 'opacity-100 text-ink' : 'opacity-0'
          }`}
        >
          {pointer ? `x ${pointer.x} · y ${pointer.y}` : ''}
        </span>
      </div>

      {/* Classical Blueprint Engraving Stage */}
      <div className="relative z-20 my-4 flex h-44 items-center justify-center sm:h-48">
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, -4, 0] }
          }
          transition={{
            duration: 4.8 + index * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative flex h-full w-full items-center justify-center"
        >
          <img
            src={card.image}
            alt={`${card.title} architectural blueprint illustration`}
            width={600}
            height={450}
            loading="lazy"
            decoding="async"
            className={`max-h-full w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
              theme === 'light' ? 'invert opacity-85' : 'opacity-90'
            }`}
          />

          {/* Signature Pulsing Orange Focal Dot */}
          <span
            aria-hidden="true"
            style={{ top: card.dotPos.top, left: card.dotPos.left }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <span className="block h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_rgba(255,77,26,0.75)]" />
            {!shouldReduceMotion && (
              <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
            )}
          </span>
        </motion.div>
      </div>

      {/* Figure Label */}
      <p className="relative z-20 font-mono text-[11px] text-muted">
        {card.fig}
      </p>

      {/* Bottom Details */}
      <div className="relative z-20 mt-4 border-t border-line pt-4">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="font-semibold text-muted transition-colors group-hover:text-accent">
            {card.numeral}
          </span>
          <span className="text-muted">{card.tag}</span>
        </div>

        <h3 className="mt-2.5 flex items-center gap-2 text-lg font-semibold tracking-tight text-ink">
          <span>{card.title}</span>
          <ArrowRight
            size={15}
            className="text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
          />
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {card.summary}
        </p>
      </div>

      {/* Clean bottom corner border adjustment when total <= 6 */}
      <span className="sr-only">Skill area {index + 1} of {total}</span>
    </motion.article>
  );
}

export default function SkillsGrid({ theme = 'dark' }) {
  const shouldReduceMotion = useReducedMotion();
  const { skills } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('all');

  const toggleCategory = (catId) => {
    setSelectedCategory((prev) => (prev === catId ? 'all' : catId));
  };

  const visibleCards =
    selectedCategory === 'all'
      ? skills.cards
      : skills.cards.filter((c) => c.category === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-canvas py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Header Row */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: MOTION_EASE.snappy }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <h2
              id="skills-heading"
              className="text-3xl font-semibold tracking-tight text-ink leading-[1.08] sm:text-5xl"
            >
              {skills.titleLine1}
              <br />
              <em className="font-serif text-[1.12em] font-normal italic">
                {skills.titleLine2}
              </em>
            </h2>
          </div>
        </motion.div>

        {/* Connected 4-Column Architectural Category Strip */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {skills.categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => toggleCategory(cat.id)}
                className={`group flex min-h-[48px] items-center justify-between px-4 py-3 text-left transition-colors ${
                  active
                    ? 'bg-panel text-ink'
                    : 'bg-card text-ink hover:bg-panel/60'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium sm:text-sm">
                  <span>{cat.label}</span>
                  <ArrowRight
                    size={13}
                    className={`transition-transform duration-200 ${
                      active
                        ? 'translate-x-0.5 text-accent'
                        : 'text-muted group-hover:translate-x-0.5'
                    }`}
                  />
                </span>
                <span
                  className={`font-mono text-[11px] ${
                    active ? 'font-semibold text-accent' : 'text-muted'
                  }`}
                >
                  {cat.meta}
                </span>
              </button>
            );
          })}
        </div>

        {/* Connected Museum Blueprint Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className={`mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line ${
            visibleCards.length === 1
              ? 'grid-cols-1'
              : visibleCards.length === 3
              ? 'grid-cols-1 md:grid-cols-3'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCards.map((card, idx) => (
              <BlueprintCell
                key={card.id}
                card={card}
                index={idx}
                total={visibleCards.length}
                theme={theme}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
