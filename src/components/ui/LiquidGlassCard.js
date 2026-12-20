export default function LiquidGlassCard({
  as: Surface = "div",
  className = "",
  glassOpacity,
  style,
  ...props
}) {
  return (
    <Surface
      className={`glass relative isolate rounded-2xl text-white ${className}`}
      style={glassOpacity == null ? style : { ...style, "--glass-opacity": glassOpacity }}
      {...props}
    />
  );
}