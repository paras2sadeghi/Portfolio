"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Transform-led entrance: a slow, weighted rise with a whisper of fade.
 * The long expo-out curve is what separates this from a generic fade-in.
 * Falls back to a static render for reduced-motion users.
 */
export default function Reveal({ children, className = "", delay = 0, y = 30, duration = 1 }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
