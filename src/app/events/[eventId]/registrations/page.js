import EventRegistrations from "@/features/events/EventRegistrations";
import { PageArtwork } from "@/components/backgrounds/Artwork";

export default async function EventRegistrationsPage({ params }) {
  const { eventId } = await params;

  return (
    <>
      <PageArtwork />
      <EventRegistrations eventId={eventId} />
    </>
  );
}
