import EventCard from "@/features/events/EventCard";
import { FiArrowRight } from "react-icons/fi";
import { CalendarGlyph } from "@/lib/chromaticIcons";
import LiquidGlassCta from "@/components/ui/LiquidGlassCta";
import {
  LandingContainer,
  LandingSection,
  LandingSectionHeader,
} from "@/components/layout/LandingSection";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";

export default function UpcomingEvents({ events }) {
  return (
    <LandingSection id="events">
      <LandingContainer>
        <LandingSectionHeader href="/events">
          Upcoming Events & Webinars
        </LandingSectionHeader>

        {events.length > 0 ? (
          <>
            <div
              className={`mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8 ${
                events.length === 1 ? "mx-auto md:max-w-4xl md:grid-cols-1" : ""
              }`}
            >
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>

            <div className="flex justify-center">
              <LiquidGlassCta href="/events" material="regular" className="group">
                View All Events
                <FiArrowRight className="text-xl transition-transform duration-300 group-hover:translate-x-1" />
              </LiquidGlassCta>
            </div>
          </>
        ) : (
          <LiquidGlassCard className="mx-auto max-w-3xl p-12 text-center">
            <CalendarGlyph size="xl" className="mx-auto mb-6" />
            <h3 className="mb-3 text-2xl">No events scheduled yet</h3>
            <p>New events will show up here when they&apos;re scheduled.</p>
          </LiquidGlassCard>
        )}
      </LandingContainer>
    </LandingSection>
  );
}
