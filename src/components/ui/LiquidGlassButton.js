const sizes = {
  default: "px-10 py-4 text-base",
  sm: "px-8 py-3.5 text-sm",
  lg: "px-12 py-5 text-lg",
  icon: "h-11 w-11",
  /** Material classes (chip, read-more) supply their own padding. */
  auto: "",
};

const MATERIAL_CLASSES = {
  clear: "glass-clear glass-lens",
  muted: "glass-muted glass-lens",
  danger: "glass-danger glass-lens",
  success: "glass-success glass-lens",
  chip: "glass-chip glass-lens",
  "chip-soft": "glass-chip-soft glass-lens",
  "read-more": "glass-read-more glass-lens",
  default: "glass-lens",
  ghost: "",
};

export default function LiquidGlassButton({
  as: Control = "button",
  size = "default",
  material = "clear",
  glassOpacity,
  className = "",
  style,
  ...props
}) {
  const isGhost = material === "ghost";
  const materialClass = MATERIAL_CLASSES[material] ?? MATERIAL_CLASSES.clear;

  return (
    <Control
      className={[
        isGhost ? "" : "glass",
        "glass-button",
        materialClass,
        sizes[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={glassOpacity == null ? style : { ...style, "--glass-opacity": glassOpacity }}
      {...props}
    />
  );
}