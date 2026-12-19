import { iconGlyph, iconTile } from "@/lib/uiClassNames";

const plainShell =
  "inline-flex shrink-0 items-center justify-center leading-none [&_svg]:block";

/**
 * Decorative icon wrapper — pairs with ChromaticIcons gradient (fc-icon / fc-icon-tile).
 *
 * @example
 * <IconGlyph icon={FiMail} iconClassName="h-5 w-5" />
 * <IconGlyph tile icon={FiMapPin} iconClassName="h-6 w-6" />
 */
export default function IconGlyph({
  as: Tag = "span",
  tile = false,
  chromatic = true,
  icon: Icon,
  iconClassName = "",
  className = "",
  children,
  ...props
}) {
  const shell = chromatic ? (tile ? iconTile : iconGlyph) : plainShell;

  return (
    <Tag className={`${shell} ${className}`.trim()} {...props}>
      {Icon ? <Icon className={iconClassName} aria-hidden /> : children}
    </Tag>
  );
}