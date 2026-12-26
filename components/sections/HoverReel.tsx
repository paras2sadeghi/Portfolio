"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Proof in seconds: while a featured tile is hovered or focused, its poster
 * gives way to a quick reel of real screens from the product. The screens
 * load on the first hover only (about 50 KB a tile), and nothing runs on
 * touch screens or with reduced motion.
 */
export default function HoverReel({ frames, name }: { frames: string[]; name: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [ready, setReady] = useState(false);
  const [on, setOn] = useState(false);
  const [i, setI] = useState(0);

  useEffect(() => {
    const tile = ref.current?.closest("[data-sw-tile]");
    if (!tile || reduced || !window.matchMedia("(hover: hover)").matches) return;
    // Load the frames as the tile approaches the screen, so the first hover
    // is instant instead of waiting on the network.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(tile);
    const enter = () => {
      setArmed(true);
      setI(0);
      setOn(true);
    };
    const leave = () => setOn(false);
    tile.addEventListener("mouseenter", enter);
    tile.addEventListener("mouseleave", leave);
    tile.addEventListener("focusin", enter);
    tile.addEventListener("focusout", leave);
    return () => {
      io.disconnect();
      tile.removeEventListener("mouseenter", enter);
      tile.removeEventListener("mouseleave", leave);
      tile.removeEventListener("focusin", enter);
      tile.removeEventListener("focusout", leave);
    };
  }, [reduced]);

  useEffect(() => {
    if (!on || !ready) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % frames.length), 1000);
    return () => window.clearInterval(id);
  }, [on, ready, frames.length]);

  const show = on && ready;
  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-[1] bg-[#EEE8DF] transition-opacity duration-200 ease-out ${
        show ? "opacity-100" : "opacity-0"
      }`}
    >
      {armed &&
        frames.map((src, n) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            unoptimized
            loading="eager"
            onLoad={n === 0 ? () => setReady(true) : undefined}
            sizes="(max-width: 1024px) 92vw, 620px"
            className={`object-cover transition-opacity duration-500 ease-out ${
              n === i ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      <span className="absolute bottom-3 right-3 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-foreground/70 backdrop-blur">
        {name} · real screens
      </span>
    </div>
  );
}
