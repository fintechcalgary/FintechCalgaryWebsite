"use client";

import { useEffect } from "react";
import Executives from "@/features/executives/Executives";
import { LoadingState } from "@/components/ui/Spinner";
import AdminBackLink from "@/components/ui/AdminBackLink";
import { AdminPageHeader } from "@/components/layout/AdminPageShell";
import useRoleAccess from "@/hooks/useRoleAccess";
import { PERMISSIONS } from "@/lib/permissions";

export default function ExecutivesDashboardPage() {
  const { status, canAccess, isLoading } = useRoleAccess(PERMISSIONS.EXECUTIVES);

  useEffect(() => {
    document.title = "Executives | FinTech Calgary";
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
          title="Executives"
          lede="Manage the executive team shown on the public site."
        />
        <Executives />
      </main>
    </div>
  );
}