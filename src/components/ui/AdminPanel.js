import LiquidGlassCard from "@/components/ui/LiquidGlassCard";

const PANEL_EXTRAS = "glass-surface border border-white/10";

export default function AdminPanel({ className = "", ...props }) {
  return (
    <LiquidGlassCard
      className={`${PANEL_EXTRAS} ${className}`.trim()}
      {...props}
    />
  );
}