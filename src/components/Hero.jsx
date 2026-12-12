import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { MOTION_DURATION, MOTION_EASE } from '../constants/motion';
import HeroStarfield from './HeroStarfield';

const DitheredStatue3D = lazy(() => import('./DitheredStatue3D'));

export default function Hero({ theme }) {
  const shouldReduceMotion = useReducedMotion();
  const { brand, hero } = portfolioData;
  const [istClock, setIstClock] = useState('18:21 GMT+5:30');
  const [statueIdx, setStatueIdx] = useState(0);

  useEffect(() => {
    const updateClock = () => {
      try {
        const t = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstClock(`${t} GMT+5:30`);
      } catch {
        setIstClock('GMT+5:30');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-canvas pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Full-Section Pixel-Dot Grid + Interactive Starfield Backdrop */}
      <div
        aria-hidden="true"
        className="studio-dot-grid pointer-events-none absolute inset-0 opacity-90"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 80% at 55% 45%, black 50%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 55% 45%, black 50%, transparent 100%)',
        }}
      />
      <HeroStarfield theme={theme} />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Editorial Typography & Status */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.normal, ease: MOTION_EASE.snappy }}
            className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>based in {brand.location},</span>
            <span className="font-semibold text-ink">{istClock}</span>
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.slow,
              delay: 0.08,
              ease: MOTION_EASE.snappy,
            }}
            className="mt-5 text-4xl font-semibold tracking-tight text-ink leading-[1.06] sm:text-5xl lg:text-[3.5rem]"
          >
            {hero.headlineParts.map((part, idx) =>
              part.italic ? (
                <em
                  key={idx}
                  className="font-serif text-[1.12em] font-normal italic text-ink"
                >
                  {part.text}
                </em>
              ) : (
                <span key={idx}>{part.text}</span>
              )
            )}
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.normal,
              delay: 0.16,
              ease: MOTION_EASE.snappy,
            }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]"
          >
            {hero.intro}
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.normal,
              delay: 0.24,
              ease: MOTION_EASE.snappy,
            }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href={hero.primaryCta.href}
              className="inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-ink transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
            >
              {hero.primaryCta.label}
            </a>

            <a
              href={hero.secondaryCta.href}
              download={hero.secondaryCta.downloadName}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line-strong bg-card/80 px-5 py-2.5 text-sm font-medium text-ink backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
            >
              <Download size={15} />
              <span>{hero.secondaryCta.label}</span>
            </a>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: MOTION_DURATION.normal, delay: 0.34 }}
            className="mt-10 border-t border-line pt-4"
          >
            <p className="flex items-center gap-2 text-xs font-medium text-ink">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              <span>{brand.availability}</span>
            </p>
          </motion.div>
        </div>

        {/* Right Column: Open, Unboxed 3D Marble Statue Floating Directly in Section */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: MOTION_DURATION.slow, ease: MOTION_EASE.snappy }}
          className="order-1 flex flex-col items-center lg:order-2 lg:col-span-5"
        >
          <div className="relative h-[300px] w-full max-w-[340px] sm:h-[400px] sm:max-w-[440px] lg:h-[480px] lg:max-w-[460px]">
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted">
                  loading 3d sculpture...
                </div>
              }
            >
              <DitheredStatue3D
                theme={theme}
                activeIndex={statueIdx}
                onSelectIndex={setStatueIdx}
                className="h-full w-full"
              />
            </Suspense>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
