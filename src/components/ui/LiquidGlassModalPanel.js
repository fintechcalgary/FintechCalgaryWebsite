/**
 * Shared modal surface: painted glass + optional backdrop lens sampling.
 */
export default function LiquidGlassModalPanel({
  as: Surface = "div",
  className = "",
  glassOpacity,
  lens = true,
  style,
  ...props
}) {
  return (
    <Surface
      className={`glass ${lens ? "glass-lens" : ""} isolate overflow-hidden rounded-2xl text-white pointer-events-auto ${className}`.trim()}
      style={glassOpacity == null ? style : { ...style, "--glass-opacity": glassOpacity }}
      {...props}
    />
  );
}