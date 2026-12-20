import IconGlyph from "@/components/ui/IconGlyph";
import { FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";
import { FaTiktok } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { SOCIAL_LINKS } from "@/lib/constants";

const ICONS = {
  LinkedIn: FiLinkedin,
  Instagram: FiInstagram,
  GitHub: FiGithub,
  TikTok: FaTiktok,
};

/**
 * Labeled contact rows or compact footer icons, with the same destinations.
 */
export default function SocialLinks({ className = "", compact = false }) {
  return (
    <div
      className={
        compact
          ? `flex gap-2 ${className}`.trim()
          : className || "space-y-3"
      }
    >
      {SOCIAL_LINKS.map(({ label, href }) => {
        const Icon = ICONS[label];
        if (compact && Icon) {
          return (
            <a
              key={href}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-12 place-items-center rounded-full border border-violet-200/15 bg-violet-400/5 text-violet-100 transition-colors hover:border-violet-300/60 hover:bg-violet-400/20"
            >
              <Icon aria-hidden className="size-5" />
            </a>
          );
        }
        return (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-3 rounded-xl border border-white/5 bg-gray-900/40 px-4 py-3 backdrop-blur-sm transition-all duration-300 hover:translate-x-1 hover:border-primary/40 hover:bg-gray-800/60"
          >
            {Icon ? (
              <IconGlyph icon={Icon} iconClassName="h-5 w-5" />
            ) : null}
            <p className="text-muted text-sm font-medium tracking-wide transition-colors duration-300 group-hover:text-white">
              {label}
            </p>
            <FiArrowRight className="ml-auto h-4 w-4 -translate-x-1 text-transparent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-primary group-hover:opacity-100" />
          </a>
        );
      })}
    </div>
  );
}
