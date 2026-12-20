"use client";

import IconGlyph from "@/components/ui/IconGlyph";
import LiquidGlassCta from "@/components/ui/LiquidGlassCta";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";

import { useState, useEffect } from "react";
import { FiX, FiUsers } from "react-icons/fi";
import { useSettings } from "@/contexts/SettingsContext";

export default function ExecutiveApplicationBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const { executiveApplicationsOpen, settingsLoaded } = useSettings();

  useEffect(() => {
    if (settingsLoaded && executiveApplicationsOpen) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [settingsLoaded, executiveApplicationsOpen]);

  const handleClose = () => {
    setIsVisible(false);
  };

  return (
    <div
      className={`fixed bottom-4 left-4 right-4 z-[60] transition-all duration-500 ease-in-out sm:bottom-6 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:transform ${
        isVisible && settingsLoaded && executiveApplicationsOpen
          ? "translate-y-0 opacity-100"
          : "translate-y-4 opacity-0"
      }`}
      style={{
        pointerEvents:
          isVisible && settingsLoaded && executiveApplicationsOpen ? "auto" : "none",
        visibility: settingsLoaded ? "visible" : "hidden",
      }}
    >
      <LiquidGlassCard className="relative mx-auto max-w-md p-3 sm:max-w-lg sm:p-4 lg:max-w-xl xl:max-w-2xl">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close banner"
          className="absolute right-2 top-2 p-1 text-gray-400 transition-colors hover:text-white sm:right-3 sm:top-3"
        >
          <FiX className="h-4 w-4" />
        </button>

        <div className="flex items-start gap-2 pr-6 sm:gap-3 sm:pr-8">
          <div className="shrink-0">
            <IconGlyph icon={FiUsers} iconClassName="h-5 w-5" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="min-w-0 flex-1">
                <h3 className="mb-1 text-xs font-semibold text-white sm:text-sm">
                  Join Our Executive Team!
                </h3>
                <p className="text-xs">
                  Executive applications are now open. Apply to be part of our leadership team.
                </p>
              </div>

              <div className="shrink-0">
                <LiquidGlassCta href="/executive-application" size="sm">
                  Apply Now
                </LiquidGlassCta>
              </div>
            </div>
          </div>
        </div>
      </LiquidGlassCard>
    </div>
  );
}