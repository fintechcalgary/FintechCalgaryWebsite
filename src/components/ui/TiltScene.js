"use client";

import { useEffect, useRef } from "react";

// Only the active scene schedules frames. Keep a single target, even on devices
// that send several pointer events between paints.
export default function TiltScene({ children, onClick, ...props }) {
  const motion = useRef({ x: 0, y: 0, frame: 0 });
  const touchStart = useRef(null);
  const dragged = useRef(false);

  useEffect(() => {
    const state = motion.current;
    return () => cancelAnimationFrame(state.frame);
  }, []);

  function move(scene, pointer) {
    const state = motion.current;
    state.pointer = pointer;
    if (state.frame || (!pointer && !state.x && !state.y)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let last = performance.now();
    function paint(now) {
      const target = state.pointer;
      if (target && target.x === undefined) {
        const rect = scene.getBoundingClientRect();
        target.x = Math.max(-1, Math.min(1, 2 * (target.clientX - rect.left) / rect.width - 1));
        target.y = Math.max(-1, Math.min(1, 2 * (target.clientY - rect.top) / rect.height - 1));
      }

      // Frame-rate independent smoothing, with a softer return on release.
      const amount = 1 - Math.exp(-Math.max(1, now - last) / (target ? 34 : 65));
      last = now;
      const dx = (target?.x ?? 0) - state.x;
      const dy = (target?.y ?? 0) - state.y;
      const settled = Math.max(Math.abs(dx), Math.abs(dy)) < 0.003;
      state.x += dx * (settled ? 1 : amount);
      state.y += dy * (settled ? 1 : amount);
      scene.style.setProperty("--tilt-x", state.x.toFixed(3));
      scene.style.setProperty("--tilt-y", state.y.toFixed(3));
      state.frame = settled ? 0 : requestAnimationFrame(paint);
    }
    state.frame = requestAnimationFrame(paint);
  }

  function reset(event) {
    touchStart.current = null;
    move(event.currentTarget, null);
  }

  return (
    <button
      {...props}
      type="button"
      onClick={(event) => {
        if (!dragged.current || event.detail === 0) onClick();
      }}
      onPointerDown={(event) => {
        touchStart.current = event.pointerType === "touch" ? event.clientX : null;
        dragged.current = false;
      }}
      onPointerMove={(event) => {
        if (!event.isPrimary) return;
        const { clientX, clientY } = event;
        if (touchStart.current !== null && Math.abs(clientX - touchStart.current) > 8) {
          dragged.current = true;
        }
        move(event.currentTarget, { clientX, clientY });
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </button>
  );
}
