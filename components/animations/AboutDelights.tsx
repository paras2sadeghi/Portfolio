"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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

/** Soft, slanted rain streaks over the night umbrella photos. */
export function RainOverlay() {
  const reduced = useReducedMotion();
  const drops = useRef<{ x: number; y: number; len: number; speed: number; a: number }[]>([]);
  const ref = useCanvasLoop(
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (const d of drops.current) {
        d.y += d.speed;
        d.x -= d.speed * 0.18;
        if (d.y - d.len > h) {
          d.y = -d.len - Math.random() * h * 0.3;
          d.x = Math.random() * (w + 60);
        }
        ctx.strokeStyle = `rgba(255,255,255,${d.a})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.len * 0.18, d.y - d.len);
        ctx.stroke();
      }
    },
    (w, h) => {
      const n = Math.round((w * h) / 3200);
      drops.current = Array.from({ length: n }, () => ({
        x: Math.random() * (w + 60),
        y: Math.random() * h,
        len: 10 + Math.random() * 22,
        speed: 4 + Math.random() * 5,
        a: 0.08 + Math.random() * 0.22,
      }));
    },
    !reduced
  );
  if (reduced) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
    />
  );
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

/**
 * A word that lets a small glowing rabbit (from the Bluebell cover) hop
 * back along the line, leftwards so it never pushes past the page edge,
 * when hovered, focused or tapped.
 */
export function RabbitWord({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [run, setRun] = useState(0);
  const busy = useRef(false);
  const start = () => {
    if (reduced || busy.current) return;
    busy.current = true;
    setRun((r) => r + 1);
  };
  return (
    <span className="relative inline-block">
      <span
        tabIndex={0}
        onMouseEnter={start}
        onFocus={start}
        onClick={start}
        className="cursor-default underline decoration-[#2F7DE1]/60 decoration-dotted underline-offset-4 outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#8EC9FF]"
      >
        {children}
      </span>
      {run > 0 && (
        <span
          key={run}
          aria-hidden
          onAnimationEnd={(e) => {
            if (e.animationName === "rabbitRun") busy.current = false;
          }}
          className="pointer-events-none absolute bottom-[0.9em] left-0 block animate-[rabbitRun_2.2s_linear_forwards]"
        >
          <span className="block -scale-x-100 animate-[rabbitHop_0.44s_ease-in-out_5]">
            <Rabbit />
          </span>
        </span>
      )}
    </span>
  );
}

function Rabbit() {
  return (
    <svg
      width="36"
      height="31"
      viewBox="0 0 30 26"
      className="drop-shadow-[0_0_8px_rgba(47,125,225,0.55)]"
    >
      <g fill="#2F7DE1">
        <ellipse cx="13" cy="18" rx="9" ry="6.5" />
        <circle cx="21.5" cy="12.5" r="4.6" />
        <ellipse cx="20.5" cy="4.5" rx="1.6" ry="5" transform="rotate(-12 20.5 4.5)" />
        <ellipse cx="23.5" cy="4.8" rx="1.5" ry="4.6" transform="rotate(10 23.5 4.8)" />
        <circle cx="4.2" cy="16.5" r="2.4" />
      </g>
      <circle cx="23" cy="12" r="1" fill="#fff" />
    </svg>
  );
}
