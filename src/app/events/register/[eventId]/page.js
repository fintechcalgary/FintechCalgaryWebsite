"use client";
import { use } from "react";
import RegisterEventForm from "@/features/events/RegisterEventForm";
import PublicPageShell from "@/components/layout/PublicPageShell";
import { PublicPageFrame } from "@/components/layout/PublicPageFrame";

export default function RegisterEventPage({ params }) {
  const resolvedParams = use(params);
  const { eventId } = resolvedParams;

  return (
    <PublicPageShell>
      <PublicPageFrame>
        <RegisterEventForm eventId={eventId} />
      </PublicPageFrame>
    </PublicPageShell>
  );
}
