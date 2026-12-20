const sizes = {
  default: "px-10 py-4 text-base",
  sm: "px-8 py-3.5 text-sm",
  lg: "px-12 py-5 text-lg",
  icon: "h-11 w-11",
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
  return (
    <Control
      className={`glass glass-button ${material === "clear" ? "glass-clear" : ""} ${sizes[size]} ${className}`}
      style={glassOpacity == null ? style : { ...style, "--glass-opacity": glassOpacity }}
      {...props}
    />
  );
}
