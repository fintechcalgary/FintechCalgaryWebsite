import { FiArrowRight } from "react-icons/fi";
import LiquidGlassCta from "@/components/ui/LiquidGlassCta";
import {
  LandingContainer,
  LandingSection,
  LandingSectionHeader,
} from "@/components/layout/LandingSection";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import FintechModel from "@/components/ui/FintechModel";

const FeatureCard = ({ feature }) => {
  return (
    <LiquidGlassCard className="group relative flex h-full min-h-0 w-full flex-col p-6">
      <FintechModel model={feature.model} compact />
      <h3 className="mb-2 text-xl transition-transform duration-300 group-hover:-translate-y-0.5">
        {feature.title}
      </h3>
      <p className="mb-4 flex-1">{feature.description}</p>
    </LiquidGlassCard>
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
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>

        <div className="flex justify-center">
          <LiquidGlassCta href="/join" className="group">
            Join Now
            <FiArrowRight className="text-xl transition-transform duration-300 group-hover:translate-x-1" />
          </LiquidGlassCta>
        </div>
      </LandingContainer>
    </LandingSection>
  );
}
