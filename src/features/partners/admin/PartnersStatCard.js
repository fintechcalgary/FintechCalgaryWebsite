"use client";

import { GlowCard } from "@/components/ui/spotlight-card";
import IconGlyph from "@/components/ui/IconGlyph";

export default function PartnersStatCard({
  label,
  value,
  icon,
  accent = "primary",
}) {
  const accents = {
    primary: { glow: "purple" },
    yellow: { glow: "purple" },
    green: { glow: "purple" },
  };
  const styles = accents[accent] || accents.primary;

  return (
    <GlowCard
      customSize
      glowColor={styles.glow}
      className="w-full !gap-0 !p-4 sm:!p-6"
    >
      <div className="relative z-10 flex items-center justify-between">
        <div className="min-w-0 space-y-1">
          <p className="text-muted">{label}</p>
          <p className="text-2xl font-bold text-white sm:text-3xl">{value}</p>
        </div>
        <IconGlyph icon={icon} iconClassName="text-xl sm:text-2xl" />
      </div>
    </GlowCard>
  );
}