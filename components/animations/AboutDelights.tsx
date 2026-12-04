"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Small, personal moments for the About page. Each one is decorative,
 * pauses when off screen, and is skipped entirely with reduced motion.
 */

/** Run a canvas draw loop only while the canvas is on screen. */
function useCanvasLoop(
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void,
  setup: (w: number, h: number) => void,
  enabled: boolean
) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !enabled) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let visible = false;
    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      setup(w, h);
    };
    const loop = (t: number) => {
      draw(ctx, w, h, t);
      raf = requestAnimationFrame(loop);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
    // draw/setup are stable closures over refs inside each component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  return ref;
}

/** Slowly drifting, twinkling stars for the night-blue Listen panel. */
export function StarField() {
  const reduced = useReducedMotion();
  const stars = useRef<{ x: number; y: number; r: number; tw: number; ph: number; vx: number; blue: boolean }[]>([]);
  const ref = useCanvasLoop(
    (ctx, w, h, t) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars.current) {
        s.x += s.vx;
        if (s.x > w + 4) s.x = -4;
        const a = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * s.tw + s.ph));
        ctx.fillStyle = s.blue ? `rgba(142,201,255,${a})` : `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    (w, h) => {
      const n = Math.round((w * h) / 5200);
      stars.current = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.12 ? 1.4 : 0.4 + Math.random() * 0.8,
        tw: 0.0008 + Math.random() * 0.0022,
        ph: Math.random() * Math.PI * 2,
        vx: 0.02 + Math.random() * 0.06,
        blue: Math.random() < 0.35,
      }));
    },
    !reduced
  );
  if (reduced) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
