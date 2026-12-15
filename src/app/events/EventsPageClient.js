"use client";
import { body } from "@/lib/uiClassNames";

import { useState, useCallback, useMemo } from "react";
import PublicPageShell from "@/components/layout/PublicPageShell";
import { PublicPageFrame, PublicPageHeader } from "@/components/layout/PublicPageFrame";
import { GlowCard } from "@/components/ui/spotlight-card";
import { FiCalendar } from "react-icons/fi";
import Image from "next/image";
import ImageCarousel from "@/features/events/ImageCarousel";
import { useRouter } from "next/navigation";
import { normalizeDate, startOfToday } from "@/lib/dates";
import {
  isRegistrationOpen,
  REGISTRATION_CLOSED_MESSAGE,
} from "@/lib/eventRegistration";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import {
  getEventTypeLabel,
  shouldShowEventTypeBadge,
} from "@/lib/eventHelpers";
import { EVENT_TYPE } from "@/lib/constants";

export default function EventsPageClient({ initialEvents }) {
  const [filter, setFilter] = useState("all");
  const router = useRouter();

  // Memoize the current date to prevent recalculation on every render
  // Normalize to start of day for consistent comparison
  const currentDate = useMemo(() => startOfToday(), []);

  // Memoize the expensive filtering and sorting operation
  const filteredEvents = useMemo(() => {
    const filtered = initialEvents
      .filter((event) => {
        const eventDate = normalizeDate(event.date);
        const isUpcoming = eventDate >= currentDate;
        const isPast = eventDate < currentDate;
        const isPartner = event.isPartner;

        // Hide partner events for all filters except "partner"
        if (filter !== "partner" && isPartner) return false;

        if (filter === "upcoming") return isUpcoming;
        if (filter === "past") return isPast;
        if (filter === "partner") return isPartner;
        if (filter === "competitions") {
          return event.eventType === EVENT_TYPE.COMPETITION;
        }

        // "all" filter (show all non-partner listings)
        return true;
      })
      .sort((a, b) => {
        const aDate = normalizeDate(a.date);
        const bDate = normalizeDate(b.date);
        return bDate - aDate;
      });

    return filtered;
  }, [initialEvents, filter, currentDate]);

  // Memoize the event click handler
  const handleEventClick = useCallback(
    (event) => {
      // Route all events to the individual event page
      router.push(`/events/${event._id}`);
    },
    [router]
  );

  // Memoize the dynamic page heading content
  const pageContent = useMemo(() => {
    const headings = {
      all: {
        title: "Events, Webinars & Competitions",
        description:
          "Explore our past and upcoming events, webinars, and competitions.",
        emptyMessage:
          "No events, webinars, or competitions match the selected filter.",
      },
      upcoming: {
        title: "Upcoming Events and Webinars",
        description:
          "Check out our upcoming events and webinars and register now.",
        emptyMessage: "No upcoming events or webinars match the selected filter.",
      },
      past: {
        title: "Past Events and Webinars",
        description:
          "Take a look at our past events and webinars and what we've accomplished.",
        emptyMessage: "No past events or webinars match the selected filter.",
      },
      partner: {
        title: "Partner Events",
        description: "Explore all of our partner events.",
        emptyMessage: "No partner events match the selected filter.",
      },
      competitions: {
        title: "Competitions",
        description:
          "Case comps, hackathons, and other fintech competitions hosted by FinTech Calgary.",
        emptyMessage: "No competitions match the selected filter.",
      },
    };
    return headings[filter] ?? headings.all;
  }, [filter]);

  // Memoize filter change handler
  const handleFilterChange = useCallback((e) => {
    setFilter(e.target.value);
  }, []);

  return (
    <PublicPageShell title="Events | FinTech Calgary">
      {/* Page Content */}
      <PublicPageFrame>
        <PublicPageHeader
          title={pageContent.title}
          lede={pageContent.description}
        />

        {/* Filter Dropdown - Enhanced styling */}
        <div className="mb-8 flex justify-start" style={{ animationDelay: "200ms" }}>
          <select
            value={filter}
            onChange={handleFilterChange}
            className="form-input form-input-auto"
          >
            <option value="all">All Events, Webinars & Competitions</option>
            <option value="upcoming">Upcoming Events & Webinars</option>
            <option value="past">Past Events & Webinars</option>
            <option value="competitions">Competitions</option>
            <option value="partner">Partner Events</option>
          </select>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event, index) => {
            const isUpcoming = normalizeDate(event.date) >= currentDate;
            return (
              <div
                key={event._id}
                onClick={() => handleEventClick(event)}
                className="h-full cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <GlowCard
                  customSize
                  glowColor="purple"
                  className="group relative flex h-full w-full flex-col !gap-0 !overflow-hidden !p-0"
                >
                  {/* Event Image Container */}
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden">
                    {event.images?.length > 0 ? (
                      <ImageCarousel images={event.images} title={event.title} />
                    ) : (
                      <Image
                        src={event.imageUrl}
                        alt={event.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                        className="object-cover"
                      />
                    )}

                    {/* Status Badge */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
                      <StatusBadge
                        tone={isUpcoming ? "primary" : "muted"}
                        size="sm"
                        className="backdrop-blur-md justify-center"
                      >
                        {isUpcoming ? "Upcoming" : "Past"}
                      </StatusBadge>
                      {shouldShowEventTypeBadge(event.eventType) && (
                        <StatusBadge
                          tone="primary"
                          size="sm"
                          className="backdrop-blur-md justify-center"
                        >
                          {getEventTypeLabel(event.eventType)}
                        </StatusBadge>
                      )}
                    </div>
                  </div>

                  {/* Event Content */}
                  <div className="relative z-10 flex flex-1 flex-col p-6">
                    <h4 className="mb-3 line-clamp-2 min-h-[2.5em] text-xl transition-colors duration-300 group-hover:text-primary sm:text-2xl">
                      {event.title}
                    </h4>

                    {!isRegistrationOpen(event) && isUpcoming && (
                      <p className="mb-4 text-sm font-medium text-amber-200">
                        {REGISTRATION_CLOSED_MESSAGE}
                      </p>
                    )}

                    <div className={`mt-auto flex items-center space-x-2 ${body}`.trim()}>
                      <FiCalendar className="h-4 w-4 shrink-0 text-primary" />
                      <p className="text-sm font-medium">
                        {new Date(event.date + "T00:00:00").toLocaleDateString(
                          "en-US",
                          {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}
                        {event.time && (
                          <span className="ml-1 font-semibold text-primary">{` at ${event.time}`}</span>
                        )}
                      </p>
                    </div>
                  </div>
                </GlowCard>
              </div>
            );
          })}
        </div>

        {filteredEvents.length === 0 && (
          <EmptyState
            variant="public"
            icon={FiCalendar}
            minHeightClass="min-h-[400px]"
            className="mt-12 animate-fadeIn"
          >
            {pageContent.emptyMessage}
          </EmptyState>
        )}
      </PublicPageFrame>
    </PublicPageShell>
  );
}
