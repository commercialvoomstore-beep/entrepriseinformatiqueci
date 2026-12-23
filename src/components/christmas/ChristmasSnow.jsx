'use client';

import React, { useEffect, useRef } from 'react';

export default function ChristmasSnow({ enabled = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes = [];
    let animationFrame = null;

    const layerCount = 3;

    function flakeCount() {
      const density = width < 640 ? 0.45 : width < 1024 ? 0.7 : 1;
      return Math.round(70 * density);
    }

    function createFlakes() {
      const total = flakeCount();
      flakes = [];
      for (let layer = 0; layer < layerCount; layer++) {
        const count = Math.round((total / layerCount));
        for (let i = 0; i < count; i++) {
          flakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 0.8 + layer * 1.1 + Math.random(),
            speed: 0.3 + layer * 0.5 + Math.random() * 0.4,
            drift: Math.random() * 1 - 0.5,
            opacity: 0.25 + layer * 0.18 + Math.random() * 0.15,
          });
        }
      }
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      createFlakes();
    }

    function drawStatic() {
      ctx.clearRect(0, 0, width, height);
      flakes.forEach((f) => {
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${f.opacity})`;
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      flakes.forEach((f) => {
        f.y += f.speed;
        f.x += Math.sin(f.y / 60) * f.drift * 0.5;
        if (f.y > height + 5) {
          f.y = -5;
          f.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${f.opacity})`;
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      });
      animationFrame = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);

    if (prefersReducedMotion) {
      drawStatic();
    } else {
      draw();
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
}
