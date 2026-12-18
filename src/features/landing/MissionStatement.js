import { BTN_MARKETING_PRIMARY_CLASS } from "@/lib/uiTokens";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import {
  LandingContainer,
  LandingSection,
  LandingSectionHeader,
} from "@/components/layout/LandingSection";
import { GlowCard } from "@/components/ui/spotlight-card";
import FintechModel from "@/components/ui/FintechModel";

const FeatureCard = ({ feature, glowColor }) => {
  return (
    <GlowCard
      customSize
      glowColor={glowColor}
      className="group relative flex h-full min-h-0 w-full flex-col !gap-0 !p-6"
    >
      <FintechModel model={feature.model} compact />
      <h3 className="mb-2 text-xl transition-transform duration-300 group-hover:-translate-y-0.5">
        {feature.title}
      </h3>
      <p className="mb-4 flex-1">{feature.description}</p>
    </GlowCard>
  );
};

export default function MissionStatement() {
  const features = [
    {
      title: "To Educate",
      model: "book",
      description:
        "Learn about the evolving world of Fintech and its transformative impact",
      glowColor: "purple",
    },
    {
      title: "To Inspire",
      model: "bulb",
      description: "Foster creativity and innovation in discovering new ideas",
      glowColor: "pink",
    },
    {
      title: "To Shape",
      model: "blocks",
      description: "Be part of shaping the future of financial technology",
      glowColor: "purple",
    },
  ];

  return (
    <LandingSection id="join">
      <LandingContainer>
        <LandingSectionHeader href="/about">
          Mission Statement
        </LandingSectionHeader>

        <div className="mb-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              glowColor={feature.glowColor}
            />
          ))}
        </div>

        <div className="flex justify-center">
          <Link href="/join" className={`${BTN_MARKETING_PRIMARY_CLASS} group`.trim()}>
            Join Now
            <FiArrowRight className="text-xl transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </LandingContainer>
    </LandingSection>
  );
}
