"use client";
import { PageHeading } from "@/components/ui/SectionHeading";
import LiquidGlassCta from "@/components/ui/LiquidGlassCta";

import { useState, useEffect } from "react";
import AboutUs from "@/features/landing/AboutUs";
import UpcomingEvents from "@/features/landing/UpcomingEvents";
import Contact from "@/features/landing/Contact";
import { FiArrowRight } from "react-icons/fi";
import MissionStatement from "@/features/landing/MissionStatement";
import Partners from "@/features/partners/LandingPartners";
import ExecutiveApplications from "@/features/landing/ExecutiveApplications";
import ExecutiveApplicationBanner from "@/features/executives/ExecutiveApplicationBanner";
import FintechCardScene from "@/features/landing/FintechCardScene";
import { useSettings } from "@/contexts/SettingsContext";
import PublicPageShell from "@/components/layout/PublicPageShell";
import { LandingArtwork } from "@/components/backgrounds/Artwork";
import { normalizeDate, startOfToday } from "@/lib/dates";

export default function Home() {
  const [allEvents, setAllEvents] = useState([]);
  const { executiveApplicationsOpen, settingsLoaded } = useSettings();

  useEffect(() => {
    let isMounted = true;

    // fetches both events and webinars
    const fetchEvents = async () => {
      try {
        const response = await fetch("/api/events");
        if (response.ok && isMounted) {
          const data = await response.json();
          const normalizedCurrentDate = startOfToday();

          // Filter only upcoming events and webinars
          const upcomingEventsAndWebinars = data
            .filter((e) => normalizeDate(e.date) >= normalizedCurrentDate)
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .slice(0, 4); // Only show first 4 upcoming events/webinars

          if (isMounted) {
            setAllEvents(upcomingEventsAndWebinars);
          }
        }
      } catch (error) {
        console.error("Failed to fetch events:", error);
      }
    };

    fetchEvents();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <PublicPageShell
      title="FinTech Calgary"
      mainClassName="flex flex-col min-h-screen overflow-hidden relative"
    >
      <div className="relative flex-grow">
        <LandingArtwork section="hero" />
        <section className="relative mx-auto grid min-h-[100svh] w-full max-w-[1320px] content-center items-center gap-y-7 px-4 pb-10 pt-24 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-y-12 lg:px-12 lg:pb-16 lg:pt-32">
          <div className="relative z-10 text-center lg:text-left">
            <PageHeading
              sizeClass="!text-[min(11.5vw,5rem)] lg:!text-[min(8vw,7.5rem)]"
              className="motion-safe:animate-fade-in-down pb-3 font-sans font-extrabold !leading-[1.03] tracking-[-0.04em]"
            >
              FinTech{" "}
              <span className="bg-gradient-to-r from-violet-300 via-primary to-purple-400 bg-clip-text text-transparent lg:block lg:w-fit lg:pb-3">
                Calgary
              </span>
            </PageHeading>

            <p className="text-lede motion-safe:animate-fade-in-down mx-auto mt-2 max-w-xl text-balance text-white/70 lg:mx-0 lg:max-w-lg lg:text-pretty">
              Innovating the future of finance through events, partnerships, and
              hands-on collaboration between builders and decision-makers.
            </p>

            <div className="motion-safe:animate-fade-in-up mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:mt-9 lg:justify-start">
              <LiquidGlassCta
                href="/join"
                size="lg"
                className="glass-lens max-[370px]:!px-4 max-[370px]:!py-3 max-[370px]:!text-sm sm:!px-10"
              >
                Join Us
              </LiquidGlassCta>
              <LiquidGlassCta
                href="/partner-signup"
                size="lg"
                material="regular"
                className="glass-lens group max-[370px]:!px-4 max-[370px]:!py-3 max-[370px]:!text-sm sm:!px-10"
              >
                Become an Associate
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1 max-[370px]:hidden" />
              </LiquidGlassCta>
            </div>
          </div>

          <FintechCardScene />

          <div className="mx-auto grid w-full max-w-5xl grid-cols-3 gap-2 border-t border-white/10 pt-6 text-center sm:gap-8 sm:pt-8 lg:col-span-2 lg:max-w-none">
            <div>
              <p className="font-display text-2xl font-semibold tabular-nums tracking-tight text-white sm:text-3xl">
                B2B
              </p>
              <p className="mt-1 font-mono text-[10px] font-medium tracking-wider text-white sm:text-[11px]">
                Focused programs
              </p>
            </div>
            <div className="border-x border-white/10 sm:px-2">
              <p className="font-display text-2xl font-semibold tabular-nums tracking-tight text-white sm:text-3xl">
                Events
              </p>
              <p className="mt-1 font-mono text-[10px] font-medium tracking-wider text-white sm:text-[11px]">
                & educational talks
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold tabular-nums tracking-tight text-white sm:text-3xl">
                Network
              </p>
              <p className="mt-1 font-mono text-[10px] font-medium tracking-wider text-white sm:text-[11px]">
                Industry partners
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="relative">
        {settingsLoaded && executiveApplicationsOpen && (
          <ExecutiveApplications />
        )}
      </div>

      <div className="relative">
        <AboutUs />
      </div>

      <div className="relative">
        <MissionStatement />
      </div>

      <div className="relative">
        <UpcomingEvents events={allEvents} />
      </div>

      <div className="relative">
        <Partners />
      </div>

      <div className="relative">
        <Contact />
      </div>

      <div className="relative">
        <ExecutiveApplicationBanner />
      </div>
    </PublicPageShell>
  );
}
