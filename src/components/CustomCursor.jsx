import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [label, setLabel] = useState('');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 420, damping: 30, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 420, damping: 30, mass: 0.35 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia('(pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }
    document.body.classList.add('custom-cursor-active');

    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onOver = (e) => {
      const labeled = e.target.closest('[data-cursor]');
      if (labeled) {
        setLabel(labeled.getAttribute('data-cursor') || '');
        setIsHovering(true);
        return;
      }
      const interactive = e.target.closest('a, button, [role="button"], input, textarea');
      setLabel('');
      setIsHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled, rawX, rawY, visible]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-[200] -translate-x-1/2 -translate-y-1/2"
    >
      {label ? (
        <span className="inline-block whitespace-nowrap rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-semibold tracking-widest text-accent-ink uppercase shadow-md">
          {label}
        </span>
      ) : (
        <motion.div
          animate={{
            width: isHovering ? 34 : 11,
            height: isHovering ? 34 : 11,
            opacity: isHovering ? 0.35 : 0.95,
          }}
          transition={{ duration: 0.15 }}
          className="rounded-full bg-accent"
        />
      )}
    </motion.div>
  );
}
