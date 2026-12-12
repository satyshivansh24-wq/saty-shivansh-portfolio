import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { MOTION_EASE, VIEWPORT_ONCE } from '../constants/motion';

/**
 * Individual full-width project showcase section with staggered text entrance
 * and a 3D perspective mouse-tilting preview frame.
 */
function ProjectFeatureSection({ project, index, total, shouldReduceMotion }) {
  const previewRef = useRef(null);
  const rotX = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });
  const rotY = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, rgba(255, 77, 26, 0.14), transparent 70%)`;

  const onMouseMove = (e) => {
    if (shouldReduceMotion || !previewRef.current) return;
    const rect = previewRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    glareX.set(px * 100);
    glareY.set(py * 100);
    rotX.set((0.5 - py) * 7);
    rotY.set((px - 0.5) * 7);
  };

  const onMouseLeave = () => {
    rotX.set(0);
    rotY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const isReversed = index % 2 === 1;
  const stackTags = project.stack.split(',').map((s) => s.trim());

  return (
    <motion.article
      id={`project-${project.id}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: MOTION_EASE.snappy }}
      className={`relative border-t border-line py-10 sm:py-12 ${
        index === total - 1 ? 'pb-4 sm:pb-6' : ''
      }`}
    >
      {/* Animated Accent Hairline Sweep on Enter */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.85, ease: MOTION_EASE.snappy }}
        className="absolute top-0 left-0 h-[2px] w-28 origin-left bg-accent"
      />

      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Details Column */}
        <div
          className={`flex flex-col items-start lg:col-span-6 ${
            isReversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          {/* Project Index */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.08, ease: MOTION_EASE.snappy }}
            className="font-mono text-xs font-semibold text-accent"
          >
            {project.index} / {String(total).padStart(2, '0')}
          </motion.div>

          {/* Project Title First */}
          <motion.h3
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.14, ease: MOTION_EASE.snappy }}
            className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-3xl lg:text-4xl"
          >
            {project.title}
          </motion.h3>

          {/* Highlight Metric Pill */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.2, ease: MOTION_EASE.snappy }}
            className="mt-3 flex flex-wrap items-center gap-2.5"
          >
            <span className="rounded-full border border-accent/35 bg-accent/10 px-3 py-0.5 font-mono text-[11px] font-medium text-accent">
              {project.metric}
            </span>
          </motion.div>

          {/* Resume Bullet Details */}
          <motion.ul
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.26, ease: MOTION_EASE.snappy }}
            className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base"
          >
            {project.bullets.map((bullet, bIdx) => (
              <li key={bIdx} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{bullet}</span>
              </li>
            ))}
          </motion.ul>

          {/* Tech Stack Tags */}
          <motion.ul
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.32, ease: MOTION_EASE.snappy }}
            className="mt-5 flex flex-wrap gap-2"
            aria-label="Technologies used"
          >
            {stackTags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line bg-card px-3 py-1 font-mono text-[11px] text-ink"
              >
                {tag}
              </li>
            ))}
          </motion.ul>

          {/* Action Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.38, ease: MOTION_EASE.snappy }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-accent px-5 py-2 font-mono text-xs font-semibold text-accent-ink transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Live demo</span>
              <ArrowUpRight size={14} />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="CODE"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-line-strong bg-card px-5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <Github size={14} />
              <span>GitHub</span>
            </a>
          </motion.div>
        </div>

        {/* Interactive 3D Tilting Preview Frame */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.75, delay: 0.14, ease: MOTION_EASE.snappy }}
          style={{ perspective: 1100 }}
          className={`lg:col-span-6 ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <motion.div
            ref={previewRef}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            data-cursor="VIEW"
            style={
              shouldReduceMotion
                ? undefined
                : {
                    rotateX: rotX,
                    rotateY: rotY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="group relative overflow-hidden rounded-2xl border border-line bg-card p-3 transition-colors duration-300 hover:border-accent/60 sm:p-4"
          >
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                style={{ background: spotlight }}
                className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            )}

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-canvas">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={800}
                height={500}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="halftone-overlay pointer-events-none absolute inset-0 opacity-35"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.article>
  );
}

/**
 * Selected Work Section:
 * Each project renders in its own clean full-width showcase block with soft
 * staggered entrance animations and interactive 3D preview cards as you scroll down.
 */
export default function WorkIDE() {
  const shouldReduceMotion = useReducedMotion();
  const { work } = portfolioData;
  const items = work.items;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="bg-canvas pt-12 pb-4 sm:pt-16 sm:pb-6"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Header + Sleek Single-Row Project Index */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: MOTION_EASE.snappy }}
          className="flex flex-col justify-between gap-5 pb-8 md:flex-row md:items-end"
        >
          <div className="shrink-0">
            <h2
              id="work-heading"
              className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl"
            >
              {work.title}
              <em className="font-serif text-[1.12em] font-normal italic">
                {work.titleItalic}
              </em>
            </h2>
          </div>

          <nav
            aria-label="Quick project links"
            className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-line bg-card p-1"
          >
            {items.map((item) => {
              const shortLabel =
                item.id === 'analytics-dashboard'
                  ? 'Analytics'
                  : item.id === 'ai-chat-assistant'
                  ? 'AI Chat'
                  : item.id === 'ecommerce-storefront'
                  ? 'Storefront'
                  : item.id === 'portfolio-website'
                  ? 'Portfolio'
                  : 'LocalConnect';

              return (
                <a
                  key={item.id}
                  href={`#project-${item.id}`}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:bg-panel hover:text-ink"
                >
                  <span className="text-accent">{item.index}</span>
                  <span>{shortLabel}</span>
                </a>
              );
            })}
          </nav>
        </motion.div>

        {/* Five Dedicated Animated Project Sections */}
        <div>
          {items.map((project, index) => (
            <ProjectFeatureSection
              key={project.id}
              project={project}
              index={index}
              total={items.length}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
