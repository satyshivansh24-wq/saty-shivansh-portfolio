import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Full-section square pixel-starfield matching the 3D dither shader particles.
 * Fills the entire Hero backdrop seamlessly with gentle drift and mouse parallax.
 */
export default function HeroStarfield({ theme = 'dark' }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const STAR_COUNT = 110;
    const stars = Array.from({ length: STAR_COUNT }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      depth: 0.25 + Math.random() * 0.75,
      size: Math.random() > 0.78 ? 3 : 2,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00012 - Math.random() * 0.00022,
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.4,
      accent: i % 11 === 0,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const startTime = performance.now();

    const draw = (now) => {
      const t = (now - startTime) * 0.001;
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);
      const isLight = themeRef.current === 'light';

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!shouldReduceMotion) {
          s.x = (s.x + s.vx + 1) % 1;
          s.y = (s.y + s.vy + 1) % 1;
        }

        const twinkle = shouldReduceMotion
          ? 0.55
          : 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));

        const px = s.x * width + mouseX * s.depth;
        const py = s.y * height + mouseY * s.depth;

        if (s.accent) {
          ctx.fillStyle = `rgba(255, 77, 26, ${Math.min(1, twinkle * 0.9)})`;
        } else if (isLight) {
          ctx.fillStyle = `rgba(20, 20, 22, ${twinkle * 0.45})`;
        } else {
          ctx.fillStyle = `rgba(242, 241, 236, ${twinkle * 0.65})`;
        }

        ctx.fillRect(Math.round(px), Math.round(py), s.size, s.size);
      }

      if (!shouldReduceMotion) {
        animId = requestAnimationFrame(draw);
      }
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
