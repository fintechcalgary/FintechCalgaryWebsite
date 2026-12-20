import { linkAccent } from "@/lib/uiClassNames";
import IconGlyph from "@/components/ui/IconGlyph";
import Link from "next/link";
import LiquidGlassCta from "@/components/ui/LiquidGlassCta";
import { FiArrowRight, FiUsers, FiAward, FiTrendingUp } from "react-icons/fi";
import {
  LandingContainer,
  LandingSection,
  LandingSectionHeader,
} from "@/components/layout/LandingSection";

export default function ExecutiveApplications() {
  return (
    <LandingSection id="executive-applications">
      <LandingContainer>
        <LandingSectionHeader href="/executive-application">
          Executive Applications
        </LandingSectionHeader>

        <div className="mx-auto max-w-4xl text-center">
          <IconGlyph
            icon={FiAward}
            iconClassName="h-10 w-10"
            className="mx-auto mb-6 transition-transform duration-300 hover:scale-110"
          />
          <h3 className="mb-4 text-2xl sm:text-3xl">
            <span className="heading-accent inline">Join Our Executive Team</span>
          </h3>
          <p className="mx-auto mb-12 max-w-3xl sm:text-base sm:leading-[1.75]">
            Take on a leadership role in shaping the future of fintech in Calgary.
            We&apos;re looking for passionate individuals to join our executive team
            and help drive innovation in the financial technology sector.
          </p>

          <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
            {[
              {
                icon: FiUsers,
                title: "Leadership",
                description:
                  "Lead initiatives and shape the direction of our organization",
              },
              {
                icon: FiAward,
                title: "Growth",
                description:
                  "Develop your skills and expand your professional network",
              },
              {
                icon: FiTrendingUp,
                title: "Impact",
                description: "Make a real difference in the fintech community",
              },
            ].map((item) => (
              <div key={item.title} className="group/item text-center">
                <IconGlyph
                  icon={item.icon}
                  iconClassName="h-8 w-8"
                  className="mx-auto mb-4 transition-transform duration-300 group-hover/item:scale-110"
                />
                <h4 className="mb-2 text-xl">{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>

          <LiquidGlassCta href="/executive-application" material="regular" className="group">
            Apply Now
            <FiArrowRight className="ml-1 transform transition-transform duration-300 group-hover:translate-x-1" />
          </LiquidGlassCta>
        </div>

        <div className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-12 border-t border-white/10 pt-16 md:grid-cols-2 md:gap-16">
          {[
            {
              title: "What We're Looking For",
              description:
                "Passionate individuals with experience in fintech, business development, or community leadership. We value creativity, strategic thinking, and a commitment to advancing financial technology in Calgary.",
              link: "/about",
              linkText: "Learn about our team",
            },
            {
              title: "Benefits & Opportunities",
              description:
                "Gain valuable leadership experience, expand your professional network, and contribute to the growth of Calgary's fintech ecosystem. Access exclusive events, mentorship opportunities, and industry connections.",
              link: "/partners",
              linkText: "View partners",
            },
          ].map((section) => (
            <div key={section.title}>
              <h3 className="mb-3 text-xl">{section.title}</h3>
              <p className="mb-4">{section.description}</p>
              <Link
                href={section.link}
                className={`${linkAccent} group/link inline-flex items-center gap-2`.trim()}
              >
                <span>{section.linkText}</span>
                <FiArrowRight className="transform transition-transform duration-300 group-hover/link:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>
      </LandingContainer>
    </LandingSection>
  );
}