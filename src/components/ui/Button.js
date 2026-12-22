"use client";

import LiquidGlassButton from "@/components/ui/LiquidGlassButton";

const VARIANT_CONFIG = {
  primary: { material: "clear", className: "px-6 py-3 text-sm font-medium" },
  secondary: {
    material: "muted",
    className: "px-6 py-3 text-sm font-medium",
  },
  danger: { material: "danger", className: "px-6 py-3 text-sm font-medium" },
  cancel: {
    material: "muted",
    className: "flex-1 px-4 py-2 text-sm font-medium text-gray-200",
  },
  soft: { material: "chip-soft", className: "" },
  ghost: {
    material: "ghost",
    className:
      "rounded-full border border-transparent bg-transparent px-4 py-2 text-sm font-medium text-gray-300 hover:bg-white/[0.06] hover:text-white active:scale-[0.98]",
  },
  success: {
    material: "success",
    className: "px-6 py-3 text-sm font-medium",
  },
  "success-soft": {
    material: "success",
    className: "px-4 py-2 text-sm font-medium text-emerald-300",
  },
  "danger-soft": {
    material: "danger",
    className: "px-4 py-2 text-sm font-medium text-red-300",
  },
  chip: { material: "chip", className: "" },
};

export default function Button({
  variant = "primary",
  type = "button",
  className = "",
  disabled = false,
  children,
  ...props
}) {
  const config = VARIANT_CONFIG[variant] ?? VARIANT_CONFIG.primary;
  const compactVariant =
    variant === "chip" ||
    variant === "soft" ||
    variant === "success-soft" ||
    variant === "danger-soft";

  return (
    <LiquidGlassButton
      type={type}
      disabled={disabled}
      material={config.material}
      size={compactVariant ? "auto" : "default"}
      className={`${config.className} disabled:cursor-not-allowed disabled:opacity-50 ${className}`.trim()}
      {...props}
    >
      {children}
    </LiquidGlassButton>
  );
}