"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/ui/Arrow";

export interface StripCard {
  slug: string;
  name: string;
  category: string;
  href: string;
  poster: string;
}

const CARD_WIDTH = 300;
const GAP = 14;
const STEP = CARD_WIDTH + GAP;
// One full cycle (every card passing once) takes about 70 seconds.
const CYCLE_SECONDS = 70;
// After a touch, wheel or arrow press, wait this long before moving again.
const RESUME_AFTER_MS = 2500;

const unoptimized = process.env.NODE_ENV !== "production";

/**
 * "More to explore": every project as a poster card in a slow, endlessly
 * looping strip.
 *
 * It is a real horizontal scroll container, not an animation of a picture:
 * touch and trackpad users can swipe through it, the arrows step one card,
 * and every card is a link. Auto-movement advances scrollLeft a little each
 * frame and wraps at the seam between two identical copies of the list, so
 * the loop never visibly jumps. It pauses on hover, keyboard focus and
 * while the user is scrolling it, and it does not move at all for people
 * who prefer reduced motion.
 *
 * The arrows switch it to a finite list: the loop stops, the duplicate copy
 * goes away, and the strip has a real start and end (the arrows dim there).
 */
export default function ProjectStrip({ cards }: { cards: StripCard[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);
  const focused = useRef(false);
  const heldUntil = useRef(0);
  const [manual, setManual] = useState(false);
  const manualRef = useRef(false);
  const pendingStep = useRef<{ from: number; dir: 1 | -1 } | null>(null);
  const [edges, setEdges] = useState({ start: false, end: false });

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || !manualRef.current) return;
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 2,
    });
  }, []);

  const hold = useCallback(() => {
    heldUntil.current = performance.now() + RESUME_AFTER_MS;
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cycle = cards.length * STEP;
    const speed = cycle / CYCLE_SECONDS; // px per second
    let pos = el.scrollLeft;
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;

      if (manualRef.current) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const userScrolling = now < heldUntil.current;
      if (userScrolling || hovering.current || focused.current) {
        // Follow wherever the user (or the arrows) put the strip. The
        // browser's own scroll position is only read here: on scaled
        // displays it snaps writes to the device pixel grid, and reading
        // it back every frame would swallow most of the slow auto-motion.
        pos = el.scrollLeft;
      } else {
        pos += speed * dt;
        // Keep the position inside the first copy so it loops forever.
        if (pos >= cycle) pos -= cycle;
        if (pos < 0) pos += cycle;
        el.scrollLeft = pos;
      }

      // A manual scroll past either end wraps too.
      if (el.scrollLeft >= cycle) el.scrollLeft -= cycle;

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [cards.length]);

  // After switching to the finite list, carry the position over (folded
  // into the single copy and clamped to its end), then take the step.
  useLayoutEffect(() => {
    const el = scrollerRef.current;
    const step = pendingStep.current;
    if (!manual || !el || !step) return;
    pendingStep.current = null;
    el.scrollLeft = Math.min(step.from, el.scrollWidth - el.clientWidth);
    el.scrollBy({ left: step.dir * STEP, behavior: "smooth" });
    updateEdges();
  }, [manual, updateEdges]);

  const stepBy = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    hold();
    if (!manualRef.current) {
      manualRef.current = true;
      pendingStep.current = { from: el.scrollLeft % (cards.length * STEP), dir: direction };
      setManual(true);
      return;
    }
    el.scrollBy({ left: direction * STEP, behavior: "smooth" });
  };

  return (
    // A pale warm band, the tone of the stone in the posters, edge to edge.
    // Same 80 / 112px gap as between every other home section.
    <div className="mt-20 bg-[#F7F3EE] py-20 md:mt-28 md:py-28">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6 md:px-10">
        <div>
          <h3 className="font-serif text-3xl font-normal tracking-[-0.01em] md:text-[2.5rem]">
            More to explore
          </h3>
          <p className="mt-2 text-sm text-muted">
            An ever-moving collection of things I’ve made.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-foreground"
          >
            All projects <Arrow className="h-3 w-3" />
          </Link>
          {/* Phones swipe the strip, so the step buttons start at tablet size. */}
          <div className="hidden gap-1 sm:flex">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous projects"
              disabled={manual && edges.start}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground/70 transition-[color,background-color,opacity] hover:bg-foreground/5 hover:text-foreground disabled:pointer-events-none disabled:opacity-25"
            >
              <Arrow direction="left" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next projects"
              disabled={manual && edges.end}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground/70 transition-[color,background-color,opacity] hover:bg-foreground/5 hover:text-foreground disabled:pointer-events-none disabled:opacity-25"
            >
              <Arrow direction="right" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        role="region"
        aria-label="More projects"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") hovering.current = true;
        }}
        onPointerLeave={() => {
          hovering.current = false;
        }}
        onFocus={() => {
          focused.current = true;
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            focused.current = false;
          }
        }}
        onTouchStart={hold}
        onTouchMove={hold}
        onWheel={hold}
        onKeyDown={hold}
        onScroll={updateEdges}
        className="mt-6 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex w-max" style={{ gap: GAP }}>
          {(manual ? [0] : [0, 1]).map((copy) =>
            cards.map((card) => (
              <li
                key={`${copy}-${card.slug}`}
                aria-hidden={copy === 1 ? true : undefined}
                className="shrink-0"
                style={{ width: CARD_WIDTH }}
              >
                <Link
                  href={card.href}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="group block"
                >
                  <div className="relative aspect-[300/190] overflow-hidden bg-foreground/[0.04]">
                    <Image
                      src={card.poster}
                      alt={copy === 1 ? "" : `${card.name} poster`}
                      fill
                      loading={copy === 0 ? "eager" : "lazy"}
                      unoptimized={unoptimized}
                      sizes="300px"
                      draggable={false}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 text-sm font-medium tracking-tight">
                    {card.name}
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-muted">
                    {card.category}
                  </p>
                </Link>
              </li>
            ))
          )}
          {/* Trailing gap so the second copy ends exactly one step later,
              keeping both copies equal in width. In the finite list it
              lets the last card end on the page margin. */}
          <li aria-hidden className="shrink-0" style={{ width: manual ? 10 : 0 }} />
        </ul>
      </div>
    </div>
  );
}
