import Link from "next/link";
import LiquidGlassButton from "@/components/ui/LiquidGlassButton";

export default function LiquidGlassCta({ href, external, ...props }) {
  if (external || (typeof href === "string" && href.startsWith("http"))) {
    return (
      <LiquidGlassButton as="a" href={href} target="_blank" rel="noopener noreferrer" {...props} />
    );
  }

  return <LiquidGlassButton as={Link} href={href} {...props} />;
}