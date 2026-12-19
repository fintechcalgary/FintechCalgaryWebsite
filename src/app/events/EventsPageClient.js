"use client";
import { body } from "@/lib/uiClassNames";
import { useMemo, useState } from "react";
import PublicPageShell from "@/components/layout/PublicPageShell";
import { PublicPageFrame, PublicPageHeader } from "@/components/layout/PublicPageFrame";
import { GlowCard } from "@/components/ui/spotlight-card";
import { CALENDAR_ICON, CalendarGlyph } from "@/lib/chromaticIcons";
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
  EVENT_LIST_FILTER_OPTIONS,
  getEventListFilterContent,
  getEventTypeLabel,
  matchesEventListFilter,
  shouldShowEventTypeBadge,
} from "@/lib/eventHelpers";

export default function EventsPageClient({ initialEvents }) {
  const [filter, setFilter] = useState("all");
  const router = useRouter();
  const currentDate = useMemo(() => startOfToday(), []);
  const pageContent = getEventListFilterContent(filter);

  const filteredEvents = useMemo(
    () =>
      initialEvents
        .filter((event) => matchesEventListFilter(event, filter, currentDate))
        .sort(
          (a, b) => normalizeDate(b.date) - normalizeDate(a.date),
        ),
    [initialEvents, filter, currentDate],
  );

  return (
    <PublicPageShell title="Events | FinTech Calgary">
      <PublicPageFrame>
        <PublicPageHeader
          title={pageContent.title}
          lede={pageContent.description}
        />

        <div className="mb-8 flex justify-start" style={{ animationDelay: "200ms" }}>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="form-input form-input-auto"
          >
            {EVENT_LIST_FILTER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event, index) => {
            const isUpcoming = normalizeDate(event.date) >= currentDate;
            return (
              <div
                key={event._id}
                onClick={() => router.push(`/events/${event._id}`)}
                className="h-full cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <GlowCard
                  customSize
                  glowColor="purple"
                  className="group relative flex h-full w-full flex-col !gap-0 !overflow-hidden !p-0"
                >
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
                      <CalendarGlyph size="sm" className="shrink-0" />
                      <p className="text-sm font-medium">
                        {new Date(event.date + "T00:00:00").toLocaleDateString(
                          "en-US",
                          {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                        {event.time ? (
                          <span className="ml-1 font-semibold text-primary">
                            {` at ${event.time}`}
                          </span>
                        ) : null}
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
            icon={CALENDAR_ICON}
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