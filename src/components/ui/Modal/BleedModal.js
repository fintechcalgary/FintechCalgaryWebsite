"use client";

import ModalRoot, { useModalShown } from "./ModalRoot";
import ModalCloseButton from "./ModalCloseButton";
import { modalHeader, modalPanelTransition } from "@/lib/uiClassNames";
import { ModalBleedPanel } from "./ModalParts";

/**
 * Edge-inset modal for large public content (weekly digest, article detail).
 * Uses shared fc-modal-panel theme; portals via ModalRoot layout="none".
 */
export default function BleedModal({
  isOpen,
  onClose,
  ariaLabel,
  header,
  footer,
  children,
  panelClassName = "",
  bodyClassName = "",
  bodyRef,
  panelLens = true,
}) {
  return (
    <ModalRoot isOpen={isOpen} onClose={onClose} layout="none">
      <BleedPanelMotion
        ariaLabel={ariaLabel}
        panelClassName={panelClassName}
        bodyClassName={bodyClassName}
        bodyRef={bodyRef}
        header={header}
        footer={footer}
        panelLens={panelLens}
      >
        {children}
      </BleedPanelMotion>
    </ModalRoot>
  );
}

function BleedPanelMotion({
  ariaLabel,
  panelClassName,
  bodyClassName,
  bodyRef,
  header,
  footer,
  children,
  panelLens,
}) {
  const isShown = useModalShown();

  return (
    <ModalBleedPanel
      lens={panelLens}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className={`${panelClassName} ${modalPanelTransition} ${
        isShown
          ? "translate-y-0 scale-100 opacity-100"
          : "translate-y-2.5 scale-[0.992] opacity-0"
      }`.trim()}
      onClick={(e) => e.stopPropagation()}
    >
      {header}
      <div
        ref={bodyRef}
        className={`min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain ${bodyClassName}`.trim()}
      >
        {children}
      </div>
      {footer}
    </ModalBleedPanel>
  );
}

/**
 * Standard bleed modal header — title block + optional actions + close control.
 */
export function BleedModalHeader({
  onClose,
  title,
  subtitle,
  meta,
  actions,
  closeLabel = "Close dialog",
}) {
  return (
    <div className={`${modalHeader} flex-shrink-0 !items-start`.trim()}>
      <div className="min-w-0 flex-1 pr-2">
        {title}
        {subtitle}
        {meta}
      </div>
      <div className="flex flex-shrink-0 items-center gap-2">
        {actions}
        <ModalCloseButton onClick={onClose} label={closeLabel} />
      </div>
    </div>
  );
}