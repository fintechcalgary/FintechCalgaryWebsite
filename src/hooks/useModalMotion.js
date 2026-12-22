"use client";

import { useMemo } from "react";
import { useReducedMotion } from "framer-motion";

const EASE_OUT = [0.25, 0.1, 0.25, 1];
const OPEN_MS = 0.18;
const CLOSE_MS = 0.14;

function timings(reduced) {
  if (reduced) return { open: 0.12, close: 0.1 };
  return { open: OPEN_MS, close: CLOSE_MS };
}

function overlayVariants(reduced) {
  const { open, close } = timings(reduced);
  return {
    closed: { opacity: 0, transition: { duration: close, ease: EASE_OUT } },
    open: { opacity: 1, transition: { duration: open, ease: EASE_OUT } },
  };
}

function panelVariants(reduced, y = 8) {
  const { open, close } = timings(reduced);
  if (reduced) return overlayVariants(reduced);
  return {
    closed: {
      opacity: 0,
      y: y * 0.75,
      scale: 0.992,
      transition: { duration: close, ease: EASE_OUT },
    },
    open: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: open, ease: EASE_OUT },
    },
  };
}

/** Variant-based modal motion (open/closed) — works with portaled modals on close. */
export function useModalMotion() {
  const reduced = useReducedMotion();

  return useMemo(
    () => ({
      overlayVariants: overlayVariants(reduced),
      panelVariants: panelVariants(reduced, 8),
      bleedPanelVariants: panelVariants(reduced, 10),
    }),
    [reduced],
  );
}