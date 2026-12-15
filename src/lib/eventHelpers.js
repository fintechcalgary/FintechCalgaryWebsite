import { EVENT_TYPE, EVENT_TYPE_OPTIONS } from "@/lib/constants";

export function getEventTypeLabel(eventType) {
  const option = EVENT_TYPE_OPTIONS.find((item) => item.value === eventType);
  return option?.label ?? "Event";
}

export function getRegisterTitle(eventType) {
  switch (eventType) {
    case EVENT_TYPE.WEBINAR:
      return "Register for Webinar";
    case EVENT_TYPE.COMPETITION:
      return "Register for Competition";
    default:
      return "Register for Event";
  }
}

export function getRegisterButtonLabel(eventType) {
  return getRegisterTitle(eventType);
}

export function getViewEventLabel(eventType) {
  switch (eventType) {
    case EVENT_TYPE.WEBINAR:
      return "View Webinar";
    case EVENT_TYPE.COMPETITION:
      return "View Competition";
    default:
      return "View Event";
  }
}

export function shouldShowEventTypeBadge(eventType) {
  return (
    eventType === EVENT_TYPE.WEBINAR || eventType === EVENT_TYPE.COMPETITION
  );
}