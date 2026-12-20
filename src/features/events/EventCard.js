"use client";

import Link from "next/link";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import LiquidGlassButton from "@/components/ui/LiquidGlassButton";
import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { formatEventDate } from "@/lib/dates";
import {
  isRegistrationOpen,
  REGISTRATION_CLOSED_MESSAGE,
} from "@/lib/eventRegistration";
import {
  getEventTypeLabel,
  getViewEventLabel,
  shouldShowEventTypeBadge,
} from "@/lib/eventHelpers";
import StatusBadge from "@/components/ui/StatusBadge";

export default function EventCard({ event }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = event.images?.length > 0 ? event.images : [event.imageUrl];

  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleImageDotClick = (e, idx) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex(idx);
  };

  return (
    <Link href={`/events/${event._id}`} className="block">
      <LiquidGlassCard className="group h-[400px] w-full overflow-hidden p-0">
        <div
          className="absolute inset-0 overflow-hidden rounded-2xl"
          style={{
            backgroundImage: images[currentImageIndex]
              ? `url(${images[currentImageIndex]})`
              : "linear-gradient(to bottom right, rgb(124, 58, 237), rgb(139, 92, 246))",
            backgroundSize: "cover",
            backgroundPosition: "center",
            transition: "background-image 0.3s ease-in-out",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" />

          {images.length > 1 && (
            <>
              <LiquidGlassButton
                type="button"
                onClick={prevImage}
                size="icon"
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <FiChevronLeft size={24} />
              </LiquidGlassButton>

              <LiquidGlassButton
                type="button"
                onClick={nextImage}
                size="icon"
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <FiChevronRight size={24} />
              </LiquidGlassButton>

              <div className="absolute bottom-20 left-1/2 flex -translate-x-1/2 gap-2">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => handleImageDotClick(e, idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentImageIndex
                        ? "w-4 bg-white/90"
                        : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                    aria-label={`Show image ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="relative z-10 flex h-full flex-col justify-end p-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <StatusBadge
                tone="info"
                size="sm"
                className="backdrop-blur-sm text-white"
              >
                {formatEventDate(event.date)}
                {event.time && ` • ${event.time}`}
              </StatusBadge>
              {shouldShowEventTypeBadge(event.eventType) && (
                <StatusBadge tone="primary" size="sm" className="backdrop-blur-sm">
                  {getEventTypeLabel(event.eventType)}
                </StatusBadge>
              )}
            </div>

            <h3 className="text-2xl font-bold transition-colors duration-300 group-hover:text-primary">
              {event.title}
            </h3>

            <p className="line-clamp-2">
              {event.description}
            </p>

            {!isRegistrationOpen(event) && (
              <p className="text-sm font-medium text-amber-200">
                {REGISTRATION_CLOSED_MESSAGE}
              </p>
            )}

            <LiquidGlassButton
              as="span"
              size="sm"
              className="pointer-events-none !px-5 !py-3 text-sm"
            >
              {getViewEventLabel(event.eventType)}
            </LiquidGlassButton>
          </div>
        </div>
      </LiquidGlassCard>
    </Link>
  );
}
