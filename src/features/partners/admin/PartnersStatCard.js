"use client";

import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import IconGlyph from "@/components/ui/IconGlyph";

export default function PartnersStatCard({
  label,
  value,
  icon,
}) {
  return (
    <LiquidGlassCard className="w-full !p-4 sm:!p-6">
      <div className="flex items-center justify-between">
        <div className="min-w-0 space-y-1">
          <p className="text-muted">{label}</p>
          <p className="text-2xl font-bold text-white sm:text-3xl">{value}</p>
        </div>
        <IconGlyph icon={icon} iconClassName="text-xl sm:text-2xl" />
      </div>
    </LiquidGlassCard>
  );
}