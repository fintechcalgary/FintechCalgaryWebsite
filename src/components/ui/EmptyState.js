"use client";
import IconGlyph from "@/components/ui/IconGlyph";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";

/**
 * Shared empty / zero-data panel using liquid glass card surface.
 */
export default function EmptyState({
  icon,
  title,
  children,
  action,
  className = "",
  minHeightClass = "min-h-[240px]",
}) {
  return (
    <LiquidGlassCard
      className={`flex flex-col items-center justify-center px-6 py-12 text-center ${minHeightClass} ${className}`}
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
    </LiquidGlassCard>
  );
}