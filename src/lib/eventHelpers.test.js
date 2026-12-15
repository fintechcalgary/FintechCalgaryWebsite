import { describe, it, expect } from "vitest";
import { EVENT_TYPE } from "@/lib/constants";
import {
  getEventTypeLabel,
  getRegisterTitle,
  getViewEventLabel,
  shouldShowEventTypeBadge,
} from "./eventHelpers";

describe("eventHelpers", () => {
  it("returns labels for all event types", () => {
    expect(getEventTypeLabel(EVENT_TYPE.EVENT)).toBe("Event");
    expect(getEventTypeLabel(EVENT_TYPE.WEBINAR)).toBe("Webinar");
    expect(getEventTypeLabel(EVENT_TYPE.COMPETITION)).toBe("Competition");
  });

  it("returns registration copy by type", () => {
    expect(getRegisterTitle(EVENT_TYPE.COMPETITION)).toBe(
      "Register for Competition",
    );
    expect(getViewEventLabel(EVENT_TYPE.WEBINAR)).toBe("View Webinar");
  });

  it("shows badges for webinar and competition only", () => {
    expect(shouldShowEventTypeBadge(EVENT_TYPE.WEBINAR)).toBe(true);
    expect(shouldShowEventTypeBadge(EVENT_TYPE.COMPETITION)).toBe(true);
    expect(shouldShowEventTypeBadge(EVENT_TYPE.EVENT)).toBe(false);
  });
});