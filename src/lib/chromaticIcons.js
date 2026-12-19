import { HiCalendar } from "react-icons/hi";
import IconGlyph from "@/components/ui/IconGlyph";

/**
 * Registry of icons that read well with the chromatic gradient paint server.
 * Prefer filled/solid silhouettes for small inline glyphs; use Feather (Fi*)
 * for larger stroke icons or non-chromatic UI actions.
 */

/** Raw component — pass to EmptyState, stat cards, AdminCard, etc. */
export const CALENDAR_ICON = HiCalendar;

export const ICON_SIZES = {
  xs: "h-3.5 w-3.5",
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
  xl: "h-8 w-8",
  "2xl": "h-10 w-10",
  hero: "h-24 w-24",
};

/** Pre-wrapped calendar glyph for dates / events / schedules. */
export function CalendarGlyph({ size = "sm", tile = false, className = "", ...props }) {
  return (
    <IconGlyph
      icon={CALENDAR_ICON}
      iconClassName={ICON_SIZES[size] ?? size}
      tile={tile}
      className={className}
      {...props}
    />
  );
}