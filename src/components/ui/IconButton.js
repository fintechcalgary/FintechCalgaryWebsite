"use client";

const VARIANT_CLASSES = {
  edit:
    "glass glass-lens rounded-full border border-transparent p-2 text-gray-400 transition-all duration-200 hover:scale-105 hover:text-primary",
  danger:
    "glass glass-lens rounded-full border border-transparent p-2 text-gray-400 transition-all duration-200 hover:scale-105 hover:text-red-400",
  ghost:
    "rounded-full border border-transparent p-2 text-gray-400 transition-all duration-200 hover:bg-white/[0.06] hover:text-white",
  soft: "glass glass-muted glass-lens rounded-full p-2.5 text-gray-300 transition-colors hover:text-primary",
  "soft-danger":
    "glass glass-danger glass-lens rounded-full p-2.5 text-gray-300 transition-colors hover:text-red-300",
};

/**
 * Shared icon-only control for edit / delete / ghost actions.
 */
export default function IconButton({
  variant = "ghost",
  type = "button",
  className = "",
  disabled = false,
  label,
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.ghost;

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`${variantClass} disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}