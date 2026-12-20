"use client";

import { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-solid-svg-icons";
import Events from "@/features/events/Events";
import { LoadingState } from "@/components/ui/Spinner";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import IconGlyph from "@/components/ui/IconGlyph";
import AdminBackLink from "@/components/ui/AdminBackLink";
import { AdminPageHeader } from "@/components/layout/AdminPageShell";
import useRoleAccess from "@/hooks/useRoleAccess";
import { PERMISSIONS } from "@/lib/permissions";

export default function EventsDashboardPage() {
  const { status, canAccess, isLoading } = useRoleAccess(PERMISSIONS.EVENTS);

  useEffect(() => {
    document.title = "Events | FinTech Calgary";
  }, []);

  if (isLoading || status === "loading") {
    return (
      <div className="min-h-screen">
        <LoadingState fullScreen />
      </div>
    );
  }

  if (status !== "authenticated" || !canAccess) {
    return null;
  }

  return (
    <div className="relative min-h-screen">
      <main className="container relative mx-auto max-w-7xl animate-fadeIn px-6 py-8">
        <AdminBackLink />
        <AdminPageHeader
          title="Events"
          lede="Manage events, webinars, and registration."
        />

        <LiquidGlassCard className="mb-6 max-w-3xl p-4">
          <div className="flex items-center space-x-3">
            <IconGlyph className="hidden md:inline-flex">
              <FontAwesomeIcon icon={faClock} className="h-5 w-5" aria-hidden />
            </IconGlyph>
            <div className="space-y-0.5">
              <h3 className="text-sm">Reminder</h3>
              <p className="text-xs leading-relaxed">
                No need to delete past events—they&apos;ll remain on the
                events page. Delete only those you no longer want to display.
                If an event fills up, close registration on its card instead
                of deleting it.
              </p>
            </div>
          </div>
        </LiquidGlassCard>

        <Events />
      </main>
    </div>
  );
}