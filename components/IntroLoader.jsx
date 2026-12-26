"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE } from "@/lib/motion";

// Greetings cycle once when the site is first opened, then the curtain lifts.
// It plays only on a first visit that starts on the home page (remembered in
// localStorage), takes about 1.5s, and any click or key skips it:
// an inline script in app/layout.js tags <html> with "intro-seen" before
// paint (so the overlay never flashes), and that tag sticks for client-side
// navigation back to home.
const SEEN_CLASS = "intro-seen";

const GREETINGS = ["Hello", "سلام", "Bonjour", "Hola", "こんにちは", "Hallo"];

export default function IntroLoader() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    // Must happen after hydration but before paint, so an extra render is intended here.
    // oxlint-disable-next-line react/set-state-in-effect
    if (document.documentElement.classList.contains(SEEN_CLASS)) setDone(true);
  }, []);

  useEffect(() => {
    if (done) document.documentElement.classList.add(SEEN_CLASS);
  }, [done]);

  useEffect(() => {
    if (reduce || done) return;
    if (index >= GREETINGS.length - 1) {
      const t = setTimeout(() => setDone(true), 280);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setIndex((i) => i + 1), 150);
    return () => clearTimeout(t);
  }, [index, reduce, done]);

  useEffect(() => {
    if (reduce || done) {
      document.documentElement.style.overflow = "";
    } else {
      document.documentElement.style.overflow = "hidden";
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [done, reduce]);

  // Any click or key skips straight to the site.
  useEffect(() => {
    if (reduce || done) return;
    const skip = () => setDone(true);
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [reduce, done]);

  if (reduce) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          data-intro-loader
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="flex items-center gap-3 text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden />
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: EASE }}
              className="text-3xl font-medium tracking-tight md:text-4xl"
            >
              {GREETINGS[index]}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
