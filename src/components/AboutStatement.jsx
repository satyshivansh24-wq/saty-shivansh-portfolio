import React, { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { MOTION_EASE, VIEWPORT_ONCE } from '../constants/motion';
import AboutUniverseBg from './AboutUniverseBg';

/**
 * Open, Unboxed About Section:
 * Keeps the animated deep-space universe backdrop untouched and pairs it with
 * Michelangelo's David statue photo animated with smooth float & mouse parallax.
 */
export default function AboutStatement({ theme = 'dark' }) {
  const shouldReduceMotion = useReducedMotion();
  const { about, contact, hero } = portfolioData;
  const [finePointer, setFinePointer] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRot = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 90, damping: 20 });
  const parallaxY = useSpring(rawY, { stiffness: 90, damping: 20 });
  const parallaxRot = useSpring(rawRot, { stiffness: 90, damping: 20 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setFinePointer(false);
      return;
    }
    const mq = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [shouldReduceMotion]);

  const onSectionMove = (e) => {
    if (!finePointer || shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 20);
    rawY.set(ny * 14);
    rawRot.set(nx * 2.2);
  };

  const onSectionLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawRot.set(0);
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      onMouseMove={onSectionMove}
      onMouseLeave={onSectionLeave}
      className="relative overflow-hidden bg-canvas py-16 sm:py-24"
    >
      {/* Animated Universe Background (kept unchanged) */}
      <AboutUniverseBg theme={theme} />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Open Statue Photo with Smooth Float & Mouse Parallax Motion */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.75, ease: MOTION_EASE.snappy }}
            className="flex justify-center lg:col-span-5"
          >
            <motion.div
              style={
                finePointer && !shouldReduceMotion
                  ? { x: parallaxX, y: parallaxY, rotate: parallaxRot }
                  : undefined
              }
              className="relative w-full max-w-[340px] sm:max-w-[390px]"
            >
              {/* Soft Cosmic Rim Aura Behind Statue */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-10 top-10 bottom-12 rounded-full blur-3xl ${
                  theme === 'light' ? 'bg-accent/10' : 'bg-accent/15'
                }`}
              />

              <motion.img
                src="/images/about-david-clean.webp"
                alt="Classical Italian marble statue of David"
                width={665}
                height={840}
                loading="lazy"
                decoding="async"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -10, 0] }
                }
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`relative z-10 mx-auto h-auto max-h-[430px] w-auto object-contain sm:max-h-[480px] ${
                  theme === 'light'
                    ? 'drop-shadow-[0_16px_26px_rgba(20,20,22,0.16)]'
                    : 'drop-shadow-[0_24px_36px_rgba(0,0,0,0.55)]'
                }`}
              />
            </motion.div>
          </motion.div>

          {/* Right: Editorial Statement & Role Callout */}
          <div className="lg:col-span-7">
            <motion.h2
              id="about-heading"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, ease: MOTION_EASE.snappy }}
              className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              {about.title}
              <em className="font-serif text-[1.12em] font-normal italic">
                {about.titleItalic}
              </em>
            </motion.h2>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE.snappy }}
              className="mt-5 text-xl font-medium leading-[1.48] tracking-tight text-ink sm:text-2xl lg:text-[1.65rem]"
            >
              {about.lead} <span className="text-accent">{about.name}</span>
              {about.bodyStart}
              <span className="relative inline-block">
                <span>{about.highlightPhrase}</span>
                <motion.span
                  aria-hidden="true"
                  initial={shouldReduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.7,
                    delay: 0.28,
                    ease: MOTION_EASE.snappy,
                  }}
                  className="absolute right-0 -bottom-0.5 left-0 h-[2px] origin-left bg-accent"
                />
              </span>
            </motion.p>

            {/* Animated Seeking Role Banner */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, delay: 0.18, ease: MOTION_EASE.snappy }}
              className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-accent/35 bg-card/75 px-4 py-2.5 backdrop-blur-sm"
            >
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-accent" />
              <p className="font-serif text-lg italic text-ink sm:text-xl">
                {about.seekingRole}
              </p>
            </motion.div>

            {/* Action Row: wraps cleanly on small phones, stays single-line on 640px+ */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, delay: 0.24, ease: MOTION_EASE.snappy }}
              className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-line pt-6 sm:flex-nowrap"
            >
              <a
                href="#contact"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-4 py-2 font-mono text-xs font-semibold text-accent-ink transition-transform duration-150 hover:-translate-y-0.5"
              >
                <span>Start a conversation</span>
                <ArrowRight size={13} />
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-card/80 px-3.5 py-2 font-mono text-xs text-ink backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-card/80 px-3.5 py-2 font-mono text-xs text-ink backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href={hero.secondaryCta.href}
                download={hero.secondaryCta.downloadName}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-card/80 px-3.5 py-2 font-mono text-xs text-muted backdrop-blur-sm transition-colors hover:border-ink hover:text-ink"
              >
                <Download size={13} />
                <span>Resume PDF</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
