"use client";
import { ADMIN_PANEL_CLASS, GLASS_CARD_CLASS } from "@/lib/uiTokens";
import IconGlyph from "@/components/ui/IconGlyph";

/**
 * Shared empty / zero-data panel for public (fc-card) and admin (fc-admin-panel).
 */
export default function EmptyState({
  variant = "admin",
  icon,
  title,
  children,
  action,
  className = "",
  minHeightClass = "min-h-[240px]",
}) {
  const shell = variant === "public" ? GLASS_CARD_CLASS : ADMIN_PANEL_CLASS;

  return (
    <div
      className={`${shell} flex flex-col items-center justify-center px-6 py-12 text-center ${minHeightClass} ${className}`.trim()}
    >
      {icon ? (
        <IconGlyph
          icon={icon}
          iconClassName="h-10 w-10"
          className="mx-auto mb-4"
          aria-hidden
        />
      ) : null}
      {title ? <h4 className="mb-2">{title}</h4> : null}
      {children ? (
        <p className="text-muted max-w-md">{children}</p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}