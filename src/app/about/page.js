"use client";
import { titleAccent } from "@/lib/uiClassNames";

import PublicPageShell from "@/components/layout/PublicPageShell";
import { FiArrowRight } from "react-icons/fi";
import FintechModel from "@/components/ui/FintechModel";
import { PublicPageFrame, PublicPageHeader } from "@/components/layout/PublicPageFrame";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import LiquidGlassCta from "@/components/ui/LiquidGlassCta";

export default function AboutPage() {
  return (
    <PublicPageShell title="About | FinTech Calgary">
      <PublicPageFrame>
          <PublicPageHeader
            title="About Us"
            lede="Welcome to FinTech Calgary!"
          />

          <div className="grid max-w-6xl mx-auto grid-cols-1 gap-6 sm:gap-10 md:grid-cols-2">
            <div className="animate-slideInLeft">
              <LiquidGlassCard className="group relative h-full w-full p-6 sm:p-8">
                <h2 className={`${titleAccent} relative z-10 mb-4 text-xl sm:mb-6 sm:text-2xl`.trim()}>
                  Who We Are
                </h2>
                <p className="text-body-lg relative z-10">
                  FinTech Calgary is a fintech association dedicated to bridging
                  the gap between fintech companies and key business decision
                  makers. Through hands-on projects, industry events, and
                  collaborative initiatives, we create meaningful B2B engagement
                  opportunities for both students and industry partners. Our
                  association goes beyond visibility, we provide practical market
                  access, informed student-driven insights, and direct connections
                  that support real business outcomes.
                </p>
              </LiquidGlassCard>
            </div>

            <FintechModel model="bank" />

            <div className="animate-slideInUp md:col-span-2">
              <LiquidGlassCard className="group relative w-full p-6 sm:p-8">
                <h2 className={`${titleAccent} relative z-10 mb-4 text-xl sm:mb-6 sm:text-2xl`.trim()}>
                  Our Services
                </h2>
                <p className="text-body-lg relative z-10">
                  We provide tech companies with a platform to showcase their
                  solutions to targeted businesses. Through digital marketing and
                  partner features, we connect innovative technologies with
                  decision-makers to drive adoption and growth.
                </p>
              </LiquidGlassCard>
            </div>

            <FintechModel model="network" />

            <div className="animate-slideInRight">
              <LiquidGlassCard className="group relative h-full w-full p-6 sm:p-8">
                <h2 className={`${titleAccent} relative z-10 mb-4 text-xl sm:mb-6 sm:text-2xl`.trim()}>
                  Our Network
                </h2>
                <p className="text-body-lg relative z-10">
                  FinTech Calgary brings together a powerful network of fintech
                  innovators, enterprise buyers, and sector-specific associations
                  across payments, hospitality, and services. We create the
                  conditions for strategic partnerships and real-world
                  implementation by bridging the gap between solution providers
                  and the businesses that need them. Together, we&apos;re
                  accelerating the future of financial technology, one connection
                  at a time.
                </p>
              </LiquidGlassCard>
            </div>
          </div>

        <div className="mt-16 animate-slideInUp text-center">
          <LiquidGlassCard className="mx-auto max-w-4xl p-8 sm:p-12">
            <div className="relative z-10 text-center">
              <h2 className={`${titleAccent} mb-4 text-2xl sm:mb-6`.trim()}>
                Membership
              </h2>
              <p className="text-lede mx-auto mb-6 max-w-2xl sm:mb-8">
                Want event invites, workshops, and partner opportunities? Sign up
                for membership.
              </p>
              <LiquidGlassCta href="/join" className="group">
                Become a Member
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </LiquidGlassCta>
            </div>
          </LiquidGlassCard>
        </div>
      </PublicPageFrame>
    </PublicPageShell>
  );
}