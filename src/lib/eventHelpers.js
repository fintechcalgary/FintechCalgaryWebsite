import { EVENT_TYPE, EVENT_TYPE_OPTIONS } from "@/lib/constants";
import { normalizeDate } from "@/lib/dates";

const REGISTER_LABELS = {
  [EVENT_TYPE.WEBINAR]: "Register for Webinar",
  [EVENT_TYPE.COMPETITION]: "Register for Competition",
  [EVENT_TYPE.EVENT]: "Register for Event",
};

const VIEW_LABELS = {
  [EVENT_TYPE.WEBINAR]: "View Webinar",
  [EVENT_TYPE.COMPETITION]: "View Competition",
  [EVENT_TYPE.EVENT]: "View Event",
};

const BADGED_EVENT_TYPES = new Set([EVENT_TYPE.WEBINAR, EVENT_TYPE.COMPETITION]);

export function getEventTypeLabel(eventType) {
  const option = EVENT_TYPE_OPTIONS.find((item) => item.value === eventType);
  return option?.label ?? "Event";
}

export function getRegisterTitle(eventType) {
  return REGISTER_LABELS[eventType] ?? REGISTER_LABELS[EVENT_TYPE.EVENT];
}

export function getViewEventLabel(eventType) {
  return VIEW_LABELS[eventType] ?? VIEW_LABELS[EVENT_TYPE.EVENT];
}

export function shouldShowEventTypeBadge(eventType) {
  return BADGED_EVENT_TYPES.has(eventType);
}

export function normalizeApplicationDocument(value) {
  if (value == null) return null;
  if (
    typeof value === "object" &&
    typeof value.url === "string" &&
    value.url.trim() &&
    typeof value.filename === "string" &&
    value.filename.trim()
  ) {
    return {
      url: value.url.trim(),
      filename: value.filename.trim(),
    };
  }
  return null;
}

const OFFICE_VIEWER_BASE =
  "https://view.officeapps.live.com/op/view.aspx?src=";

function fileExtension(filename) {
  return filename?.toLowerCase().split(".").pop() || "";
}

function sanitizeCloudinaryAttachmentFilename(filename) {
  const safe = (filename?.trim() || "document")
    .replace(/[/\\:#?&=,]/g, "_")
    .slice(0, 120);
  return safe || "document";
}

/** Prefer raw delivery for PDFs on Cloudinary (image/upload PDFs often hit delivery ACL). */
function cloudinaryPdfDeliveryUrl(url) {
  if (!url?.includes("res.cloudinary.com")) return url;
  if (url.includes("/image/upload/")) {
    return url.replace("/image/upload/", "/raw/upload/");
  }
  return url;
}

/** Open vs download URLs for optional application documents. */
export function getApplicationDocumentUrls(url, filename) {
  if (!url) {
    return { openUrl: url, downloadUrl: url };
  }

  const ext = fileExtension(filename);
  const deliveryUrl = ext === "pdf" ? cloudinaryPdfDeliveryUrl(url) : url;

  const openUrl =
    ext === "doc" || ext === "docx"
      ? `${OFFICE_VIEWER_BASE}${encodeURIComponent(deliveryUrl)}`
      : deliveryUrl;

  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return { openUrl, downloadUrl: deliveryUrl };
  }

  const attachmentName = sanitizeCloudinaryAttachmentFilename(filename);
  const downloadUrl = deliveryUrl.replace(
    "/upload/",
    `/upload/fl_attachment:${attachmentName}/`,
  );

  return { openUrl, downloadUrl };
}

export const EVENT_LIST_FILTER_OPTIONS = [
  { value: "all", label: "All Events, Webinars & Competitions" },
  { value: "upcoming", label: "Upcoming Events & Webinars" },
  { value: "past", label: "Past Events & Webinars" },
  { value: "competitions", label: "Competitions" },
  { value: "partner", label: "Partner Events" },
];

export const EVENT_LIST_FILTER_CONTENT = {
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

export function getEventListFilterContent(filter) {
  return EVENT_LIST_FILTER_CONTENT[filter] ?? EVENT_LIST_FILTER_CONTENT.all;
}

export function matchesEventListFilter(event, filter, currentDate) {
  if (filter !== "partner" && event.isPartner) {
    return false;
  }

  const eventDate = normalizeDate(event.date);
  const isUpcoming = eventDate >= currentDate;
  const isPast = eventDate < currentDate;

  switch (filter) {
    case "upcoming":
      return isUpcoming;
    case "past":
      return isPast;
    case "partner":
      return Boolean(event.isPartner);
    case "competitions":
      return event.eventType === EVENT_TYPE.COMPETITION;
    default:
      return true;
  }
}