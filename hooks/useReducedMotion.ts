"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * Live reduced-motion subscription. Unlike a one-shot read, this reacts if the
 * user flips the OS setting mid-session, so animations can degrade immediately.
 *
 * Starts as false on both server and client and reads the real setting after
 * mount, so the first client render always matches the server HTML (reading
 * it during render caused hydration errors for reduced-motion users).
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
