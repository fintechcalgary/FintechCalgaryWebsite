import { linkUnderline } from "@/lib/uiClassNames";
import IconGlyph from "@/components/ui/IconGlyph";
import { FiArrowRight, FiGithub, FiMail, FiMapPin } from "react-icons/fi";
import {
  LandingContainer,
  LandingSection,
  LandingSectionHeader,
} from "@/components/layout/LandingSection";
import SocialLinks from "@/components/ui/SocialLinks";
import { SITE_CONTACT } from "@/lib/constants";

export default function Contact() {
  return (
    <LandingSection id="contact">
      <LandingContainer>
        <LandingSectionHeader href="/contact">Get In Touch</LandingSectionHeader>

        <div className="mx-auto grid max-w-4xl gap-14 md:gap-20 lg:grid-cols-2 lg:gap-x-20">
          <div className="flex flex-col divide-y divide-white/10">
            <div className="flex items-start gap-5 pb-12 md:pb-14">
              <IconGlyph tile icon={FiMail} iconClassName="h-6 w-6" />
              <div className="min-w-0 flex-1">
                <h3 className="mb-3 text-xl">Send us an email</h3>
                <p className="mb-5">
                  Questions, partnerships, or just want to chat? We&apos;re all
                  ears.
                </p>
                <a
                  href={SITE_CONTACT.mailto}
                  className={`${linkUnderline} group/link inline-flex items-center gap-2`.trim()}
                >
                  <span className="text-base">{SITE_CONTACT.email}</span>
                  <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5 pt-12 md:pt-14">
              <IconGlyph tile icon={FiMapPin} iconClassName="h-6 w-6" />
              <div className="flex-1">
                <h3 className="mb-3 text-xl">Find us</h3>
                <p className="mb-4">
                  Based at the University of Calgary. We work with partners
                  across Canada.
                </p>
                <p className="font-medium tracking-wide text-primary">
                  {SITE_CONTACT.addressName}
                </p>
                <p className="mt-1 text-muted">{SITE_CONTACT.addressLine}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col border-t border-white/10 pt-12 md:border-t-0 md:pt-0 lg:pl-4">
            <div className="mb-8 flex items-start gap-5">
              <IconGlyph tile icon={FiGithub} iconClassName="h-6 w-6" />
              <div>
                <h3 className="mb-3 text-xl">Connect with us</h3>
                <p className="text-body-lg">
                  Event posts, club updates, and occasional fintech news.
                </p>
              </div>
            </div>
            <SocialLinks className="space-y-4" />
          </div>
        </div>
      </LandingContainer>
    </LandingSection>
  );
}