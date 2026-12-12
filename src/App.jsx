import React, { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StackStrip from './components/StackStrip';
import WorkIDE from './components/WorkIDE';
import SkillsGrid from './components/SkillsGrid';
import ExperienceMatrix from './components/ExperienceMatrix';
import AboutStatement from './components/AboutStatement';
import ContactCLI from './components/ContactCLI';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [loading, setLoading] = useState(() => {
    if (typeof window !== 'undefined') {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Lenis smooth momentum scrolling (automatically bypassed under prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -64 });
      }
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', onAnchorClick);
      lenis.destroy();
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[250] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-mono focus:text-xs focus:font-semibold focus:text-accent-ink"
      >
        Skip to main content
      </a>

      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      <CustomCursor />

      <div className="min-h-screen bg-canvas text-ink">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content">
          <Hero theme={theme} />
          <StackStrip />
          <WorkIDE />
          <SkillsGrid theme={theme} />
          <ExperienceMatrix />
          <AboutStatement theme={theme} />
          <ContactCLI />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
