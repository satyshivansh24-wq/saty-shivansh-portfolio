import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md transition-colors duration-300">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8"
      >
        {/* Code-style logo mark */}
        <a
          href="#hero"
          className="inline-flex min-h-[44px] items-center font-mono text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent"
        >
          <span className="text-muted">{portfolioData.brand.codePrefix}</span>
          <span>{portfolioData.brand.codeName}</span>
        </a>

        {/* Right Nav + CTA + Theme Switch */}
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {portfolioData.navLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-xs font-medium text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="inline-flex min-h-[38px] items-center rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            Hire me
          </a>

          {/* Dark / Light Theme Toggle Switch */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-8 w-14 items-center rounded-full border border-line-strong bg-card p-1 transition-colors hover:border-accent"
          >
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 32 }}
              className={`flex h-6 w-6 items-center justify-center rounded-full bg-ink text-canvas ${
                theme === 'light' ? 'ml-auto' : ''
              }`}
            >
              {theme === 'dark' ? <Moon size={12} /> : <Sun size={12} />}
            </motion.span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink"
          >
            {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((p) => !p)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line bg-card md:hidden"
          >
            <ul className="flex flex-col px-5 py-4">
              {portfolioData.navLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center justify-between border-b border-line py-2.5 text-sm font-medium text-ink hover:text-accent"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-ink"
                >
                  Hire me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
