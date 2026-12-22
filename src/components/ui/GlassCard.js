import LiquidGlassCard from "@/components/ui/LiquidGlassCard";

const CARD_EXTRAS =
  "glass-surface border border-gray-800/50 transition-all duration-500 hover:border-primary/30";

export default function GlassCard({ className = "", ...props }) {
  return (
    <LiquidGlassCard
      className={`${CARD_EXTRAS} ${className}`.trim()}
      {...props}
    />
  );
}