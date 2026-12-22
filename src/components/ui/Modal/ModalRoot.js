"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { useModalBodyEffects } from "@/hooks/useModalBodyEffects";
import { useModalPresence } from "@/hooks/useModalPresence";
import { handleBackdropMouseDown } from "@/lib/modalInteraction";
import {
  modalContainer,
  modalOverlayTransition,
  modalPanelTransition,
} from "@/lib/uiClassNames";

const ModalPresenceContext = createContext(false);

export function useModalShown() {
  return useContext(ModalPresenceContext);
}

/**
 * Shared portal modal shell: backdrop, body lock, Escape-to-close.
 * CSS transitions (150ms) — stays mounted until the close transition ends.
 */
export default function ModalRoot({
  isOpen,
  onClose,
  children,
  layout = "center",
  usePortal = true,
  backdropClassName = "",
  containerClassName = "",
}) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const { isMounted, isShown, finishClose } = useModalPresence(isOpen);
  const onExitComplete = useModalBodyEffects(isOpen, onClose);

  const handleBackdropTransitionEnd = (event) => {
    if (event.propertyName !== "opacity") return;
    if (event.target !== event.currentTarget) return;
    if (isOpen || isShown) return;
    finishClose();
    onExitComplete();
  };

  /** If transitions are skipped (reduced motion / zero duration), still unmount. */
  useEffect(() => {
    if (isOpen || isShown || !isMounted) return;
    const id = window.setTimeout(() => {
      finishClose();
      onExitComplete();
    }, 180);
    return () => window.clearTimeout(id);
  }, [isOpen, isShown, isMounted, finishClose, onExitComplete]);

  if (!isMounted) {
    if (!usePortal) return null;
    if (!mounted) return null;
    return null;
  }

  const content = (
    <ModalPresenceContext.Provider value={isShown}>
      <div
        role="presentation"
        className={`fixed inset-0 z-[999999] ${isShown ? "" : "pointer-events-none"}`}
      >
        <div
          role="presentation"
          className={`absolute inset-0 bg-black/80 ${modalOverlayTransition} ${backdropClassName} ${
            isShown ? "opacity-100" : "opacity-0"
          }`.trim()}
          onMouseDown={(event) => {
            if (!isOpen) return;
            handleBackdropMouseDown(event, onClose);
          }}
          onTransitionEnd={handleBackdropTransitionEnd}
        />
        {layout === "center" ? (
          <div
            className={`${modalContainer} !pointer-events-none ${containerClassName}`.trim()}
          >
            <div
              className={`pointer-events-auto w-auto max-w-full min-w-0 ${modalPanelTransition} ${
                isShown
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-2 scale-[0.992] opacity-0"
              }`.trim()}
            >
              {children}
            </div>
          </div>
        ) : (
          children
        )}
      </div>
    </ModalPresenceContext.Provider>
  );

  if (!usePortal) return content;
  if (!mounted) return null;
  return createPortal(content, document.body);
}