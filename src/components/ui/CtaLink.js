import Link from "next/link";
import LiquidGlassButton from "@/components/ui/LiquidGlassButton";

const VARIANT_CONFIG = {
  primary: { material: "clear", className: "gap-3 px-8 py-4 text-lg font-medium" },
  secondary: { material: "muted", className: "gap-3 px-8 py-4 text-lg font-medium" },
  soft: {
    material: "chip-soft",
    className: "gap-2 px-8 py-4 text-lg font-medium text-white",
  },
};

/** Marketing-site CTA styled as Next.js Link. */
export default function CtaLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const config = VARIANT_CONFIG[variant] ?? VARIANT_CONFIG.primary;

  return (
    <LiquidGlassButton
      as={Link}
      href={href}
      material={config.material}
      size="auto"
      className={`${config.className} ${className}`.trim()}
      {...props}
    >
      {children}
    </LiquidGlassButton>
  );
}