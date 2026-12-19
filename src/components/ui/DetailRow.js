import { bodyLg } from "@/lib/uiClassNames";
import IconGlyph from "@/components/ui/IconGlyph";

/** Label/value row with a chromatic icon (event date, location, etc.). */
export default function DetailRow({
  icon,
  iconClassName = "h-6 w-6",
  className = "",
  children,
}) {
  return (
    <div className={`${bodyLg} flex items-center ${className}`.trim()}>
      <IconGlyph
        icon={icon}
        iconClassName={iconClassName}
        className="mr-4 shrink-0"
      />
      <span className="text-lg">{children}</span>
    </div>
  );
}