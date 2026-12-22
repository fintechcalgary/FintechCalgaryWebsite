"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Keeps the modal in the DOM through close, toggles a `shown` flag for CSS enter/exit.
 */
export function useModalPresence(isOpen) {
  const [isMounted, setIsMounted] = useState(isOpen);
  const [isShown, setIsShown] = useState(false);
  const closeFinished = useRef(false);

  useEffect(() => {
    if (isOpen) {
      closeFinished.current = false;
      setIsMounted(true);
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsShown(true));
      });
      return () => cancelAnimationFrame(frame);
    }

    setIsShown(false);
  }, [isOpen]);

  const finishClose = useCallback(() => {
    if (isOpen || isShown || closeFinished.current) return;
    closeFinished.current = true;
    setIsMounted(false);
  }, [isOpen, isShown]);

  return { isMounted, isShown, finishClose };
}