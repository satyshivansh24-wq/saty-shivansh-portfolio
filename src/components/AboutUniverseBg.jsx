import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Full-section Animated Universe Canvas (deep-space starfield, rotating spiral
 * galaxy arm, and subtle cosmic nebula glow) with radial edge fade.
 */
export default function AboutUniverseBg({ theme = 'dark' }) {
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
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;

    // Deep-space twinkling stars
    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.5,
      depth: 0.2 + Math.random() * 0.8,
      speed: 0.6 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() > 0.84,
    }));

    // Spiral galaxy dust particles centered behind the left statue column
    const galaxyParticles = Array.from({ length: 160 }, (_, i) => {
      const arm = i % 3;
      const dist = Math.pow(Math.random(), 0.72); // denser near core
      const angle = dist * 4.4 + (arm * Math.PI * 2) / 3 + (Math.random() - 0.5) * 0.55;
      return {
        dist,
        angle,
        size: 0.8 + Math.random() * 1.6,
        alpha: 0.18 + (1 - dist) * 0.65,
        accent: Math.random() > 0.75,
      };
    });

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
      tx = ((e.clientX - rect.left) / rect.width - 0.5) * 26;
      ty = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const start = performance.now();

    const draw = (now) => {
      const t = (now - start) * 0.001;
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;

      ctx.clearRect(0, 0, width, height);
      const isLight = themeRef.current === 'light';

      // Galaxy center positioned naturally behind the statue column
      const gx = width >= 1024 ? width * 0.28 + mx * 0.5 : width * 0.5 + mx * 0.5;
      const gy = width >= 1024 ? height * 0.5 + my * 0.5 : height * 0.28 + my * 0.5;
      const maxRadius = Math.min(width, height) * 0.52;

      // Soft cosmic nebula radial glow
      const neb = ctx.createRadialGradient(gx, gy, 10, gx, gy, maxRadius);
      if (isLight) {
        neb.addColorStop(0, 'rgba(255, 77, 26, 0.12)');
        neb.addColorStop(0.45, 'rgba(20, 20, 22, 0.06)');
        neb.addColorStop(1, 'rgba(230, 229, 224, 0)');
      } else {
        neb.addColorStop(0, 'rgba(255, 77, 26, 0.18)');
        neb.addColorStop(0.42, 'rgba(130, 120, 160, 0.08)');
        neb.addColorStop(1, 'rgba(12, 12, 14, 0)');
      }
      ctx.fillStyle = neb;
      ctx.fillRect(0, 0, width, height);

      // Rotating spiral galaxy arms behind the statue
      const spin = shouldReduceMotion ? 0 : t * 0.07;
      for (let i = 0; i < galaxyParticles.length; i++) {
        const p = galaxyParticles[i];
        const a = p.angle + spin;
        const r = p.dist * maxRadius;
        const px = gx + Math.cos(a) * r;
        const py = gy + Math.sin(a) * r * 0.62; // tilted elliptical galaxy plane

        if (p.accent) {
          ctx.fillStyle = `rgba(255, 77, 26, ${p.alpha * 0.85})`;
        } else if (isLight) {
          ctx.fillStyle = `rgba(20, 20, 22, ${p.alpha * 0.45})`;
        } else {
          ctx.fillStyle = `rgba(242, 241, 236, ${p.alpha * 0.78})`;
        }

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Deep-space twinkling stars across entire About section
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = shouldReduceMotion
          ? 0.55
          : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));

        const sx = s.x * width + mx * s.depth;
        const sy = s.y * height + my * s.depth;

        if (s.warm) {
          ctx.fillStyle = `rgba(255, 77, 26, ${twinkle * 0.8})`;
        } else if (isLight) {
          ctx.fillStyle = `rgba(20, 20, 22, ${twinkle * 0.45})`;
        } else {
          ctx.fillStyle = `rgba(242, 241, 236, ${twinkle * 0.85})`;
        }

        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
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
      style={{
        maskImage:
          'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)',
      }}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
